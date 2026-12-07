import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Brand from './Brand'
import WhatsAppButton from './WhatsAppButton'
import { useLanguage } from '../hooks/useLanguage'
import { useContent } from '../hooks/useContent'
import { navItems } from '../data/navigation'
import { site } from '../data/site'

const column = (title, children) => (
  <div>
    <h2 className="mb-4 text-lg text-gold">{title}</h2>
    <ul className="space-y-2 text-sm text-white/80">{children}</ul>
  </div>
)

export default function Footer() {
  const { t, l } = useLanguage()
  const services = useContent('services')
  const categories = useContent('categories')
  const item = (to, label, key) => <li key={key || to}><Link to={to} className="hover:text-white hover:underline">{label}</Link></li>
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })

  return (
    <footer className="bg-night pb-24 pt-16 text-white">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:gap-8">
        <div>
          <Brand light />
          <p className="mt-4 text-sm text-white/80">{t.footer.about}</p>
          <WhatsAppButton className="btn btn-light mt-5" />
        </div>
        {column(t.footer.links, navItems.map(([k, to]) => item(to, t.nav[k])))}
        {column(t.footer.services, services.map((s) => item(`/services#${s.id}`, l(s.title))))}
        {column(t.footer.menu, categories.map((c) => item(c.id === 'custom' ? '/menu#custom' : `/menu?category=${c.id}#dishes`, l(c.title), c.id)))}
        {column(t.footer.contact, <>
          <li className="flex gap-2"><MapPin size={16} className="mt-1 shrink-0" />{t.place}</li>
          <li className="flex gap-2"><Phone size={16} className="mt-1 shrink-0" />{site.phone ? <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a> : t.contact.phoneTbc}</li>
          <li className="flex gap-2 break-all"><Mail size={16} className="mt-1 shrink-0" />{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : t.contact.emailTbc}</li>
          <li className="pt-3 text-gold">{t.footer.follow}</li>
          {Object.entries(site.social).map(([name, url]) => (
            <li key={name}>
              {url
                ? <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:underline">{name}</a>
                : <span className="text-white/60"><span className="capitalize">{name}</span> ({t.footer.soon})</span>}
            </li>
          ))}
        </>)}
      </div>
      <div className="shell mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/70">
        <p>© {new Date().getFullYear()} {t.brand}. {t.footer.rights} · <Link to="/credits" className="underline">{t.gallery.credits}</Link></p>
        <button type="button" onClick={toTop} className="btn btn-ghost"><ArrowUp size={16} />{t.cta.top}</button>
      </div>
    </footer>
  )
}
