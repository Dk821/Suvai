import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }} transition={{ duration: 0.6, delay, ease: [0.2, 0.6, 0.2, 1] }}>
      {children}
    </Tag>
  )
}
