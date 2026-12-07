import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  const { t } = useLanguage()
  useSeo('404', t.notFound)
  return (
    <section className="shell grid min-h-[70vh] place-content-center justify-items-center gap-6 pt-32 text-center">
      <h1 className="h-section text-deep">{t.notFound}</h1>
      <Link to="/" className="btn btn-primary">{t.cta.home}</Link>
    </section>
  )
}
