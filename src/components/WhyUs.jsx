import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { whyUs } from '../data/whyUs'
import { useLanguage } from '../hooks/useLanguage'

export default function WhyUs() {
  const { t, l } = useLanguage()
  return (
    <section className="band bg-cream">
      <div className="shell">
        <SectionTitle title={t.why.title} lead={t.why.lead} center />
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title.en} delay={(i % 4) * 0.08} className="border-t border-deep/15 py-7">
              <Icon size={30} strokeWidth={1.3} className="text-forest" aria-hidden="true" />
              <h3 className="mt-4 text-xl text-deep">{l(title)}</h3>
              <p className="mt-2 text-sm text-ink/75">{l(text)}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
