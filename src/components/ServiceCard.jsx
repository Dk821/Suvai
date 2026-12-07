import Img from './Img'
import Reveal from './Reveal'
import WhatsAppButton from './WhatsAppButton'
import { useLanguage } from '../hooks/useLanguage'

export default function ServiceCard({ service, wide = false, last = false }) {
  const { t, l } = useLanguage()
  const title = l(service.title)
  return (
    <Reveal as="article" className={`group flex flex-col ${wide ? 'sm:col-span-2' : ''} ${last ? 'lg:col-span-2' : ''}`}>
      <div id={service.id} className="zoom aspect-[4/3] sm:aspect-auto sm:h-72">
        <Img name={service.image} alt={title} sizes={wide ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'} />
      </div>
      <h3 className="mt-5 text-2xl text-deep">{title}</h3>
      <p className="mt-2 flex-1 text-ink/75">{l(service.text)}</p>
      <div className="mt-4">
        <WhatsAppButton className="link" label={t.cta.enquire} message={`${t.wa.service} ${title}.`} ariaLabel={`${t.cta.enquire}: ${title}`} />
      </div>
    </Reveal>
  )
}
