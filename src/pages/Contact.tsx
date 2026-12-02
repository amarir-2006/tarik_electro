import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { business, mapUrl, type Locale } from '../config'
import type { Dictionary } from '../i18n'
import { Inquiry } from '../components/Inquiry'
import { PhoneLink, StoreAddress } from '../components/Shell'

export function Contact({ locale, t }: { locale: Locale; t: Dictionary }) {
  return <div className="frame contact-page">
    <div className="page-intro"><p className="eyebrow">{t.storeLabel}</p><h1>{t.contactTitle}</h1><p>{t.contactIntro}</p></div>
    <div className="contact-content">
      <div className="contact-grid">
        <section className="contact-details" aria-labelledby="store-name">
          <h2 id="store-name"><bdi>{business.name}</bdi></h2><p>{business.category[locale]}</p>
          <dl>
            <div><dt><MapPin size={19} aria-hidden="true" />{t.address}</dt><dd><StoreAddress locale={locale} /></dd></div>
            <div><dt><Phone size={19} aria-hidden="true" />{t.phone}</dt><dd><PhoneLink /></dd></div>
          </dl>
        </section>
        <section className="map-panel" aria-labelledby="map-title">
          <div className="map-ornament" aria-hidden="true"><span><MapPin size={34} strokeWidth={1.6} /></span></div>
          <h2 id="map-title">{business.address.city[locale]}</h2>
          <p>{t.contactMapNote}</p>
          <a href={mapUrl} className="button button-dark">{t.directions}</a>
        </section>
      </div>
      <section className="contact-inquiry" aria-labelledby="contact-inquiry-title">
        <div className="contact-inquiry-body"><MessageCircle size={28} strokeWidth={1.6} aria-hidden="true" /><div><h2 id="contact-inquiry-title">{t.contactPreviewTitle}</h2><p>{t.contactPreviewCopy}</p></div></div>
        <Inquiry t={t} />
      </section>
    </div>
  </div>
}
