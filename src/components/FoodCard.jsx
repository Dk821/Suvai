import Img from './Img'
import VegMark from './VegMark'
import WhatsAppButton from './WhatsAppButton'
import { useLanguage } from '../hooks/useLanguage'

export default function FoodCard({ item }) {
  const { t, l } = useLanguage()
  const name = l(item.name)
  const kind = item.veg ? t.menu.veg : t.menu.nonveg
  return (
    <article className="group flex h-full flex-col border border-deep/12 bg-white">
      <div className="zoom aspect-square">
        <Img name={item.image} alt={name} sizes="(min-width: 1024px) 25vw, 50vw" />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 text-lg text-deep [overflow-wrap:anywhere] sm:text-xl">{name}</h3>
          <span className="mt-1.5" title={kind}><VegMark veg={item.veg} /><span className="sr-only">{kind}</span></span>
        </div>
        <p className="mt-1 flex-1 text-sm text-ink/70">{l(item.text)}</p>
        <div className="mt-3 text-sm">
          <WhatsAppButton className="link" label={t.cta.enquire} message={`${t.wa.dish} ${name}.`} ariaLabel={`${t.cta.enquire}: ${name}`} />
        </div>
      </div>
    </article>
  )
}
