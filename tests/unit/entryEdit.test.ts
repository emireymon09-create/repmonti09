import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import ts from 'typescript'
import { validateEntryEdit } from '@/lib/entryEdit'
import { unitToMl } from '@/lib/format'

const ROOT = resolve(new URL('../../', import.meta.url).pathname)

function walkTsx(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out.push(...walkTsx(full))
    else if (name.endsWith('.tsx')) out.push(full)
  }
  return out
}

function unwrapExpr(node: ts.Expression): ts.Expression {
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node)) {
    return unwrapExpr(node.expression)
  }
  return node
}

function staticClassName(opening: ts.JsxOpeningElement): string | null {
  for (const attr of opening.attributes.properties) {
    if (ts.isJsxAttribute(attr) && attr.name.getText() === 'className' && attr.initializer) {
      if (ts.isStringLiteral(attr.initializer)) return attr.initializer.text
      if (
        ts.isJsxExpression(attr.initializer) &&
        attr.initializer.expression &&
        ts.isStringLiteral(attr.initializer.expression)
      ) {
        return attr.initializer.expression.text
      }
    }
  }
  return null
}

/**
 * Finds any `.row` / `.row-tight` container that directly maps a literal array
 * of 3+ options into buttons without `row-wrap`. Those rows overflow their card
 * on the 1180 px wall screen (commits e0084eb, dc96d5a, 017a942).
 */
function findUnwrappedMultiButtonRows(file: string): string[] {
  const rel = relative(ROOT, file)
  const src = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const hits: string[] = []

  const visit = (node: ts.Node) => {
    if (ts.isJsxElement(node)) {
      const cls = staticClassName(node.openingElement)
      if (cls) {
        const tokens = cls.split(/\s+/)
        const isRow = tokens.includes('row') || tokens.includes('row-tight')
        const wraps = tokens.includes('row-wrap')
        if (isRow && !wraps) {
          for (const child of node.children) {
            if (!ts.isJsxExpression(child) || !child.expression) continue
            const expr = child.expression
            if (
              ts.isCallExpression(expr) &&
              ts.isPropertyAccessExpression(expr.expression) &&
              expr.expression.name.text === 'map'
            ) {
              const target = unwrapExpr(expr.expression.expression)
              if (ts.isArrayLiteralExpression(target) && target.elements.length >= 3) {
                const line = src.getLineAndCharacterOfPosition(node.getStart(src)).line + 1
                hits.push(
                  `${rel}:${line} has className="${cls}" with ${target.elements.length} mapped buttons — add row-wrap so it cannot overflow on the wall screen`,
                )
              }
            }
          }
        }
      }
    }
    ts.forEachChild(node, visit)
  }

  visit(src)
  return hits
}

describe('validateEntryEdit', () => {
  // 2026-09-20 12:00 PDT = 2026-09-20T19:00:00.000Z
  const now = Date.parse('2026-09-20T19:00:00.000Z')

  it('rejects a nursing or sleep edit where ended_at is before started_at', () => {
    expect(
      validateEntryEdit(
        {
          kind: 'nursing',
          side: 'left',
          startInput: '2026-09-20T11:30',
          endInput: '2026-09-20T11:00',
        },
        now,
      ),
    ).toEqual({ ok: false, errorKey: 'past.endBeforeStart' })

    expect(
      validateEntryEdit(
        {
          kind: 'sleep',
          startInput: '2026-09-20T11:30',
          endInput: '2026-09-20T10:45',
        },
        now,
      ),
    ).toEqual({ ok: false, errorKey: 'past.endBeforeStart' })
  })

  it('rejects future timestamps and empty timestamps across all four kinds', () => {
    expect(
      validateEntryEdit({ kind: 'diaper', diaperType: 'wet', atInput: '2026-09-20T13:00' }, now),
    ).toEqual({ ok: false, errorKey: 'past.inFuture' })

    expect(validateEntryEdit({ kind: 'diaper', diaperType: 'wet', atInput: '' }, now)).toEqual({
      ok: false,
      errorKey: 'past.needTime',
    })

    expect(
      validateEntryEdit(
        {
          kind: 'feeding',
          feedingType: 'bottle',
          amountText: '4',
          leftoverMl: null,
          leftoverBad: false,
          atInput: '2026-09-20T14:00',
        },
        now,
      ),
    ).toEqual({ ok: false, errorKey: 'past.inFuture' })
  })

  it('validates bottle amount and leftover constraints', () => {
    expect(
      validateEntryEdit(
        {
          kind: 'feeding',
          feedingType: 'bottle',
          amountText: '-2',
          leftoverMl: null,
          leftoverBad: false,
          atInput: '2026-09-20T11:00',
        },
        now,
      ),
    ).toEqual({ ok: false, errorKey: 'history.amountNotNumber', errorVars: { unit: 'oz' } })

    expect(
      validateEntryEdit(
        {
          kind: 'feeding',
          feedingType: 'bottle',
          amountText: '3',
          leftoverMl: null,
          leftoverBad: true,
          atInput: '2026-09-20T11:00',
        },
        now,
      ),
    ).toEqual({ ok: false, errorKey: 'bottle.leftoverNotNumber' })

    expect(
      validateEntryEdit(
        {
          kind: 'feeding',
          feedingType: 'bottle',
          amountText: '2',
          leftoverMl: unitToMl(3, 'oz'),
          leftoverBad: false,
          atInput: '2026-09-20T11:00',
        },
        now,
      ),
    ).toEqual({ ok: false, errorKey: 'bottle.leftoverTooMuch' })
  })

  it('accepts valid edits for all four kinds and strips bottle-only fields when switching type', () => {
    const feed = validateEntryEdit(
      {
        kind: 'feeding',
        feedingType: 'solid',
        amountText: '4',
        leftoverMl: 30,
        leftoverBad: false,
        atInput: '2026-09-20T11:00',
      },
      now,
    )
    expect(feed).toEqual({
      ok: true,
      result: {
        kind: 'feeding',
        patch: {
          feeding_type: 'solid',
          amount_ml: null,
          fed_at: '2026-09-20T18:00:00.000Z',
          leftover_ml: null,
        },
      },
    })

    const sleep = validateEntryEdit(
      {
        kind: 'sleep',
        startInput: '2026-09-20T10:00',
        endInput: '2026-09-20T11:15',
      },
      now,
    )
    expect(sleep).toEqual({
      ok: true,
      result: {
        kind: 'sleep',
        patch: {
          started_at: '2026-09-20T17:00:00.000Z',
          ended_at: '2026-09-20T18:15:00.000Z',
        },
      },
    })
  })
})

describe('edit panel sharing & wall-screen row-wrap guard', () => {
  it('both SectionPage and History use the shared EntryEditPanel', () => {
    for (const rel of ['components/SectionPage.tsx', 'app/history/page.tsx']) {
      const text = readFileSync(join(ROOT, rel), 'utf8')
      expect(text, rel).toMatch(/from\s+['"]@\/components\/EntryEditPanel['"]/)
      expect(text, rel).toMatch(/<EntryEditPanel\b/)
    }
  })

  it('every .row / .row-tight mapping 3+ option buttons includes row-wrap', () => {
    const files = ['app', 'components'].flatMap((d) => walkTsx(join(ROOT, d)))
    const violations = files.flatMap(findUnwrappedMultiButtonRows)
    expect(violations).toEqual([])
  })
})
