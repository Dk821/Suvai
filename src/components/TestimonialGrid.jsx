import { useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import Testimonial from './Testimonial'
import Reveal from './Reveal'
import { useContent } from '../hooks/useContent'
import { useLanguage } from '../hooks/useLanguage'

const SECONDS_PER_CARD = 8
const card = 'w-[18rem] shrink-0 pr-5 sm:w-[23rem]'

function Marquee({ items, reverse = false, paused }) {
  const [hovered, setHovered] = useState(false)
  const progress = useMotionValue(0) // percent of the track already scrolled
  const x = useTransform(progress, (p) => `${reverse ? p - 50 : -p}%`)
  // Repeat short lists so one half of the track is wider than the screen.
  const half = Array.from({ length: Math.ceil(9 / items.length) }, () => items).flat()
  const last = useRef(0)
  useAnimationFrame((time) => {
    const delta = Math.min(time - last.current, 50) // no jump after a hidden tab
    last.current = time
    if (!paused && !hovered) progress.set((progress.get() + (delta * 50) / (half.length * SECONDS_PER_CARD * 1000)) % 50)
  })

  return (
    <div className="overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)} onPointerLeave={() => setHovered(false)}>
      <motion.ul className="flex w-max" style={{ x }}>
        {[...half, ...half].map((item, i) => (
          // Copies are hidden from screen readers.
          <li key={i} aria-hidden={reverse || i >= items.length} className={card}><Testimonial item={item} /></li>
        ))}
      </motion.ul>
    </div>
  )
}

export default function TestimonialGrid() {
  const { t } = useLanguage()
  const items = useContent('testimonials')
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)

  return (
    <>
      {items.some((i) => i.sample) && <p className="mb-6 border-l-2 border-gold bg-sage px-4 py-3 text-sm">{t.testimonials.note}</p>}
      {reduced ? (
        // No auto-scrolling: show each review once, scrolled by hand.
        <ul className="flex overflow-x-auto pb-3">
          {items.map((item) => <li key={item.id} className={card}><Testimonial item={item} /></li>)}
        </ul>
      ) : (
        <Reveal>
          <Marquee items={items} paused={paused} />
          <Marquee items={[...items].reverse()} paused={paused} reverse />
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t.cta.play : t.cta.pause}
            className="ml-auto mt-2 grid h-10 w-10 place-items-center text-deep">
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </Reveal>
      )}
    </>
  )
}
