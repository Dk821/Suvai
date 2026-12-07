import PageHeader from '../components/PageHeader'
import AboutSection from '../components/AboutSection'
import Stats from '../components/Stats'
import WhyUs from '../components/WhyUs'
import BananaLeaf from '../components/BananaLeaf'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function About() {
  const { t } = useLanguage()
  useSeo(t.nav.about, t.about.lead)
  return (
    <>
      <PageHeader title={t.nav.about} image="leaf-feast" />
      <AboutSection full />
      <Stats />
      <WhyUs />
      <BananaLeaf />
    </>
  )
}
