import { useEffect, useRef } from 'react'
import { defaultLocale, isLocale, localeKey } from './config'
import { dictionaries } from './i18n'
import { getMetadata } from './metadata'
import { AppLink, useNavigation } from './navigation'
import { matchRoute, pathFor } from './routes'
import { Header, Footer } from './components/Shell'
import { Home } from './pages/Home'
import { Catalog } from './pages/Catalog'
import { Product } from './pages/Product'
import { Contact } from './pages/Contact'

export function App() {
  const { location, go } = useNavigation()
  const { pathname } = location
  const route = matchRoute(pathname)
  const { locale, kind } = route
  const t = dictionaries[locale]
  const previousPath = useRef(pathname)
  const main = useRef<HTMLElement>(null)
  const metadata = getMetadata(route)

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    try {
      if (pathname === '/') {
        const preference = localStorage.getItem(localeKey)
        if (isLocale(preference) && preference !== defaultLocale) go(pathFor(preference, 'home'), true)
      } else if (kind !== 'missing') localStorage.setItem(localeKey, locale)
    } catch { /* The URL still carries the selected language. */ }
  }, [pathname, locale, kind, go])

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  let page
  switch (kind) {
    case 'home': page = <Home locale={locale} t={t} />; break
    case 'catalog': page = <Catalog key={locale} locale={locale} t={t} />; break
    case 'product': page = <Product key={`${locale}/${route.product.slug}`} product={route.product} locale={locale} t={t} />; break
    case 'contact': page = <Contact locale={locale} t={t} />; break
    case 'missing': page = <div className="frame missing-page"><h1>{t.missingTitle}</h1><p>{t.missingCopy}</p><AppLink href={pathFor(locale, 'catalog')} className="button button-primary">{t.viewAll}</AppLink></div>; break
  }

  return <>
    <title>{metadata.title}</title>
    <meta name="description" content={metadata.description} />
    {metadata.canonical && <link rel="canonical" href={metadata.canonical} />}
    {metadata.alternates.map(({ locale: lang, url }) => <link key={lang} rel="alternate" hrefLang={lang} href={url} />)}
    {metadata.schema && <script type="application/ld+json">{JSON.stringify(metadata.schema).replace(/</g, '\\u003c')}</script>}
    <Header route={route} t={t} />
    <main id="main" ref={main} tabIndex={-1}>{page}</main>
    <Footer locale={locale} t={t} />
  </>
}
