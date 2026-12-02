import { business, defaultLocale, locales, site } from './config'
import { dictionaries } from './i18n'
import { localizeRoute, pathFor, type Route } from './routes'

export function getMetadata(route: Route) {
  const t = dictionaries[route.locale]
  const base = { canonical: '', alternates: [] as { locale: string; url: string }[], schema: null as object | null }
  const titleText = route.kind === 'product' ? route.product.name : {
    home: t.heroTitle.join(' '), catalog: t.catalog, contact: t.contactTitle, missing: t.missingTitle,
  }[route.kind]
  const description = route.kind === 'product' ? `${route.product.description[route.locale]} ${t.productNote}` : {
    home: t.homeMeta, catalog: t.catalogMeta, contact: t.contactMeta, missing: t.missingCopy,
  }[route.kind]
  const title = `${titleText} | ${business.name}`
  if (!site.origin || route.kind === 'missing') return { ...base, title, description }
  const absolute = (path: string) => `${site.origin}${path}`
  const canonical = absolute(localizeRoute(route, route.locale))
  const alternates = locales.map(locale => ({ locale, url: absolute(localizeRoute(route, locale)) })) as typeof base.alternates
  alternates.push({ locale: 'x-default', url: absolute(localizeRoute(route, defaultLocale)) })
  const schema = route.kind === 'home' ? {
    '@context': 'https://schema.org', '@type': 'WebSite', name: business.name,
    url: canonical, inLanguage: route.locale,
  } : {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: absolute(pathFor(route.locale, 'home')) },
      ...(route.kind === 'product' ? [{ '@type': 'ListItem', position: 2, name: t.catalog, item: absolute(pathFor(route.locale, 'catalog')) }] : []),
      { '@type': 'ListItem', position: route.kind === 'product' ? 3 : 2, name: titleText, item: canonical },
    ],
  }
  const officialStore = route.kind === 'contact' && !site.robots.includes('noindex')
    ? { '@context': 'https://schema.org', '@graph': [schema, businessSchema(site.origin)] }
    : schema
  return { title, description, canonical, alternates, schema: officialStore }
}

function businessSchema(origin: string) {
  return {
    '@context': 'https://schema.org', '@type': 'ElectronicsStore', name: business.name, url: origin,
    telephone: business.telephone.international,
    address: {
      '@type': 'PostalAddress', streetAddress: business.address.street,
      addressLocality: business.address.city.en, addressCountry: business.address.countryCode,
    },
  }
}
