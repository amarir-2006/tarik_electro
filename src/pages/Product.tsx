import { ChevronRight, Info } from 'lucide-react'
import { useId, useState } from 'react'
import type { Locale } from '../config'
import type { Dictionary } from '../i18n'
import { AppLink } from '../navigation'
import { mediaPath, products, type Product as ProductData } from '../products'
import { pathFor } from '../routes'
import { Inquiry } from '../components/Inquiry'
import { ProductGrid } from '../components/ProductCard'

const views = ['overview', 'detail'] as const

function Gallery({ product, t }: { product: ProductData; t: Dictionary }) {
  const [active, setActive] = useState<typeof views[number]>('overview')
  const main = useId()
  return <section className="gallery" aria-label={t.gallery}>
    <div id={main} className={`gallery-stage gallery-${active}`}>
      <img src={mediaPath(product.slug, active === 'overview' ? '' : '-detail')} fetchPriority="high" decoding="async"
        alt={`${product.name} · ${t.imageViews[active]}`} />
    </div>
    <div className="thumbnails">
      {views.map(view => <button type="button" className="thumbnail" key={view} aria-pressed={active === view} aria-controls={main}
        aria-label={t.imageViews[view]} onClick={() => setActive(view)}><img src={mediaPath(product.slug, view === 'overview' ? '-small' : '-detail')} alt="" decoding="async" /></button>)}
    </div>
    <p className="gallery-note">{t.galleryNote}</p>
  </section>
}

export function Product({ product, locale, t }: { product: ProductData; locale: Locale; t: Dictionary }) {
  const related = products.filter(item => item.slug !== product.slug).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 3)
  return <div className="frame product-page">
    <nav className="breadcrumb" aria-label={t.breadcrumb}>
      <ol><li><AppLink href={pathFor(locale, 'home')}>{t.home}</AppLink></li><li><ChevronRight aria-hidden="true" size={15} /><AppLink href={pathFor(locale, 'catalog')}>{t.catalog}</AppLink></li>
        <li><ChevronRight aria-hidden="true" size={15} /><span aria-current="page"><bdi>{product.name}</bdi></span></li></ol>
    </nav>
    <div className="product-layout">
      <Gallery product={product} t={t} />
      <section className="product-intro" aria-labelledby="product-name">
        <div className="product-intro-labels">
          <AppLink className="eyebrow product-category" href={`${pathFor(locale, 'catalog')}?category=${product.category}`}>{t.categories[product.category]}</AppLink>
          {product.example && <span className="example-tag">{t.example}</span>}
        </div>
        <h1 id="product-name"><bdi>{product.name}</bdi></h1>
        <p className="product-description">{product.description[locale]}</p>
        <div className="product-inquiry-block">
          <p className="detail-price">{t.price}</p>
          <Inquiry t={t} productName={product.name} />
          <p className="product-notice"><Info aria-hidden="true" size={17} />{t.productNote}</p>
        </div>
      </section>
    </div>
    <section className="specs" aria-labelledby="specs-title">
      <div><h2 id="specs-title">{t.specs}</h2><a href={product.manufacturerUrl} className="underlined-link">{t.specsSource}</a></div>
      <dl>{product.specifications.map(({ label, value }) => <div key={label.en}><dt>{label[locale]}</dt><dd><bdi>{value[locale]}</bdi></dd></div>)}</dl>
    </section>
    <section className="related" aria-labelledby="related-title"><h2 id="related-title">{t.related}</h2><ProductGrid items={related} locale={locale} t={t} /></section>
  </div>
}
