import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import ts from 'typescript'

const ROOT = resolve(new URL('../../', import.meta.url).pathname)

function walkTs(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out.push(...walkTs(full))
    else if (/\.(ts|tsx)$/.test(name)) out.push(full)
  }
  return out
}

/** Discover every table with a `voided_at` column from supabase/migrations/*.sql. */
function softDeleteTablesFromMigrations(): Set<string> {
  const dir = join(ROOT, 'supabase', 'migrations')
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort()
  const tables = new Set<string>()
  for (const file of files) {
    const sql = readFileSync(join(dir, file), 'utf8')
    for (const m of sql.matchAll(
      /alter\s+table\s+(?:if\s+exists\s+)?(?:public\.)?([a-z_0-9]+)\s+add\s+column\s+(?:if\s+not\s+exists\s+)?voided_at\b/gi,
    )) {
      tables.add(m[1].toLowerCase())
    }
    for (const m of sql.matchAll(
      /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?([a-z_0-9]+)\s*\(([\s\S]*?)\)\s*;/gi,
    )) {
      if (/\bvoided_at\b/i.test(m[2])) tables.add(m[1].toLowerCase())
    }
  }
  return tables
}

function stringLiteralText(node: ts.Expression | undefined): string | null {
  if (!node) return null
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  return null
}

function enclosingFunctionName(node: ts.Node): string {
  let cur: ts.Node | undefined = node
  while (cur) {
    if (ts.isFunctionDeclaration(cur) && cur.name) return cur.name.text
    if (ts.isMethodDeclaration(cur) && ts.isIdentifier(cur.name)) return cur.name.text
    if (
      ts.isVariableDeclaration(cur) &&
      ts.isIdentifier(cur.name) &&
      cur.initializer &&
      (ts.isArrowFunction(cur.initializer) || ts.isFunctionExpression(cur.initializer))
    ) {
      return cur.name.text
    }
    cur = cur.parent
  }
  return '<top-level>'
}

/**
 * Intentional reads of a soft-delete table without `.is('voided_at', null)`.
 * Keep this list tiny and documented: every other read must filter voided rows.
 */
const ALLOWED_UNFILTERED_READS = new Set([
  // Primary-key idempotency lookup after `upsert(..., { ignoreDuplicates: true })`
  'lib/device/server.ts#logDiaper:diaper_changes',
  // Undo needs to see which combine transfers were already voided
  'lib/db.ts#listTransfers:milk_transfers',
])

function findUnfilteredSoftDeleteReads(file: string, softTables: Set<string>): string[] {
  const rel = relative(ROOT, file)
  const src = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const hits: string[] = []

  const visit = (node: ts.Node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === 'from'
    ) {
      const table = stringLiteralText(node.arguments[0])
      if (table && softTables.has(table)) {
        // Walk up the fluent query chain: `.from(t).select(...).eq(...)...`
        let root: ts.Node = node
        const methods: { name: string; args: readonly ts.Expression[] }[] = []
        while (
          root.parent &&
          ts.isPropertyAccessExpression(root.parent) &&
          root.parent.expression === root &&
          root.parent.parent &&
          ts.isCallExpression(root.parent.parent) &&
          root.parent.parent.expression === root.parent
        ) {
          methods.push({
            name: root.parent.name.text,
            args: root.parent.parent.arguments,
          })
          root = root.parent.parent
        }

        const isRead =
          methods.some((m) => m.name === 'select') &&
          !methods.some((m) => ['insert', 'upsert', 'update', 'delete'].includes(m.name))

        if (isRead) {
          const filtersVoided = methods.some(
            (m) =>
              m.name === 'is' &&
              stringLiteralText(m.args[0]) === 'voided_at' &&
              m.args[1]?.kind === ts.SyntaxKind.NullKeyword,
          )
          const allowKey = `${rel}#${enclosingFunctionName(node)}:${table}`
          if (!filtersVoided && !ALLOWED_UNFILTERED_READS.has(allowKey)) {
            const line = src.getLineAndCharacterOfPosition(node.getStart(src)).line + 1
            hits.push(`${rel}:${line} reads "${table}" without .is('voided_at', null)`)
          }
        }
      }
    }
    ts.forEachChild(node, visit)
  }

  visit(src)
  return hits
}

function isUseClientFile(src: ts.SourceFile): boolean {
  const first = src.statements[0]
  return (
    !!first &&
    ts.isExpressionStatement(first) &&
    ts.isStringLiteral(first.expression) &&
    first.expression.text === 'use client'
  )
}

function resolveLocalImport(fromFile: string, specifier: string): string | null {
  let base: string
  if (specifier.startsWith('@/')) base = join(ROOT, specifier.slice(2))
  else if (specifier.startsWith('.')) base = resolve(dirname(fromFile), specifier)
  else return null

  for (const candidate of [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
  ]) {
    try {
      if (statSync(candidate).isFile()) return candidate
    } catch {
      // try next candidate
    }
  }
  return null
}

function valueImportTargets(file: string): string[] {
  const src = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const out: string[] = []
  for (const stmt of src.statements) {
    if (ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)) {
      if (stmt.importClause?.isTypeOnly) continue
      const target = resolveLocalImport(file, stmt.moduleSpecifier.text)
      if (target) out.push(target)
    } else if (
      ts.isExportDeclaration(stmt) &&
      !stmt.isTypeOnly &&
      stmt.moduleSpecifier &&
      ts.isStringLiteral(stmt.moduleSpecifier)
    ) {
      const target = resolveLocalImport(file, stmt.moduleSpecifier.text)
      if (target) out.push(target)
    }
  }
  return out
}

function isServerOnlyPath(relPath: string): boolean {
  return relPath === 'lib/supabaseAdmin.ts' || /^lib\/[^/]+\/server\.ts$/.test(relPath)
}

describe('database access boundaries & soft-delete filtering', () => {
  const files = ['app', 'components', 'lib'].flatMap((d) => walkTs(join(ROOT, d)))
  const softTables = softDeleteTablesFromMigrations()

  it('discovers all soft-deletable tables from migrations', () => {
    expect([...softTables].sort()).toEqual([
      'diaper_changes',
      'feedings',
      'formula_containers',
      'growth_measurements',
      'milk_containers',
      'milk_discards',
      'milk_drawdowns',
      'milk_transfers',
      'nursing_sessions',
      'pumping_sessions',
      'sleep_sessions',
    ])
  })

  it("every read of a soft-deletable table filters .is('voided_at', null)", () => {
    const violations = files.flatMap((f) => findUnfilteredSoftDeleteReads(f, softTables))
    expect(violations).toEqual([])
  })

  it('no "use client" module imports supabaseAdmin or lib/*/server.ts (directly or transitively)', () => {
    const graph = new Map<string, string[]>()
    for (const f of files) graph.set(f, valueImportTargets(f))

    const violations: string[] = []
    for (const f of files) {
      const src = ts.createSourceFile(
        f,
        readFileSync(f, 'utf8'),
        ts.ScriptTarget.Latest,
        true,
        f.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
      )
      if (!isUseClientFile(src)) continue

      const seen = new Set<string>([f])
      const queue = [f]
      while (queue.length > 0) {
        const cur = queue.shift()!
        for (const next of graph.get(cur) ?? []) {
          const relNext = relative(ROOT, next)
          if (isServerOnlyPath(relNext)) {
            violations.push(`${relative(ROOT, f)} -> ${relNext}`)
          }
          if (!seen.has(next)) {
            seen.add(next)
            queue.push(next)
          }
        }
      }
    }
    expect(violations).toEqual([])
  })

  it('every lib/*/server.ts module has a runtime browser guard', () => {
    const serverFiles = files.filter((f) => /^lib\/[^/]+\/server\.ts$/.test(relative(ROOT, f)))
    expect(serverFiles.length).toBeGreaterThanOrEqual(3)
    const missing = serverFiles
      .filter((f) => !/typeof\s+window\s*!==\s*['"]undefined['"]/.test(readFileSync(f, 'utf8')))
      .map((f) => relative(ROOT, f))
    expect(missing).toEqual([])
  })
})
