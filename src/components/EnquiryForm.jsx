import { useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { useLanguage } from '../hooks/useLanguage'
import { site } from '../data/site'
import { formatMessage, whatsappUrl } from '../utils/whatsapp'
import { maxEventDate, toDateInput, validateEnquiry } from '../utils/validate'

const empty = { name: '', mobile: '', eventType: '', date: '', location: '', guests: '', food: '', budget: '', notes: '' }

export default function EnquiryForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState(empty)
  const [submitted, setSubmitted] = useState(false)
  const [sent, setSent] = useState(false)
  const errors = submitted ? validateEnquiry(values) : {}

  const onChange = (e) => {
    setSent(false)
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validateEnquiry(values)
    const first = Object.keys(empty).find((k) => found[k])
    if (first) {
      const el = e.currentTarget.elements[first]
      ;(el.focus ? el : el[0]).focus()
      return
    }
    const f = t.form
    const message = formatMessage(`${f.msgTitle} – ${t.brand}`, [
      [f.name, values.name.trim()], [f.mobile, values.mobile.trim()], [f.eventType, t.events[values.eventType]],
      [f.date, values.date.split('-').reverse().join('-')], [f.location, values.location.trim()], [f.guests, values.guests],
      [f.food, f[values.food]], [f.budget, t.budgets[values.budget]], [f.notes, values.notes.trim()],
    ])
    setSent(true)
    window.location.assign(whatsappUrl(message))
  }

  const bind = (name) => ({
    name, id: `f-${name}`, value: values[name], onChange, className: 'field',
    'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `e-${name}` : undefined,
  })
  const error = (name) => errors[name] && <p id={`e-${name}`} className="mt-1 text-sm font-medium text-[#a3261b]">{t.errors[errors[name]]}</p>
  const field = (name, control, wide) => (
    <div className={`min-w-0 ${wide ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={`f-${name}`} className="mb-1 block text-sm font-semibold text-deep">{t.form[name]}{name !== 'notes' ? ' *' : ` (${t.builder.optional})`}</label>
      {control}
      {error(name)}
    </div>
  )
  const options = (dict) => [<option key="" value="">{t.form.choose}</option>, ...Object.entries(dict).map(([k, v]) => <option key={k} value={k}>{v}</option>)]

  return (
    <form noValidate onSubmit={onSubmit} className="grid min-w-0 gap-4 bg-white p-5 text-ink sm:grid-cols-2 sm:p-8">
      {field('name', <input {...bind('name')} autoComplete="name" maxLength={80} />)}
      {field('mobile', <input {...bind('mobile')} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder={t.form.mobileHint} />)}
      {field('eventType', <select {...bind('eventType')}>{options(t.events)}</select>)}
      {field('date', <input {...bind('date')} type="date" min={toDateInput(new Date())} max={maxEventDate()} />)}
      {field('location', <input {...bind('location')} maxLength={120} placeholder={t.form.locationHint} />)}
      {field('guests', <input {...bind('guests')} inputMode="numeric" maxLength={5} />)}
      <fieldset className="min-w-0" aria-describedby={errors.food ? 'e-food' : undefined}>
        <legend className="mb-1 text-sm font-semibold text-deep">{t.form.food} *</legend>
        <div className="flex gap-2">
          {['veg', 'nonveg', 'both'].map((k) => (
            <label key={k} className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-[2px] border px-1 text-center text-sm has-focus-visible:outline-2 has-focus-visible:outline-gold ${values.food === k ? 'border-deep bg-deep text-white' : errors.food ? 'border-[#a3261b]' : 'border-deep/25'}`}>
              <input type="radio" name="food" value={k} checked={values.food === k} onChange={onChange} className="sr-only" />{t.form[k]}
            </label>
          ))}
        </div>
        {error('food')}
      </fieldset>
      {field('budget', <select {...bind('budget')}>{options(t.budgets)}</select>)}
      {field('notes', <textarea {...bind('notes')} rows={3} maxLength={600} />, true)}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full"><WhatsAppIcon size={18} />{t.cta.send}</button>
        <p role="status" className="mt-2 text-center text-sm font-medium">
          {Object.keys(errors).length > 0 ? <span className="text-[#a3261b]">{t.form.fix}</span> : sent ? t.form.sent : ''}
        </p>
        {!site.whatsappNumber && <p className="mt-1 text-center text-xs text-bronze">{t.form.noNumber}</p>}
      </div>
    </form>
  )
}
