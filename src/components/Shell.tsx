import { ChevronDown, Globe2, MapPin, Menu, Search } from 'lucide-react'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { addressLines, business, localeKey, localeNames, locales, type Locale } from '../config'
import { categoryIds, type Dictionary } from '../i18n'
import { AppLink, useNavigation } from '../navigation'
import { localizeRoute, pathFor, type Route } from '../routes'
import { Dialog } from './Dialog'

const mainLinks = ['home', 'catalog', 'contact'] as const

export function Wordmark() {
  return <span className="wordmark" dir="ltr">
    <span className="wordmark-name">{business.wordmark[0]}<i aria-hidden="true" /></span>
    <span className="wordmark-subtitle">{business.wordmark[1]}</span>
  </span>
}

export function PhoneLink() {
  return <a href={`tel:${business.telephone.international}`} dir="ltr" className="phone-link">{business.telephone.display}</a>
}

export function StoreAddress({ locale }: { locale: Locale }) {
  const [street, city] = addressLines(locale)
  return <address>{street}<br />{city}</address>
}

export function Header({ route, t }: { route: Route; t: Dictionary }) {
  const [panel, setPanel] = useState<'menu' | 'language' | null>(null)
  const [query, setQuery] = useState('')
  const searchId = useId()
  const { go, location } = useNavigation()
  const { locale } = route
  const catalog = pathFor(locale, 'catalog')
  const onCatalog = route.kind === 'catalog' || route.kind === 'product'
  const close = () => setPanel(null)
  const catalogQuery = route.kind === 'catalog' ? new URLSearchParams(location.search).get('q') ?? '' : ''
  useEffect(() => setQuery(catalogQuery), [catalogQuery, location.pathname])

  function submitSearch(event: FormEvent) {
    event.preventDefault()
    const term = query.trim()
    go(catalog + (term ? `?${new URLSearchParams({ q: term })}` : ''))
  }

  const categoryLinks = categoryIds.map(category => <AppLink key={category} href={`${catalog}?category=${category}`} onClick={close}>
    {t.categories[category]}
  </AppLink>)
  const languageLinks = locales.map(language => <AppLink key={language} lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}
    className="language-option" href={localizeRoute(route, language) + (route.kind === 'catalog' ? location.search : '')}
    aria-current={language === locale ? 'true' : undefined}
    onClick={() => { try { localStorage.setItem(localeKey, language) } catch { /* Private browsing can block storage. */ } close() }}>
    <span>{localeNames[language]}</span><span className="language-code" dir="ltr">{language.toUpperCase()}</span>
  </AppLink>)

  return <>
    <a href="#main" className="skip-link">{t.skip}</a>
    <header className="site-header" data-catalog={route.kind === 'catalog'}>
      <div className="demo-bar"><div className="frame">{t.demoBar}</div></div>
      <div className="frame header-inner">
        <AppLink href={pathFor(locale, 'home')} className="brand" aria-label={`${business.name} · ${t.home}`}><Wordmark /></AppLink>
        <form className="store-search" role="search" action={catalog} onSubmit={submitSearch}>
          <label className="sr-only" htmlFor={searchId}>{t.search}</label>
          <input id={searchId} name="q" type="search" value={query} dir={query ? 'auto' : locale === 'ar' ? 'rtl' : 'ltr'} placeholder={t.searchPlaceholder} onChange={event => setQuery(event.target.value)} />
          <button type="submit" aria-label={t.search}><Search size={21} strokeWidth={1.8} aria-hidden="true" /></button>
        </form>
        <div className="header-actions">
          <AppLink className="header-contact" aria-current={route.kind === 'contact' ? 'page' : undefined} href={pathFor(locale, 'contact')}>
            <MapPin size={19} strokeWidth={1.7} aria-hidden="true" />{t.contact}
          </AppLink>
          <button className="language-button" type="button" aria-label={t.language} aria-haspopup="dialog" onClick={() => setPanel('language')}>
            <Globe2 size={19} aria-hidden="true" /><span dir="ltr">{locale.toUpperCase()}</span><ChevronDown size={13} className="language-chevron" aria-hidden="true" />
          </button>
          <button className="icon-button mobile-toggle" type="button" aria-label={t.menu} aria-haspopup="dialog" onClick={() => setPanel('menu')}>
            <Menu size={24} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="header-nav">
        <nav className="frame main-nav" aria-label={t.menu}>
          <AppLink className="catalog-nav-link" href={catalog} aria-current={route.kind === 'catalog' ? 'page' : undefined} data-active={onCatalog}>{t.catalog}</AppLink>
          {categoryLinks}
        </nav>
      </div>
    </header>
    {panel === 'menu' && <Dialog title={t.menu} t={t} close={close} className="menu-dialog">
      <nav className="mobile-nav" aria-label={t.menu}>
        {mainLinks.map(kind => <AppLink key={kind} href={pathFor(locale, kind)} onClick={close} aria-current={route.kind === kind ? 'page' : undefined}>{t[kind]}</AppLink>)}
        <div className="menu-categories"><p>{t.footerCategories}</p>{categoryLinks}</div>
      </nav>
    </Dialog>}
    {panel === 'language' && <Dialog title={t.language} t={t} close={close}><nav className="language-list" aria-label={t.language}>{languageLinks}</nav></Dialog>}
  </>
}

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return <footer className="site-footer">
    <div className="frame">
      <div className="footer-grid">
        <div className="footer-brand">
          <AppLink className="brand" href={pathFor(locale, 'home')} aria-label={`${business.name} · ${t.home}`}><Wordmark /></AppLink>
          <p>{business.category[locale]}</p>
        </div>
        <nav aria-label={t.footerNavigation}><h2>{t.footerNavigation}</h2>{mainLinks.map(kind => <AppLink key={kind} href={pathFor(locale, kind)}>{t[kind]}</AppLink>)}</nav>
        <nav aria-label={t.footerCategories}><h2>{t.footerCategories}</h2>{categoryIds.map(category => <AppLink key={category} href={`${pathFor(locale, 'catalog')}?category=${category}`}>{t.categories[category]}</AppLink>)}</nav>
        <div><h2>{t.coordinates}</h2><div className="footer-address"><MapPin size={17} aria-hidden="true" /><StoreAddress locale={locale} /></div><PhoneLink /></div>
      </div>
      <p className="footer-note">{t.footerNote}</p>
    </div>
  </footer>
}
