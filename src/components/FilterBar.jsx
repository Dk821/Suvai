export default function FilterBar({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0">
      {options.map(([id, text]) => (
        <button key={id} type="button" className="chip" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  )
}
