export const toDateInput = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function maxEventDate() {
  const d = new Date()
  d.setFullYear(d.getFullYear() + 3)
  return toDateInput(d)
}

export const isMobile = (v) => /^(?:\+91|91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))
export const isGuestCount = (v) => /^\d+$/.test(v) && +v >= 1 && +v <= 10000

/** Returns { field: errorKey } for every invalid field. */
export function validateEnquiry(v) {
  const e = {}
  for (const f of ['name', 'mobile', 'eventType', 'date', 'location', 'guests', 'food', 'budget'])
    if (!v[f].trim()) e[f] = 'required'
  if (!e.name && v.name.trim().length < 2) e.name = 'name'
  if (!e.mobile && !isMobile(v.mobile)) e.mobile = 'mobile'
  if (!e.date && v.date < toDateInput(new Date())) e.date = 'past'
  if (!e.date && v.date > maxEventDate()) e.date = 'far'
  if (!e.guests && !isGuestCount(v.guests)) e.guests = 'guests'
  return e
}
