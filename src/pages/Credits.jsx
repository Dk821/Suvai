import credits from '../data/imageCredits.json'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function Credits() {
  const { t } = useLanguage()
  useSeo(t.gallery.credits, t.gallery.sample)
  return (
    <section className="shell pb-24 pt-44">
      <h1 className="h-section text-deep">{t.gallery.credits}</h1>
      <p className="mt-4 max-w-2xl">{t.gallery.sample}</p>
      <p className="mt-2 max-w-2xl text-sm text-ink/70" lang="en">Sample images from Wikimedia Commons, resized and cropped for this site. Each remains under the licence shown.</p>
      <ul className="mt-8 divide-y divide-deep/12 text-sm" lang="en">
        {Object.entries(credits).map(([key, c]) => (
          <li key={key} className="py-3 [overflow-wrap:anywhere]">
            <a className="link" href={c.source} target="_blank" rel="noopener noreferrer">{c.title}</a> by {c.author} ({c.license})
          </li>
        ))}
      </ul>
    </section>
  )
}
