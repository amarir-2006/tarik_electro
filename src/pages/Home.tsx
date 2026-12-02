import { MapPin } from 'lucide-react'
import { business, type Locale } from '../config'
import { categoryIds, type Dictionary } from '../i18n'
import { AppLink } from '../navigation'
import { mediaPath, products, type Product } from '../products'
import { pathFor } from '../routes'
import { ProductGrid } from '../components/ProductCard'
import { Inquiry } from '../components/Inquiry'
import { StoreAddress, PhoneLink } from '../components/Shell'

const chargingExample = products.find(product => product.slug === 'magsafe-charger')

function ChargingFeature({ product, locale, t }: { product: Product; locale: Locale; t: Dictionary }) {
  return <section className="charging-feature" aria-labelledby="charging-title">
    <img src={mediaPath(product.slug)} alt="" width="652" height="500" loading="lazy" decoding="async" />
    <div className="charging-copy">
      <p className="eyebrow">{t.categories.charging}</p>
      <h2 id="charging-title">{t.chargingTitle}</h2>
      <p className="charging-model"><bdi>{product.name}</bdi><span className="example-tag">{t.example}</span></p>
      <AppLink href={pathFor(locale, 'product', product.slug)} className="underlined-link">{t.productDetails}</AppLink>
    </div>
  </section>
}

export function Home({ locale, t }: { locale: Locale; t: Dictionary }) {
  const catalog = pathFor(locale, 'catalog')
  const contact = pathFor(locale, 'contact')
  return <>
    <section className="frame hero" aria-labelledby="hero-title">
      <picture className="hero-visual" aria-hidden="true">
        <source media="(max-width: 650px)" srcSet={mediaPath('editorial-hero-mobile')} />
        <img src={mediaPath('editorial-hero')} width="1536" height="786" alt="" fetchPriority="high" />
      </picture>
      <div className="hero-content">
        <p className="eyebrow hero-location"><MapPin size={16} strokeWidth={1.8} aria-hidden="true" />{t.heroTop}</p>
        <h1 id="hero-title">{t.heroTitle[0]} <span>{t.heroTitle[1]}</span></h1>
        <p className="hero-copy">{t.heroCopy}</p>
        <div className="hero-actions">
          <AppLink className="button button-primary" href={catalog}>{t.explore}</AppLink>
          <AppLink className="button button-hero-secondary" href={contact}>{t.contact}</AppLink>
        </div>
      </div>
    </section>
    <section className="frame category-section" aria-labelledby="categories-title">
      <div className="section-heading"><h2 id="categories-title">{t.categoriesTitle}</h2></div>
      <ul className="category-list">
        {categoryIds.map(category => <li key={category}>
          <AppLink className="collection-link" href={`${catalog}?category=${category}`}>
            <div className={`collection-image collection-${category}`}>
              <img src={mediaPath(`collection-${category}`)} width="721" height="540" alt="" loading="lazy" decoding="async" />
            </div>
            <span>{t.categories[category]}</span>
          </AppLink>
        </li>)}
      </ul>
    </section>
    <section className="frame selected-section" aria-labelledby="selected-title">
      <div className="section-heading">
        <div><p className="eyebrow">{t.selectedLabel}</p><h2 id="selected-title">{t.selected}</h2><p>{t.selectedCopy}</p></div>
        <AppLink className="button button-outline" href={catalog}>{t.viewAll}</AppLink>
      </div>
      <ProductGrid items={products.slice(0, 4)} locale={locale} t={t} showInquiry />
    </section>
    <section className="frame editorial-section" aria-labelledby="audio-title">
      <img src={mediaPath('editorial-audio')} alt="" width="1200" height="800" loading="lazy" decoding="async" />
      <div className="editorial-copy">
        <p className="eyebrow">{t.audioLabel}</p><h2 id="audio-title">{t.audioTitle}</h2><p>{t.audioCopy}</p>
        <AppLink href={`${catalog}?category=audio`} className="button button-dark">{t.audioAction}</AppLink>
      </div>
    </section>
    <div className="frame lower-home">
      {chargingExample && <ChargingFeature product={chargingExample} locale={locale} t={t} />}
      <section className="store-section" aria-labelledby="store-title">
        <div className="store-heading">
          <span className="store-icon"><MapPin size={23} strokeWidth={1.6} aria-hidden="true" /></span>
          <p className="eyebrow">{t.storeLabel}</p>
        </div>
        <h2 id="store-title">{t.storeTitle}</h2>
        <div className="store-details"><StoreAddress locale={locale} /><PhoneLink /></div>
        <div className="store-actions">
          <AppLink href={contact} className="button button-dark">{t.contact}</AppLink>
          <Inquiry t={t} className="button-outline" />
        </div>
      </section>
    </div>
  </>
}
