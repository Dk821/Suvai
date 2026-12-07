import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import FilterBar from '../components/FilterBar'
import FoodCard from '../components/FoodCard'
import PackageBuilder from '../components/PackageBuilder'
import BananaLeaf from '../components/BananaLeaf'
import Img from '../components/Img'
import WhatsAppButton from '../components/WhatsAppButton'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function FoodMenu() {
  const { t, l } = useLanguage()
  const categories = useContent('categories')
  const items = useContent('foodItems')
  const [params, setParams] = useSearchParams()
  const filterable = categories.filter((c) => c.id !== 'custom')
  const active = filterable.some((c) => c.id === params.get('category')) ? params.get('category') : 'all'
  const shown = active === 'all' ? items : items.filter((i) => i.categories.includes(active))
  useSeo(t.nav.menu, t.menu.lead)

  return (
    <>
      <PageHeader title={t.menu.title} lead={t.menu.lead} image="thali" />
      <section className="band">
        <div className="shell">
          <SectionTitle title={t.menu.categories} />
          <ul className="grid gap-x-8 md:grid-cols-2">
            {categories.map((c) => (
              <li key={c.id} className="border-b border-deep/12">
                <Link to={c.id === 'custom' ? '/menu#custom' : `/menu?category=${c.id}#dishes`} className="group flex items-center gap-4 py-4">
                  <span className="zoom block h-20 w-20 shrink-0 rounded-full sm:h-24 sm:w-24"><Img name={c.image} alt="" sizes="96px" /></span>
                  <span className="min-w-0">
                    <span className="font-display block text-xl text-deep group-hover:text-forest sm:text-2xl">{l(c.title)}</span>
                    <span className="block text-sm text-ink/70">{l(c.text)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="dishes" className="band bg-cream">
        <div className="shell">
          <SectionTitle title={t.menu.dishes} />
          <FilterBar label={t.menu.categories} value={active}
            onChange={(id) => setParams(id === 'all' ? {} : { category: id }, { replace: true })}
            options={[['all', t.menu.all], ...filterable.map((c) => [c.id, l(c.title)])]} />
          <p role="status" className="mb-4 text-sm text-ink/65">{shown.length} {t.menu.showing}</p>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {shown.map((item) => <li key={item.id}><FoodCard item={item} /></li>)}
          </ul>
          <WhatsAppButton className="btn btn-primary mt-10" />
        </div>
      </section>
      <PackageBuilder />
      <BananaLeaf />
    </>
  )
}
