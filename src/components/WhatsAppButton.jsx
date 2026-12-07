import WhatsAppIcon from './WhatsAppIcon'
import { whatsappUrl } from '../utils/whatsapp'
import { useLanguage } from '../hooks/useLanguage'

export default function WhatsAppButton({ message, label, className = 'btn btn-primary', floating = false, ariaLabel }) {
  const { t } = useLanguage()
  const props = { href: whatsappUrl(message || t.wa.general), target: '_blank', rel: 'noopener noreferrer' }
  if (floating) {
    return (
      <a {...props} aria-label={t.cta.whatsapp} title={t.cta.whatsapp}
        className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#117a41] text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105">
        <WhatsAppIcon size={28} />
      </a>
    )
  }
  return (
    <a {...props} className={className} aria-label={ariaLabel}>
      <WhatsAppIcon size={18} />
      {label || t.cta.whatsapp}
    </a>
  )
}
