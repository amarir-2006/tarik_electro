import { BrowserRouter, StaticRouter, useLocation, useNavigate } from 'react-router'
import { useCallback, type PropsWithChildren } from 'react'
import { NavigationContext } from './navigation'

function RouterState({ children }: PropsWithChildren) {
  const location = useLocation()
  const navigate = useNavigate()
  const go = useCallback((to: string, replace?: boolean) => navigate(to, { replace }), [navigate])
  return <NavigationContext.Provider value={{ location, go }}>{children}</NavigationContext.Provider>
}

export function StoreRouter({ children, initialUrl }: PropsWithChildren<{ initialUrl: string }>) {
  const content = <RouterState>{children}</RouterState>
  return typeof window === 'undefined' ? <StaticRouter location={initialUrl}>{content}</StaticRouter>
    : <BrowserRouter>{content}</BrowserRouter>
}
