import { Star } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export default function Testimonial({ item }) {
  const { t, l } = useLanguage()
  return (
    <figure className="flex h-full flex-col border border-t-2 border-deep/12 border-t-gold bg-white p-7">
      <div className="flex items-center justify-between gap-3">
        <div role="img" aria-label={`${t.testimonials.rating}: ${item.rating} ${t.testimonials.of}`} className="flex gap-1 text-gold">
          {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={17} fill={n <= item.rating ? 'currentColor' : 'none'} />)}
        </div>
        {item.sample && <span className="border border-bronze/50 px-2 py-0.5 text-xs font-semibold text-bronze">{t.testimonials.sample}</span>}
      </div>
      <blockquote className="mt-5 flex-1 text-ink/85">{l(item.review)}</blockquote>
      <figcaption className="mt-6 border-t border-deep/10 pt-4">
        <span className="font-display block text-lg text-deep">{l(item.name)}</span>
        <span className="text-sm text-ink/65">{t.events[item.event]}</span>
      </figcaption>
    </figure>
  )
}
