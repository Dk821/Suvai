import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import Gallery from '../components/Gallery'
import { useContent } from '../hooks/useContent'
import { eventFilters, foodFilters } from '../data/gallery'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function GalleryPage() {
  const { t } = useLanguage()
  const food = useContent('foodGallery')
  const events = useContent('eventGallery')
  useSeo(t.nav.gallery, `${t.gallery.foodLead} ${t.gallery.eventLead}`)
  return (
    <>
      <PageHeader title={t.gallery.title} image="stage" />
      <section id="food" className="band">
        <div className="shell">
          <SectionTitle title={t.gallery.foodTitle} lead={t.gallery.foodLead} />
          <Gallery items={food} filters={foodFilters} labels={t.food} label={t.gallery.foodTitle} />
        </div>
      </section>
      <section id="events" className="band bg-cream">
        <div className="shell">
          <SectionTitle title={t.gallery.eventTitle} lead={t.gallery.eventLead} />
          <Gallery items={events} filters={eventFilters} labels={t.gallery} label={t.gallery.eventTitle} />
        </div>
      </section>
    </>
  )
}
