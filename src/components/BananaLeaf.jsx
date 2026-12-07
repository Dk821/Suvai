import { useState } from 'react'
import { leafDishes } from '../data/leaf'
import SectionTitle from './SectionTitle'
import { useLanguage } from '../hooks/useLanguage'

const outline = 'M2 52C6 30 20 12 46 8c14-2 22 2 34 1 22-1 52 3 66 17 10 10 12 24 6 36-9 18-34 28-66 27-18-1-30 3-48-1C18 83 4 70 2 52Z'

export default function BananaLeaf() {
  const { t, l } = useLanguage()
  const [active, setActive] = useState('rice')
  const dish = leafDishes.find((d) => d.id === active)

  return (
    <section className="band overflow-hidden bg-deep text-white">
      <div className="shell">
        <SectionTitle title={t.leaf.title} lead={t.leaf.lead} light />
        <div className="grid items-center gap-10 lg:grid-cols-[1.8fr_1fr]">
          <div className="relative aspect-[8/5] w-full">
            <svg viewBox="0 0 160 96" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs><clipPath id="leaf-clip"><path d={outline} /></clipPath></defs>
              <path d={outline} fill="#3d8b3a" />
              <g stroke="#8cc766" strokeWidth=".3" opacity=".5" fill="none" clipPath="url(#leaf-clip)">
                {Array.from({ length: 34 }, (_, i) => -4 + i * 4.8).map((x) => <path key={x} d={`M${x} 50q6-18 12-46M${x} 50q6 18 12 46`} />)}
              </g>
              <path d="M0 52C40 48 100 47 154 50" stroke="#a5d17a" strokeWidth="1.2" fill="none" />
            </svg>
            {leafDishes.map((d) => (
              <button key={d.id} type="button" onClick={() => setActive(d.id)} onMouseEnter={() => setActive(d.id)}
                aria-pressed={active === d.id} aria-label={l(d.name)} tabIndex={-1}
                style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.size}%`, background: `radial-gradient(circle at 38% 32%, #fff6, transparent 55%), ${d.color}` }}
                className={`absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_4px_10px_#0006] transition-[scale] ${active === d.id ? 'scale-115 outline-2 outline-offset-4 outline-white' : ''}`}
              >
                {d.id === 'rice' && <span className="absolute inset-[24%] rounded-full bg-[#c9761c]/90" />}
              </button>
            ))}
          </div>
          <div>
            <div aria-live="polite" className="min-h-36 border-l-2 border-gold pl-6">
              <h3 className="text-3xl">{l(dish.name)}</h3>
              <p className="mt-3 text-white/85">{l(dish.note)}</p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {leafDishes.map((d) => (
                <li key={d.id}>
                  <button type="button" onClick={() => setActive(d.id)} aria-pressed={active === d.id}
                    className={`rounded-[2px] border px-3 py-1.5 text-sm ${active === d.id ? 'border-white bg-white text-deep' : 'border-white/30 text-white/90'}`}>
                    {l(d.name)}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/70">{t.leaf.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
