import { renderToString } from 'react-dom/server'
import { StoreRouter } from 'store-router'
import { App } from './App'
export { site } from './config'
export { getMetadata } from './metadata'
export { matchRoute, staticPaths } from './routes'
import { matchRoute } from './routes'

export function render(path: string) {
  const { locale } = matchRoute(path)
  const rendered = renderToString(<StoreRouter initialUrl={path}><App /></StoreRouter>)
  // React 19 hoists metadata and image hints. Keep them in the static document head.
  const headPrefix = /^(?:(?:<(?:link|meta)\b[^>]*\/>|<title>[^<]*<\/title>))*/
  const head = rendered.match(headPrefix)?.[0] ?? ''
  return { locale, head, content: rendered.slice(head.length) }
}
