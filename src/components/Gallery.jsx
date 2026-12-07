import { useState } from 'react'
import { Expand } from 'lucide-react'
import Img from './Img'
import Lightbox from './Lightbox'
import FilterBar from './FilterBar'
import { useLanguage } from '../hooks/useLanguage'

export default function Gallery({ items, filters, labels, label, limit }) {
  const { t, l } = useLanguage()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const shown = (filter === 'all' ? items : items.filter((i) => i.category === filter)).slice(0, limit)
  // Enlarge just enough tiles that the grid ends on a full row (2 and 4 columns).
  const bigCount = shown.length % 4 || (shown.length >= 8 ? 4 : 0)
  const big = new Set(Array.from({ length: bigCount }, (_, k) => Math.floor((k * shown.length) / bigCount)))

  return (
    <>
      {filters && <FilterBar label={label} value={filter} onChange={setFilter} options={[['all', t.gallery.all], ...filters.map((f) => [f, labels[f]])]} />}
      <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-2 sm:auto-rows-[12rem] sm:gap-3 lg:auto-rows-[15rem] lg:grid-cols-4">
        {shown.map((item, i) => (
          <li key={item.id} className={big.has(i) ? 'col-span-2 row-span-2' : ''}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`${t.gallery.view}: ${l(item.alt)}`} className="zoom group relative block h-full w-full">
              <Img name={item.image} alt={l(item.alt)} sizes={big.has(i) ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} />
              <span className="absolute inset-0 flex items-end justify-between gap-2 bg-gradient-to-t from-night/90 to-transparent to-60% p-3 text-left text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {l(item.alt)}<Expand size={18} className="shrink-0" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink/65">{t.gallery.sample}</p>
      {open !== null && <Lightbox items={shown} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}
