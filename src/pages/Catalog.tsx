import { ChevronDown, Search, SearchX, SlidersHorizontal } from 'lucide-react'
import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from 'react'
import type { Locale } from '../config'
import { categoryIds, type Category, type Dictionary } from '../i18n'
import { useNavigation } from '../navigation'
import { brands, products } from '../products'
import { pathFor } from '../routes'
import { Dialog } from '../components/Dialog'
import { ProductGrid } from '../components/ProductCard'

const sorts = ['featured', 'ascending', 'descending'] as const
type Sort = typeof sorts[number]
const subscribeToHydration = () => () => {}
const readClientSnapshot = () => true
const readServerSnapshot = () => false
const normalize = (value: string) => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/ـ/g, '')

function Select({ label, children, value, update, id }: {
  label: string; children: ReactNode; value: string; update: (value: string) => void; id: string;
}) {
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    <div className="select-wrap">
      <select id={id} value={value} onChange={event => update(event.target.value)}>{children}</select>
      <ChevronDown size={16} aria-hidden="true" />
    </div>
  </div>
}

function CatalogFilters({ t, category, brand, setCategory, setBrand }: {
  t: Dictionary; category: Category | ''; brand: string; setCategory: (value: Category | '') => void; setBrand: (value: string) => void;
}) {
  const id = useId()
  return <div className="catalog-filters">
    <fieldset className="category-filter">
      <legend>{t.category}</legend>
      {(['', ...categoryIds] as const).map(value => <button key={value} type="button" aria-pressed={category === value}
        data-category={value} onClick={() => setCategory(value)}>{value ? t.categories[value] : t.allCategories}</button>)}
    </fieldset>
    <Select id={`${id}-brand`} label={t.brand} value={brand} update={setBrand}>
      <option value="">{t.allBrands}</option>{brands.map(name => <option key={name}>{name}</option>)}
    </Select>
  </div>
}

export function Catalog({ locale, t }: { locale: Locale; t: Dictionary }) {
  const uid = useId()
  const { location, go } = useNavigation()
  const params = new URLSearchParams(location.search)
  // The static catalog ships unfiltered. URL filters apply as soon as hydration completes.
  const ready = useSyncExternalStore(subscribeToHydration, readClientSnapshot, readServerSnapshot)
  const [draft, setDraft] = useState<string | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const urlQuery = ready ? params.get('q') ?? '' : ''
  const query = draft ?? urlQuery
  useEffect(() => setDraft(null), [urlQuery])
  const category = ready ? categoryIds.find(id => id === params.get('category')) ?? '' : ''
  const brand = ready ? brands.find(name => name === params.get('brand')) ?? '' : ''
  const sort: Sort = ready ? sorts.find(item => item === params.get('sort')) ?? 'featured' : 'featured'

  function update(key: 'q' | 'category' | 'brand' | 'sort', value: string, replace = false) {
    const next = new URLSearchParams(location.search)
    if (value && !(key === 'sort' && value === 'featured')) next.set(key, value)
    else next.delete(key)
    go(pathFor(locale, 'catalog') + (next.size ? `?${next}` : ''), replace)
  }

  function reset() {
    setDraft(null)
    go(pathFor(locale, 'catalog'))
  }

  const term = normalize(query).trim().split(/\s+/).filter(Boolean)
  const matching = products.filter(product => {
    if (category && product.category !== category || brand && product.brand !== brand) return false
    const searchText = normalize([product.name, product.brand, product.description[locale], product.keywords[locale], t.categories[product.category]].join(' '))
    return term.every(token => searchText.includes(token))
  })
  if (sort !== 'featured') {
    const collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' })
    const direction = sort === 'ascending' ? 1 : -1
    matching.sort((first, second) => direction * collator.compare(first.name, second.name))
  }
  const filtered = Boolean(query || category || brand || sort !== 'featured')
  const filterControls = <CatalogFilters t={t} category={category} brand={brand} setCategory={value => update('category', value)} setBrand={value => update('brand', value)} />

  return <div className="frame catalog-page">
    <div className="page-intro"><h1>{t.catalog}</h1><p>{t.catalogIntro}</p></div>
    <section className="catalog-content" aria-label={t.catalog}>
      <aside className="filter-sidebar" aria-label={t.filters}>
        <div className="filter-heading"><SlidersHorizontal size={19} aria-hidden="true" /><h2>{t.filters}</h2></div>
        {filterControls}
      </aside>
      <div className="catalog-results">
        <div className="catalog-controls">
          <div className="field catalog-search">
            <label htmlFor={`${uid}-query`}>{t.search}</label>
            <div className="search-field">
              <Search size={19} aria-hidden="true" />
              <input id={`${uid}-query`} type="search" dir={query ? 'auto' : locale === 'ar' ? 'rtl' : 'ltr'} placeholder={t.searchPlaceholder} value={query}
                onChange={event => { setDraft(event.target.value); update('q', event.target.value, true) }} />
            </div>
          </div>
          <button className="button button-outline mobile-filters" type="button" aria-haspopup="dialog" data-filtered={Boolean(category || brand)} onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal size={18} aria-hidden="true" />{t.filters}
          </button>
          <Select id={`${uid}-sort`} label={t.sort} value={sort} update={value => update('sort', value)}>
            {sorts.map(item => <option key={item} value={item}>{t[item]}</option>)}
          </Select>
        </div>
        <div className="result-bar"><p role="status" aria-live="polite">{t.results(matching.length)}</p>{filtered && <button className="text-button" type="button" onClick={reset}>{t.reset}</button>}</div>
        {matching.length ? <ProductGrid items={matching} locale={locale} t={t} headingLevel={2} /> : <div className="empty-state">
          <SearchX size={36} strokeWidth={1.55} aria-hidden="true" /><h2>{t.noResults}</h2><p>{t.noResultsCopy}</p>
          <button type="button" className="button button-outline" onClick={reset}>{t.reset}</button>
        </div>}
      </div>
    </section>
    {filtersOpen && <Dialog title={t.filters} t={t} close={() => setFiltersOpen(false)} className="filter-dialog">
      {filterControls}
      <div className="filter-dialog-actions">
        <button className="button button-primary" type="button" onClick={() => setFiltersOpen(false)}>{t.showResults}</button>
        {filtered && <button className="text-button" type="button" onClick={reset}>{t.reset}</button>}
      </div>
    </Dialog>}
  </div>
}
