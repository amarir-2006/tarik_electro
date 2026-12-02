import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion'
import { business, site } from '../config'
import type { Dictionary } from '../i18n'
import { Dialog } from './Dialog'

export function Inquiry({ t, productName, className = 'button-primary' }: { t: Dictionary; productName?: string; className?: string }) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const message = productName ? t.productMessage(productName) : t.generalMessage
  return <>
    <button type="button" className={`button ${className}`} aria-label={productName ? `${t.inquire} · ${productName}` : undefined} aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <MessageCircle size={19} aria-hidden="true" />{t.inquire}
    </button>
    {site.whatsappMode === 'preview' && open && <Dialog title={t.previewTitle} close={() => setOpen(false)} t={t} className="inquiry-dialog">
      <p className="dialog-note">{t.previewCopy}</p>
      <div className="message-preview">
        <div className="message-heading"><MessageCircle size={22} aria-hidden="true" /><div><bdi>{business.name}</bdi><small>{t.previewTag}</small></div></div>
        <LazyMotion features={domAnimation}><m.p className="message-bubble" initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          {message}
        </m.p></LazyMotion>
      </div>
      <button type="button" className="button button-primary dialog-done" onClick={() => setOpen(false)}>{t.previewClose}</button>
    </Dialog>}
  </>
}
