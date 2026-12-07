// The veg / non-veg mark familiar from Indian food packaging.
export default function VegMark({ veg }) {
  const color = veg ? '#1d7a36' : '#8c3b22'
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <rect x="1" y="1" width="14" height="14" fill="none" stroke={color} strokeWidth="1.6" />
      {veg ? <circle cx="8" cy="8" r="3.6" fill={color} /> : <path d="M8 4l4 7H4z" fill={color} />}
    </svg>
  )
}
