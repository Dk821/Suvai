// The midrib and veins of a banana leaf, used as the brand's rule under headings.
export default function Midrib({ className = '' }) {
  return (
    <svg width="132" height="16" viewBox="0 0 132 16" fill="none" stroke="#c6a45c" aria-hidden="true" className={`block ${className}`}>
      <path d="M0 8H132" strokeWidth="1.4" />
      {Array.from({ length: 12 }, (_, i) => 22 + i * 8).map((x) => (
        <path key={x} d={`M${x} 8l7-7M${x} 8l7 7`} strokeWidth=".7" opacity=".7" />
      ))}
    </svg>
  )
}
