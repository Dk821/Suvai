import PageHeader from '../components/PageHeader'
import TestimonialGrid from '../components/TestimonialGrid'
import EnquirySection from '../components/EnquirySection'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function TestimonialsPage() {
  const { t } = useLanguage()
  useSeo(t.nav.testimonials, t.testimonials.lead)
  return (
    <>
      <PageHeader title={t.testimonials.title} lead={t.testimonials.lead} image="leaf-feast" />
      <section className="band bg-cream"><div className="shell"><h2 className="sr-only">{t.nav.testimonials}</h2><TestimonialGrid /></div></section>
      <EnquirySection />
    </>
  )
}
