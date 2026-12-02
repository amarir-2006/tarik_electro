import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import type { Dictionary } from '../i18n'

export function Dialog({ title, t, children, close, className = '' }: {
  title: string; t: Dictionary; children: ReactNode; close: () => void; className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    element?.showModal()
    element?.querySelector<HTMLElement>('[data-dialog-focus]')?.focus()
    const scrollState = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.documentElement.style.overflow = scrollState
      queueMicrotask(() => {
        if (opener instanceof HTMLElement && opener.isConnected && document.activeElement === document.body) opener.focus()
      })
    }
  }, [])

  return <dialog ref={dialog} className={`dialog ${className}`} aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const bounds = event.currentTarget.getBoundingClientRect()
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close()
    }}>
    <div className="dialog-header">
      <h2 id={titleId}>{title}</h2>
      <button type="button" className="icon-button" aria-label={t.close} onClick={close}><X aria-hidden="true" /></button>
    </div>
    {children}
  </dialog>
}
