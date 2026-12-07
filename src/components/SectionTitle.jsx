import Reveal from './Reveal'
import Midrib from './Midrib'

export default function SectionTitle({ title, lead, as: Tag = 'h2', center = false, light = false }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Tag className={`h-section ${light ? 'text-white' : 'text-deep'}`}>{title}</Tag>
      <Midrib className={`mt-4 ${center ? 'mx-auto' : ''}`} />
      {lead && <p className={`mt-4 text-lg ${light ? 'text-white/80' : 'text-ink/75'}`}>{lead}</p>}
    </Reveal>
  )
}
