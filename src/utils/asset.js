/**
 * Resolve a file from /public so the app works at the root of a domain,
 * inside a sub-folder, or when the production build is opened directly.
 */
export function asset(path) {
  const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '')
  const file = path.startsWith('/') ? path : `/${path}`
  return `${base}${file}`
}
