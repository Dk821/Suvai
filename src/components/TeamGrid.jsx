import { UserRound } from 'lucide-react'
import Img from './Img'
import Reveal from './Reveal'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'

export default function TeamGrid() {
  const { t, l } = useLanguage()
  const team = useContent('team')
  return (
    <>
      <ul className="grid gap-8 sm:grid-cols-3">
        {team.map((m, i) => (
          <Reveal as="li" key={m.id} delay={i * 0.1}>
            <div className="mx-auto aspect-[4/5] max-w-64 overflow-hidden rounded-t-full border border-gold/60 bg-sage">
              {m.image
                ? <Img name={m.image} alt={`${l(m.name)}, ${l(m.role)}`} sizes="(min-width: 640px) 33vw, 100vw" />
                : <div className="grid h-full place-content-center justify-items-center gap-2 text-forest"><UserRound size={64} strokeWidth={0.9} /><span className="text-xs">{t.team.photo}</span></div>}
            </div>
            <div className="mt-5 text-center">
              <h3 className="text-2xl text-deep">{l(m.name)}</h3>
              <p className="font-semibold text-bronze">{l(m.role)}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-ink/75">{l(m.text)}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 text-center text-xs text-ink/65">{t.team.note}</p>
    </>
  )
}
