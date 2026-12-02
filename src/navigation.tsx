import { createContext, useContext, type ComponentProps, type MouseEvent } from 'react'

export type Navigation = {
  location: { pathname: string; search: string }
  go: (destination: string, replace?: boolean) => void
}

export const NavigationContext = createContext<Navigation | null>(null)

export function useNavigation() {
  const value = useContext(NavigationContext)
  if (!value) throw new Error('Navigation provider is missing')
  return value
}

export function AppLink({ href, onClick, ...props }: ComponentProps<'a'> & { href: string }) {
  const { go } = useNavigation()
  function follow(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || props.target || props.download || !href.startsWith('/') || href.startsWith('//')) return
    event.preventDefault()
    go(href)
  }
  return <a {...props} href={href} onClick={follow} />
}
