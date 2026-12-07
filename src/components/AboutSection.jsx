import { Link } from 'react-router-dom'
import Img from './Img'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import { useLanguage } from '../hooks/useLanguage'

export default function AboutSection({ full = false }) {
  const { t } = useLanguage()
  return (
    <section className="band">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pb-6 pr-6">
          <div className="absolute inset-0 left-6 top-6 border border-gold" aria-hidden="true" />
          <div className="zoom group relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Img name="leaf-serving" alt={t.about.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </Reveal>
        <div>
          <SectionTitle title={t.about.title} lead={t.about.lead} />
          <p className="-mt-6 text-ink/75">{t.about.body}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[['missionTitle', 'mission'], ['visionTitle', 'vision']].map(([h, p]) => (
              <Reveal key={h} className="border-l-2 border-gold pl-4">
                <h3 className="text-xl text-deep">{t.about[h]}</h3>
                <p className="mt-2 text-sm text-ink/75">{t.about[p]}</p>
              </Reveal>
            ))}
          </div>
          {!full && <Link to="/about" className="btn btn-outline mt-8">{t.cta.readMore}</Link>}
        </div>
      </div>
    </section>
  )
}
