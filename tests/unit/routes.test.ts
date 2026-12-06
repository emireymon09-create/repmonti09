import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { PRIVATE_PAGES, PUBLIC_PAGES } from '@/lib/routes'
import { OFFLINE_PAGES } from '@/lib/offlinePages'

const ROOT = resolve(new URL('../../', import.meta.url).pathname)

function appPageRoutes(dir: string): string[] {
  const routes: string[] = []
  const walk = (cur: string) => {
    for (const name of readdirSync(cur)) {
      const full = join(cur, name)
      if (statSync(full).isDirectory()) {
        if (name === 'api') continue
        walk(full)
      } else if (name === 'page.tsx') {
        const rel = relative(dir, cur).replace(/\\/g, '/')
        routes.push(rel === '' ? '/' : `/${rel}`)
      }
    }
  }
  walk(dir)
  return routes.sort()
}

export function extractSwPrecache(swSource: string): string[] {
  const match = /const\s+PRECACHE\s*=\s*\[([\s\S]*?)\]/.exec(swSource)
  if (!match) throw new Error('PRECACHE array not found in public/sw.js')
  return [...match[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1])
}

describe('page routes stay in sync across app/, middleware, offlinePages, and sw.js', () => {
  it('every app/**/page.tsx is classified in lib/routes.ts (PUBLIC_PAGES or PRIVATE_PAGES)', () => {
    const onDisk = appPageRoutes(join(ROOT, 'app'))
    const declared = [...PUBLIC_PAGES, ...PRIVATE_PAGES].sort()
    expect(declared).toEqual(onDisk)
    // No route appears in both lists.
    expect(new Set(declared).size).toBe(declared.length)
  })

  it('middleware.ts imports PRIVATE_PAGES from lib/routes.ts instead of duplicating the list', () => {
    const middlewareSrc = readFileSync(join(ROOT, 'middleware.ts'), 'utf8')
    expect(middlewareSrc).toMatch(/from\s+['"]@\/lib\/routes['"]/)
    expect(middlewareSrc).toMatch(/\bPRIVATE_PAGES\b/)
  })

  it('lib/offlinePages.ts warms every PRIVATE_PAGES route', () => {
    expect([...OFFLINE_PAGES].sort()).toEqual([...PRIVATE_PAGES].sort())
  })

  it('public/sw.js PRECACHE includes every PRIVATE_PAGES route and /login', () => {
    const swSrc = readFileSync(join(ROOT, 'public', 'sw.js'), 'utf8')
    const precache = new Set(extractSwPrecache(swSrc))
    const missing = [...PRIVATE_PAGES, '/login'].filter((route) => !precache.has(route))
    expect(missing).toEqual([])
  })
})
