import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import EnquirySection from '../components/EnquirySection'
import WhatsAppButton from '../components/WhatsAppButton'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { site } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'
import { useSeo } from '../hooks/useSeo'

export default function Contact() {
  const { t, l } = useLanguage()
  useSeo(t.nav.contact, `${t.contact.lead} ${t.place}`)
  const tel = site.phone && `tel:${site.phone.replace(/\s/g, '')}`
  const address = [site.streetAddress, t.place, site.postalCode].filter(Boolean).join(', ')
  const rows = [
    [MapPin, t.contact.address, address],
    [Phone, t.contact.phone, site.phone ? <a className="link" href={tel}>{site.phone}</a> : <em>{t.contact.phoneTbc}</em>],
    [WhatsAppIcon, t.contact.whatsapp, site.whatsappNumber ? `+${site.whatsappNumber}` : <em>{t.contact.waTbc}</em>],
    [Mail, t.contact.email, site.email ? <a className="link" href={`mailto:${site.email}`}>{site.email}</a> : <em>{t.contact.emailTbc}</em>],
    [Clock, t.contact.hours, l(site.hours) || <em>{t.contact.hoursTbc}</em>],
  ]

  return (
    <>
      <PageHeader title={t.contact.title} lead={t.contact.lead} image="kolam" />
      <section className="band">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section text-deep">{t.brand}</h2>
            <dl className="mt-6">
              {rows.map(([Icon, label, value]) => (
                <div key={label} className="flex gap-4 border-b border-deep/12 py-4">
                  <span className="mt-1 text-forest" aria-hidden="true"><Icon size={22} /></span>
                  <div className="min-w-0"><dt className="text-sm font-semibold text-bronze">{label}</dt><dd>{value}</dd></div>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton />
              {tel && <a href={tel} className="btn btn-outline"><Phone size={18} />{t.cta.call}</a>}
            </div>
          </div>
          <div className="min-h-80 bg-sage">
            {site.mapEmbedUrl
              ? <iframe title={t.contact.map} src={site.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-80 w-full border-0" allowFullScreen />
              : <div className="grid h-full min-h-80 place-content-center justify-items-center gap-3 border border-dashed border-forest/50 p-8 text-center text-deep">
                  <MapPin size={40} strokeWidth={1.2} /><p className="font-display text-2xl">{t.contact.map}</p><p className="max-w-xs text-sm">{t.contact.mapSoon}</p>
                </div>}
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  )
}
