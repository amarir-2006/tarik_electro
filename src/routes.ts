import { defaultLocale, isLocale, locales, type Locale } from './config'
import { products, type Product } from './products'

export type Route =
  | { kind: 'home' | 'catalog' | 'contact' | 'missing'; locale: Locale }
  | { kind: 'product'; locale: Locale; product: Product }

type Section = Exclude<Route['kind'], 'missing'>
const segments: Record<Locale, { catalog: string; product: string; contact: string }> = {
  fr: { catalog: 'catalogue', product: 'produits', contact: 'contact' },
  en: { catalog: 'catalog', product: 'products', contact: 'contact' },
  ar: { catalog: 'catalog', product: 'products', contact: 'contact' },
}

export function pathFor(locale: Locale, kind: 'product', slug: string): string
export function pathFor(locale: Locale, kind: Exclude<Section, 'product'>): string
export function pathFor(locale: Locale, kind: Section, slug?: string): string {
  const root = `/${locale}/`
  if (kind === 'home') return root
  if (kind === 'product') return `${root}${segments[locale].product}/${slug}/`
  return `${root}${segments[locale][kind]}/`
}

export function localizeRoute(route: Route, locale: Locale) {
  return route.kind === 'product' ? pathFor(locale, 'product', route.product.slug)
    : pathFor(locale, route.kind === 'missing' ? 'home' : route.kind)
}

export function matchRoute(pathname: string): Route {
  if (pathname === '/') return { kind: 'home', locale: defaultLocale }
  const [, localePart, section, slug, ...rest] = pathname.replace(/\/$/, '').split('/')
  const locale = isLocale(localePart) ? localePart : defaultLocale
  if (!isLocale(localePart) || rest.length) return { kind: 'missing', locale }
  if (section === undefined) return { kind: 'home', locale }
  if (section === segments[locale].catalog && slug === undefined) return { kind: 'catalog', locale }
  if (section === segments[locale].contact && slug === undefined) return { kind: 'contact', locale }
  if (section === segments[locale].product) {
    const product = products.find(item => item.slug === slug)
    if (product) return { kind: 'product', locale, product }
  }
  return { kind: 'missing', locale }
}

export const staticPaths = ['/', ...locales.flatMap(locale => [
  pathFor(locale, 'home'), pathFor(locale, 'catalog'), pathFor(locale, 'contact'),
  ...products.map(product => pathFor(locale, 'product', product.slug)),
])]
