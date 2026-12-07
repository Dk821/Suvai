import { useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import VegMark from './VegMark'
import SectionTitle from './SectionTitle'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'
import { formatMessage, whatsappUrl } from '../utils/whatsapp'
import { isGuestCount } from '../utils/validate'
import { site } from '../data/site'

export default function PackageBuilder() {
  const { t, l } = useLanguage()
  const items = useContent('foodItems')
  const [event, setEvent] = useState('')
  const [guests, setGuests] = useState('')
  const [pref, setPref] = useState('veg')
  const [picked, setPicked] = useState([])
  const [tried, setTried] = useState(false)

  const available = items.filter((i) => pref === 'both' || i.veg === (pref === 'veg'))
  const chosen = available.filter((i) => picked.includes(i.id))
  const eventError = tried && !event
  const guestError = tried && !isGuestCount(guests)
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (!event || !isGuestCount(guests)) {
      e.currentTarget.elements[!event ? 'event' : 'guests'].focus()
      return
    }
    window.location.assign(whatsappUrl(formatMessage(`${t.builder.msg} – ${t.brand}`, [
      [t.builder.event, t.events[event]], [t.builder.guests, guests], [t.builder.preference, t.form[pref]],
      [t.builder.items, chosen.map((i) => l(i.name)).join(', ')],
    ])))
  }

  return (
    <section id="custom" className="band bg-sage">
      <div className="shell">
        <SectionTitle title={t.builder.title} lead={t.builder.lead} />
        <form noValidate onSubmit={submit} className="grid grid-cols-1 gap-6 bg-white p-5 sm:p-8 md:grid-cols-3">
          <div>
            <label htmlFor="b-event" className="mb-1 block text-sm font-semibold text-deep">{t.builder.event} *</label>
            <select id="b-event" name="event" value={event} onChange={(e) => setEvent(e.target.value)} className="field" aria-invalid={eventError} aria-describedby={eventError ? 'b-event-e' : undefined}>
              <option value="">{t.builder.choose}</option>
              {Object.entries(t.events).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            {eventError && <p id="b-event-e" className="mt-1 text-sm text-[#a3261b]">{t.errors.required}</p>}
          </div>
          <div>
            <label htmlFor="b-guests" className="mb-1 block text-sm font-semibold text-deep">{t.builder.guests} *</label>
            <input id="b-guests" name="guests" inputMode="numeric" maxLength={5} value={guests} onChange={(e) => setGuests(e.target.value)} className="field" aria-invalid={guestError} aria-describedby={guestError ? 'b-guests-e' : undefined} />
            {guestError && <p id="b-guests-e" className="mt-1 text-sm text-[#a3261b]">{t.errors.guests}</p>}
          </div>
          <fieldset className="min-w-0">
            <legend className="mb-1 text-sm font-semibold text-deep">{t.builder.preference}</legend>
            <div className="flex gap-2">
              {['veg', 'nonveg', 'both'].map((k) => (
                <button key={k} type="button" className="chip min-h-12 flex-1 !whitespace-normal !px-1" aria-pressed={pref === k} onClick={() => setPref(k)}>{t.form[k]}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="min-w-0 md:col-span-3">
            <legend className="mb-3 text-sm font-semibold text-deep">{t.builder.items} ({chosen.length} {t.builder.selected})</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {available.map((i) => (
                <label key={i.id} className={`flex min-h-12 min-w-0 cursor-pointer items-center gap-2 border px-3 py-2 text-sm ${picked.includes(i.id) ? 'border-deep bg-sage' : 'border-deep/20'}`}>
                  <input type="checkbox" className="h-4 w-4 shrink-0 accent-deep" checked={picked.includes(i.id)} onChange={() => toggle(i.id)} />
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{l(i.name)}</span><VegMark veg={i.veg} />
                </label>
              ))}
            </div>
          </fieldset>
          <div className="md:col-span-3">
            <button type="submit" className="btn btn-primary w-full sm:w-auto"><WhatsAppIcon size={18} />{t.cta.quote}</button>
            {!site.whatsappNumber && <p className="mt-2 text-xs text-bronze">{t.form.noNumber}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
