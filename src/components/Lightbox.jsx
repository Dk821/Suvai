import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Img from './Img'
import { useLanguage } from '../hooks/useLanguage'

const control = 'grid h-12 w-12 shrink-0 place-items-center border border-white/30 text-white hover:bg-white/15'

export default function Lightbox({ items, index, onIndex, onClose }) {
  const { t, l } = useLanguage()
  const ref = useRef(null)
  const touchX = useRef(null)
  const item = items[index]
  const step = (d) => onIndex((index + d + items.length) % items.length)

  // A native modal <dialog> traps focus and handles Escape.
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      dialog.close()
      previous?.focus()
    }
  }, [])

  return createPortal(
    <dialog ref={ref} aria-label={l(item.alt)} onCancel={(e) => { e.preventDefault(); onClose() }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1) }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#081c13] p-4 text-white">
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm tabular-nums text-white/70">{index + 1} / {items.length}</span>
          <button type="button" className={control} onClick={onClose} aria-label={t.gallery.close}><X /></button>
        </div>
        <figure className="flex min-h-0 flex-1 flex-col items-center gap-3">
          <div className="relative min-h-0 w-full flex-1">
            <div className="absolute inset-0"><Img key={item.image} name={item.image} alt={l(item.alt)} eager className="!object-contain" /></div>
          </div>
          <figcaption className="text-center text-sm">{l(item.alt)}</figcaption>
        </figure>
        <div className="flex justify-center gap-4">
          <button type="button" className={control} onClick={() => step(-1)} aria-label={t.gallery.prev}><ChevronLeft /></button>
          <button type="button" className={control} onClick={() => step(1)} aria-label={t.gallery.next}><ChevronRight /></button>
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
