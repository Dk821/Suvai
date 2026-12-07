import Img from './Img'
import Midrib from './Midrib'

export default function PageHeader({ title, lead, image }) {
  return (
    <header className="relative isolate flex min-h-[22rem] items-end overflow-hidden bg-night pb-12 pt-36 text-white sm:min-h-[27rem]">
      <div className="absolute inset-0 -z-10 opacity-40"><Img name={image} alt="" eager /></div>
      <div className="shell">
        <h1 className="h-display max-w-3xl">{title}</h1>
        <Midrib className="mt-4" />
        {lead && <p className="mt-4 max-w-xl text-lg text-white/90">{lead}</p>}
      </div>
    </header>
  )
}
