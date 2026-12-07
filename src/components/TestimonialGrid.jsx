import Testimonial from './Testimonial'
import Reveal from './Reveal'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'

export default function TestimonialGrid() {
  const { t } = useLanguage()
  const items = useContent('testimonials')
  return (
    <>
      {items.some((i) => i.sample) && <p className="mb-6 border-l-2 border-gold bg-sage px-4 py-3 text-sm">{t.testimonials.note}</p>}
      <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {items.map((item) => (
          <li key={item.id} className="w-[85%] shrink-0 snap-start md:w-auto"><Reveal className="h-full"><Testimonial item={item} /></Reveal></li>
        ))}
      </ul>
    </>
  )
}
