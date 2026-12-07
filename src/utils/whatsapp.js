import { site } from '../data/site'

/** Official wa.me link. With no number configured, WhatsApp asks the sender to choose a contact. */
export function whatsappUrl(message) {
  const number = site.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const formatMessage = (title, rows) =>
  [`*${title}*`, '', ...rows.filter(([, v]) => v).map(([k, v]) => `*${k}:* ${v}`)].join('\n')
