import { AppLink } from '../navigation'
import { pathFor } from '../routes'
import { mediaPath, type Product } from '../products'
import type { Locale } from '../config'
import type { Dictionary } from '../i18n'
import { Inquiry } from './Inquiry'

type CardOptions = { locale: Locale; t: Dictionary; headingLevel?: 2 | 3; showInquiry?: boolean }

export function ProductCard({ product, locale, t, headingLevel = 3, showInquiry = false }: CardOptions & { product: Product }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const href = pathFor(locale, 'product', product.slug)

  return <article className="product-card">
    <AppLink href={href} className="product-link">
      <div className="product-visual">
        <img src={mediaPath(product.slug)} srcSet={`${mediaPath(product.slug, '-small')} 326w, ${mediaPath(product.slug)} 652w`}
          sizes="(max-width: 700px) 48vw, (max-width: 1000px) 32vw, 25vw" width="652" height="500" alt="" loading="lazy" decoding="async" />
        {product.example && <span className="example-tag product-tag">{t.example}</span>}
      </div>
      <div className="product-info">
        <p className="product-brand"><bdi>{product.brand}</bdi></p>
        <Heading><bdi>{product.name}</bdi></Heading>
        <p className="product-subtitle">{product.subtitle[locale]}</p>
        <p className="product-price">{t.price}</p>
      </div>
    </AppLink>
    {showInquiry && <div className="product-actions"><Inquiry t={t} productName={product.name} className="button-card" /></div>}
  </article>
}

export function ProductGrid({ items, ...options }: CardOptions & { items: readonly Product[] }) {
  return <div className="product-grid">{items.map(product => <ProductCard key={product.slug} product={product} {...options} />)}</div>
}
