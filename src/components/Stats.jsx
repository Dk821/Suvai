import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useContent } from '../hooks/useContent'
import { statsArePlaceholder } from '../data/stats'
import { useLanguage } from '../hooks/useLanguage'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (reduce) { setN(value); return }
    const controls = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [seen, value, reduce])
  return <span ref={ref} className="tabular-nums">{n.toLocaleString('en-IN')}{suffix}</span>
}

export default function Stats() {
  const { t } = useLanguage()
  const stats = useContent('stats')
  return (
    <section aria-label={t.stats.title} className="border-y border-gold/40 bg-sage py-12">
      <dl className="shell grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.id} className="flex flex-col-reverse justify-end px-2">
            <dt className="text-sm font-medium text-ink/75">{t.stats[s.id]}</dt>
            <dd className="font-display text-5xl text-deep"><Counter value={s.value} suffix={s.suffix} /></dd>
          </div>
        ))}
      </dl>
      {statsArePlaceholder && <p className="shell mt-6 text-center text-xs text-ink/70">{t.stats.note}</p>}
    </section>
  )
}
