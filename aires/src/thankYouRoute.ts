export function readThankYouProduct() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash.startsWith('thank-you/')) {
    const slug = hash.slice('thank-you/'.length).replace(/\/$/, '')
    return slug
  }

  const pathMatch = window.location.pathname.match(/\/thank-you\/([^/]+)\/?$/)
  if (pathMatch) return pathMatch[1]

  return new URLSearchParams(window.location.search).get('thanks')
}
