import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import Stats from '../components/Stats'
import ServiceCard from '../components/ServiceCard'
import SectionTitle from '../components/SectionTitle'
import WhyUs from '../components/WhyUs'
import BananaLeaf from '../components/BananaLeaf'
import FoodCard from '../components/FoodCard'
import Gallery from '../components/Gallery'
import TeamGrid from '../components/TeamGrid'
import TestimonialGrid from '../components/TestimonialGrid'
import EnquirySection from '../components/EnquirySection'
import WhatsAppButton from '../components/WhatsAppButton'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function Home() {
  const { t } = useLanguage()
  const services = useContent('services')
  const foods = useContent('foodItems')
  const foodPhotos = useContent('foodGallery')
  const events = useContent('eventGallery')
  useSeo('', t.hero.text)

  return (
    <>
      <Hero />
      <AboutSection />
      <Stats />
      <section className="band">
        <div className="shell">
          <SectionTitle title={t.services.title} lead={t.services.lead} />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <ServiceCard key={s.id} service={s} wide={i === 0} last={i === services.length - 1} />)}
          </div>
          <p className="mt-6 text-xs text-ink/65">{t.gallery.sample}</p>
          <Link to="/services" className="btn btn-outline mt-8">{t.cta.allServices}</Link>
        </div>
      </section>
      <WhyUs />
      <BananaLeaf />
      <section className="band">
        <div className="shell">
          <SectionTitle title={t.menu.title} lead={t.menu.lead} />
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {['idli', 'dosa', 'biryani', 'payasam'].map((id) => <li key={id}><FoodCard item={foods.find((f) => f.id === id)} /></li>)}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/menu" className="btn btn-primary">{t.cta.fullMenu}</Link>
            <Link to="/menu#custom" className="btn btn-outline">{t.cta.quote}</Link>
            <WhatsAppButton className="btn btn-outline" />
          </div>
        </div>
      </section>
      <section className="band bg-cream">
        <div className="shell">
          <SectionTitle title={t.gallery.foodTitle} lead={t.gallery.foodLead} />
          <Gallery items={foodPhotos} limit={5} />
          <Link to="/gallery#food" className="btn btn-outline mt-8">{t.cta.fullGallery}</Link>
        </div>
      </section>
      <section className="band">
        <div className="shell">
          <SectionTitle title={t.gallery.eventTitle} lead={t.gallery.eventLead} />
          <Gallery items={events} limit={5} />
          <Link to="/gallery#events" className="btn btn-outline mt-8">{t.cta.fullGallery}</Link>
        </div>
      </section>
      <section className="band bg-cream">
        <div className="shell">
          <SectionTitle title={t.team.title} lead={t.team.lead} center />
          <TeamGrid />
        </div>
      </section>
      <section className="band">
        <div className="shell">
          <SectionTitle title={t.testimonials.title} lead={t.testimonials.lead} />
          <TestimonialGrid />
        </div>
      </section>
      <EnquirySection />
    </>
  )
}
