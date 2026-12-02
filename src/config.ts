export const business = {
  name: 'TARIK ÉLECTRO',
  wordmark: ['TARIK', 'ÉLECTRO'],
  category: {
    fr: 'Magasin de téléphones mobiles', en: 'Mobile phone retailer', ar: 'متجر هواتف محمولة',
  },
  address: {
    street: 'Hay El Korssy, Avenue Moulay Abdallah, N27',
    city: { fr: 'Oulad Teima', en: 'Oulad Teima', ar: 'أولاد تايمة' },
    country: { fr: 'Maroc', en: 'Morocco', ar: 'المغرب' },
    streetArabic: 'حي الكرسي، شارع مولاي عبد الله، رقم 27',
    countryCode: 'MA',
  },
  telephone: { display: '+212 698 813 633', international: '+212698813633' },
} as const

export const site = {
  origin: import.meta.env.VITE_SITE_ORIGIN?.trim().replace(/\/+$/, '') || '',
  robots: 'noindex, nofollow, noarchive',
  whatsappMode: 'preview',
} as const

export function addressLines(locale: Locale) {
  return [
    locale === 'ar' ? business.address.streetArabic : business.address.street,
    `${business.address.city[locale]}${locale === 'ar' ? '،' : ','} ${business.address.country[locale]}`,
  ] as const
}

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${business.address.street}, ${business.address.city.en}, ${business.address.country.en}`,
)}`

export const locales = ['fr', 'ar', 'en'] as const
export type Locale = typeof locales[number]
export type Localized = Record<Locale, string>
export const localeNames: Record<Locale, string> = { fr: 'Français', ar: 'العربية', en: 'English' }
export const defaultLocale: Locale = 'fr'
export const localeKey = 'tarik-electro-locale'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.some(locale => locale === value)
}
