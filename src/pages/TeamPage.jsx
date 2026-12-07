import PageHeader from '../components/PageHeader'
import TeamGrid from '../components/TeamGrid'
import EnquirySection from '../components/EnquirySection'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function TeamPage() {
  const { t } = useLanguage()
  useSeo(t.nav.team, t.team.lead)
  return (
    <>
      <PageHeader title={t.team.title} lead={t.team.lead} image="tiffin" />
      <section className="band"><div className="shell"><h2 className="sr-only">{t.nav.team}</h2><TeamGrid /></div></section>
      <EnquirySection />
    </>
  )
}
