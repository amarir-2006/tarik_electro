import { useSyncExternalStore, type PropsWithChildren } from 'react'
import { NavigationContext } from './navigation'

const locationEvent = 'tarik:navigation'

function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener)
  window.addEventListener(locationEvent, listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener(locationEvent, listener)
  }
}

function getLocation() {
  return window.location.pathname + window.location.search
}

function navigate(destination: string, replace = false) {
  if (destination === getLocation()) return
  if (replace) window.history.replaceState(null, '', destination)
  else window.history.pushState(null, '', destination)
  window.dispatchEvent(new Event(locationEvent))
}

export function StoreRouter({ children, initialUrl }: PropsWithChildren<{ initialUrl: string }>) {
  const currentUrl = useSyncExternalStore(subscribe, getLocation, () => initialUrl)
  const url = new URL(currentUrl, 'https://localhost.invalid')
  return <NavigationContext.Provider value={{ location: url, go: navigate }}>{children}</NavigationContext.Provider>
}
