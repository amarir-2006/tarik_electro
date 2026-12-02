import { createRoot, hydrateRoot } from 'react-dom/client'
import { StoreRouter } from 'store-router'
import { App } from './App'
import { matchRoute } from './routes'
import './styles.css'

const mount = document.getElementById('app')!
const { pathname, search } = window.location
const tree = <StoreRouter initialUrl={pathname + search}><App /></StoreRouter>
if (mount.childElementCount > 0 && (matchRoute(pathname).kind !== 'missing' || document.documentElement.lang === matchRoute(pathname).locale)) {
  hydrateRoot(mount, tree)
} else {
  createRoot(mount).render(tree)
}
