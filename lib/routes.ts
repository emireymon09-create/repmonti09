/**
 * Single source of truth for every page route in `app/`.
 *
 * `middleware.ts` protects `PRIVATE_PAGES` on the server, `lib/offlinePages.ts`
 * asks the service worker to warm them after login, and `tests/unit/routes.test.ts`
 * checks that every `app/<route>/page.tsx` is classified here and mirrored in
 * `public/sw.js`'s `PRECACHE`.
 */
export const PUBLIC_PAGES = ['/', '/login'] as const

export const PRIVATE_PAGES = [
  '/dashboard',
  '/feeding',
  '/diapers',
  '/sleep',
  '/pumping',
  '/statistics',
  '/growth',
  '/appointments',
  '/history',
  '/settings',
  '/version',
] as const
