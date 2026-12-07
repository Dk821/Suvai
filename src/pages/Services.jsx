import PageHeader from '../components/PageHeader'
import ServiceCard from '../components/ServiceCard'
import WhyUs from '../components/WhyUs'
import EnquirySection from '../components/EnquirySection'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function Services() {
  const { t } = useLanguage()
  const services = useContent('services')
  useSeo(t.nav.services, t.services.lead)
  return (
    <>
      <PageHeader title={t.services.title} lead={t.services.lead} image="buffet" />
      <section className="band">
        <h2 className="sr-only">{t.nav.services}</h2>
        <div className="shell grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} wide={i === 0} last={i === services.length - 1} />)}
        </div>
        <p className="shell mt-8 text-xs text-ink/65">{t.gallery.sample}</p>
      </section>
      <WhyUs />
      <EnquirySection />
    </>
  )
}
