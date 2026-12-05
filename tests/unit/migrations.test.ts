import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

type MigrationFile = { name: string; sql: string }

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const MIGRATIONS_DIR = join(ROOT, 'supabase', 'migrations')

function stripSqlComments(sql: string): string {
  return sql.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
}

function migrationNumber(filename: string): number | null {
  const m = /^(\d{4})_[a-z0-9_]+\.sql$/.exec(filename)
  return m ? Number(m[1]) : null
}

function checkMigrationSequence(filenames: string[]): string[] {
  const errors: string[] = []
  const seen = new Map<number, string[]>()
  for (const name of filenames) {
    const n = migrationNumber(name)
    if (n === null) {
      errors.push(`${name}: expected NNNN_snake_case.sql filename`)
      continue
    }
    const list = seen.get(n) ?? []
    list.push(name)
    seen.set(n, list)
  }
  for (const [n, list] of seen) {
    if (list.length > 1) {
      errors.push(`duplicate migration number ${String(n).padStart(4, '0')}: ${list.join(', ')}`)
    }
  }
  const nums = [...seen.keys()].sort((a, b) => a - b)
  for (let i = 0; i < nums.length; i += 1) {
    const expected = i + 1
    if (nums[i] !== expected) {
      errors.push(
        `non-sequential migration numbering: expected ${String(expected).padStart(4, '0')}, found ${String(nums[i]).padStart(4, '0')}`,
      )
      break
    }
  }
  return errors
}

function checkRlsPerMigration(migrations: MigrationFile[]): string[] {
  const errors: string[] = []
  for (const { name, sql } of migrations) {
    const clean = stripSqlComments(sql)
    const created = [
      ...clean.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?("?[\w]+"?)/gi),
    ].map((m) => m[1].replace(/"/g, '').toLowerCase())
    const rlsEnabled = new Set(
      [
        ...clean.matchAll(
          /alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:public\.)?("?[\w]+"?)\s+enable\s+row\s+level\s+security/gi,
        ),
      ].map((m) => m[1].replace(/"/g, '').toLowerCase()),
    )
    for (const table of created) {
      if (!rlsEnabled.has(table)) {
        errors.push(
          `${name}: table "${table}" is created without "alter table ${table} enable row level security;" in the same migration`,
        )
      }
    }
  }
  return errors
}

function checkFunctionSearchPaths(
  migrations: MigrationFile[],
  strictFromNumber = 4,
): { finalMissing: string[]; newMissing: string[]; totalParsed: number; totalDeclared: number } {
  const finalState = new Map<string, { file: string; hasSearchPath: boolean }>()
  const newMissing: string[] = []
  let totalParsed = 0
  let totalDeclared = 0

  for (const { name, sql } of migrations) {
    const clean = stripSqlComments(sql)
    const decls = [...clean.matchAll(/create\s+(?:or\s+replace\s+)?function\s+/gi)]
    totalDeclared += decls.length
    const matches = [
      ...clean.matchAll(
        /create\s+(?:or\s+replace\s+)?function\s+(?:public\.)?("?[\w]+"?)\s*\((?:[^()]|\([^()]*\))*\)([\s\S]*?)(\$\$|\$[a-zA-Z_]*\$)([\s\S]*?)\3([\s\S]*?);/gi,
      ),
    ]
    totalParsed += matches.length

    const num = migrationNumber(name) ?? Infinity
    for (const m of matches) {
      const fnName = m[1].replace(/"/g, '').toLowerCase()
      const attrs = `${m[2]} ${m[5]}`
      const hasSearchPath = /set\s+search_path\s*=/i.test(attrs)
      finalState.set(fnName, { file: name, hasSearchPath })
      if (num >= strictFromNumber && !hasSearchPath) {
        newMissing.push(`${name}: function "${fnName}" must pin "set search_path = public"`)
      }
    }
  }

  const finalMissing = [...finalState.entries()]
    .filter(([, s]) => !s.hasSearchPath)
    .map(([fnName, s]) => `${s.file}: function "${fnName}" lacks "set search_path = ..."`)

  return { finalMissing, newMissing, totalParsed, totalDeclared }
}

function checkVoidedUpdatePolicies(migrations: MigrationFile[]): string[] {
  const voidedTables = new Set<string>()
  const updatePolicyTables = new Set<string>()

  for (const { sql } of migrations) {
    const clean = stripSqlComments(sql)
    for (const m of clean.matchAll(
      /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?("?[\w]+"?)\s*\(([\s\S]*?)\n\);/gi,
    )) {
      const table = m[1].replace(/"/g, '').toLowerCase()
      if (/\bvoided_at\b/i.test(m[2])) voidedTables.add(table)
    }
    for (const m of clean.matchAll(
      /alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:public\.)?("?[\w]+"?)[\s\S]*?add\s+column\s+(?:if\s+not\s+exists\s+)?voided_at\b/gi,
    )) {
      voidedTables.add(m[1].replace(/"/g, '').toLowerCase())
    }
    for (const m of clean.matchAll(
      /create\s+policy\s+(?:"[^"]+"|\S+)\s+on\s+(?:public\.)?("?[\w]+"?)([\s\S]*?);/gi,
    )) {
      const table = m[1].replace(/"/g, '').toLowerCase()
      const forMatch = /\bfor\s+(select|insert|update|delete|all)\b/i.exec(m[2])
      const cmd = forMatch ? forMatch[1].toLowerCase() : 'all'
      if (cmd === 'update' || cmd === 'all') updatePolicyTables.add(table)
    }
  }

  return [...voidedTables]
    .sort()
    .filter((t) => !updatePolicyTables.has(t))
    .map(
      (t) =>
        `table "${t}" has a voided_at column for soft-delete but no UPDATE (or ALL) RLS policy`,
    )
}

function checkTableAccess(migrations: MigrationFile[], strictFromNumber = 7): string[] {
  const errors: string[] = []
  for (const { name, sql } of migrations) {
    const num = migrationNumber(name) ?? Infinity
    if (num < strictFromNumber) continue
    const clean = stripSqlComments(sql)
    const created = [
      ...clean.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?("?[\w]+"?)/gi),
    ].map((m) => m[1].replace(/"/g, '').toLowerCase())
    const withPolicy = new Set(
      [
        ...clean.matchAll(/create\s+policy\s+(?:"[^"]+"|\S+)\s+on\s+(?:public\.)?("?[\w]+"?)/gi),
      ].map((m) => m[1].replace(/"/g, '').toLowerCase()),
    )
    const revoked = new Set(
      [
        ...clean.matchAll(
          /revoke\s+all\s+(?:privileges\s+)?on\s+(?:table\s+)?(?:public\.)?("?[\w]+"?)/gi,
        ),
      ].map((m) => m[1].replace(/"/g, '').toLowerCase()),
    )
    for (const table of created) {
      if (!withPolicy.has(table) && !revoked.has(table)) {
        errors.push(
          `${name}: table "${table}" defines neither an RLS policy nor "revoke all on ${table} from anon, authenticated;" (server-only table)`,
        )
      }
    }
  }
  return errors
}

function loadMigrations(): MigrationFile[] {
  const names = readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql'))
    .sort()
  return names.map((name) => ({ name, sql: readFileSync(join(MIGRATIONS_DIR, name), 'utf8') }))
}

describe('supabase/migrations security & numbering guards', () => {
  const migrations = loadMigrations()

  it('migrations are strictly sequential 0001..NNNN with no duplicates or gaps', () => {
    expect(checkMigrationSequence(migrations.map((m) => m.name))).toEqual([])
  })

  it('every CREATE TABLE enables RLS in the same migration (CLAUDE.md §5.2)', () => {
    expect(checkRlsPerMigration(migrations)).toEqual([])
  })

  it('every SQL function pins SET search_path (both final state and all migrations >= 0004)', () => {
    const res = checkFunctionSearchPaths(migrations)
    expect(res.totalDeclared).toBeGreaterThan(0)
    expect(res.totalParsed).toBe(res.totalDeclared)
    expect(res.finalMissing).toEqual([])
    expect(res.newMissing).toEqual([])
  })

  it('every table with voided_at has an UPDATE (or ALL) RLS policy', () => {
    expect(checkVoidedUpdatePolicies(migrations)).toEqual([])
  })

  it('every table created from 0007 onward defines RLS policies or explicitly revokes access', () => {
    expect(checkTableAccess(migrations)).toEqual([])
  })
})

describe('migration guards catch historical regressions', () => {
  const migrations = loadMigrations()

  it('catches duplicate migration numbers (0b0b504: two 0013_* files)', () => {
    const errors = checkMigrationSequence([
      '0001_init.sql',
      '0002_pumping_sessions.sql',
      '0002_collision.sql',
    ])
    expect(errors.some((e) => e.includes('duplicate migration number 0002'))).toBe(true)
  })

  it('catches 0001_init.sql SECURITY DEFINER helpers before 0004_fix_function_search_path.sql', () => {
    const before0004 = migrations.slice(0, 3)
    const res = checkFunctionSearchPaths(before0004)
    expect(res.finalMissing).toEqual([
      '0001_init.sql: function "is_family_member" lacks "set search_path = ..."',
      '0001_init.sql: function "is_baby_family_member" lacks "set search_path = ..."',
    ])
  })

  it('catches voided_at tables missing UPDATE policies (the 4 tables fixed by 0006 and 0008)', () => {
    // Before 0006 and 0008, feedings, diaper_changes, pumping_sessions, and
    // growth_measurements had SELECT/INSERT policies only — no UPDATE policy.
    // Adding voided_at to any of them without adding an UPDATE policy must fail.
    const before0006 = migrations.slice(0, 5)
    const missingUpdate: MigrationFile[] = [
      ...before0006,
      {
        name: '0006_voided_without_policy.sql',
        sql: [
          'alter table feedings add column voided_at timestamptz;',
          'alter table diaper_changes add column voided_at timestamptz;',
          'alter table pumping_sessions add column voided_at timestamptz;',
          'alter table growth_measurements add column voided_at timestamptz;',
        ].join('\n'),
      },
    ]
    expect(checkVoidedUpdatePolicies(missingUpdate)).toEqual([
      'table "diaper_changes" has a voided_at column for soft-delete but no UPDATE (or ALL) RLS policy',
      'table "feedings" has a voided_at column for soft-delete but no UPDATE (or ALL) RLS policy',
      'table "growth_measurements" has a voided_at column for soft-delete but no UPDATE (or ALL) RLS policy',
      'table "pumping_sessions" has a voided_at column for soft-delete but no UPDATE (or ALL) RLS policy',
    ])
  })

  it('catches a CREATE TABLE missing ENABLE ROW LEVEL SECURITY and missing policy/revoke', () => {
    const bad: MigrationFile[] = [
      {
        name: '0017_forgot_rls.sql',
        sql: 'create table public.notes_cache (id uuid primary key);\n',
      },
    ]
    expect(checkRlsPerMigration(bad)).toHaveLength(1)
    expect(checkTableAccess(bad)).toHaveLength(1)
  })
})
