import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Eye, Target } from 'lucide-react'
import Img from './Img'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import { whyUs } from '../data/whyUs'
import { useLanguage } from '../hooks/useLanguage'

const ease = [0.2, 0.6, 0.2, 1]
// The parent watches the viewport: a fully clipped element never counts as visible.
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.25 } }
const wipe = (delay) => ({ hidden: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 1.1, delay, ease } } })
const settle = { hidden: { scale: 1.3 }, show: { scale: 1, transition: { duration: 1.6, ease } } }
const frame = { hidden: { opacity: 0, x: -24, y: -24 }, show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.9, delay: 0.5, ease } } }
const highlights = [0, 1, 4, 6].map((i) => whyUs[i])
const tabs = [
  { h: 'missionTitle', p: 'mission', Icon: Target },
  { h: 'visionTitle', p: 'vision', Icon: Eye },
]

export default function AboutSection({ full = false }) {
  const { t, l } = useLanguage()
  const [tab, setTab] = useState(0)
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // The small photo drifts against the scroll, giving the collage depth.
  const drift = useTransform(scrollYProgress, [0, 1], [60, -60])
  const slide = useTransform(scrollYProgress, [0, 1], ['8%', '-28%'])

  return (
    <section ref={ref} className="band relative isolate overflow-hidden bg-night text-white">
      {/* Giant brand word that glides sideways as the page scrolls. */}
      <motion.div aria-hidden="true" lang="ta" style={reduced ? undefined : { x: slide }}
        className="font-display pointer-events-none absolute left-0 top-0 -z-10 whitespace-nowrap text-[clamp(7rem,22vw,19rem)] leading-tight text-white/[.04]">
        சுவை விருந்து
      </motion.div>
      <motion.div aria-hidden="true" className="absolute -right-40 bottom-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-forest/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="shell grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <motion.div {...inView} className="relative pb-16 pr-[18%]">
          <motion.div variants={frame} aria-hidden="true" className="absolute bottom-10 left-0 right-[18%] top-0 -translate-x-3 -translate-y-3 border border-gold" />
          <motion.div variants={wipe(0)} className="relative aspect-[4/5] overflow-hidden bg-sage">
            <motion.div variants={settle} className="h-full">
              <Img name="leaf-serving" alt={t.about.alt} sizes="(min-width: 1024px) 40vw, 80vw" />
            </motion.div>
          </motion.div>
          <motion.div className="absolute bottom-0 right-0 w-1/2" style={reduced ? undefined : { y: drift }}>
            <motion.div variants={wipe(0.35)} className="aspect-square overflow-hidden border-8 border-white bg-sage shadow-xl">
              <motion.div variants={settle} className="h-full">
                <Img name="serving" alt="" sizes="(min-width: 1024px) 25vw, 50vw" />
              </motion.div>
            </motion.div>
          </motion.div>
          {/* Rotating seal */}
          <motion.div aria-hidden="true" className="absolute right-[2%] top-6 h-32 w-32"
            variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 200, damping: 15, delay: 0.9 } } }}>
            <div className="absolute inset-0 rounded-full bg-gold shadow-xl" />
            <motion.svg viewBox="0 0 100 100" className="absolute inset-0 text-night" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
              <path id="seal" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" fill="none" />
              <text fontSize="9.5" fontWeight="700" fill="currentColor">
                <textPath href="#seal" textLength="228">SUVAI CATERING • SALEM • </textPath>
              </text>
            </motion.svg>
            <span lang="ta" className="font-display absolute inset-0 grid place-items-center text-xl text-night">சுவை</span>
          </motion.div>
        </motion.div>

        <div>
          <SectionTitle title={t.about.title} lead={t.about.lead} light />
          <Reveal delay={0.15} className="-mt-6"><p className="text-white/75">{t.about.body}</p></Reveal>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title }, i) => (
              <Reveal as="li" key={title.en} delay={0.2 + i * 0.1}>
                <motion.div whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.12)' }}
                  className="flex h-full items-center gap-3 border border-white/15 bg-white/5 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-night">
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-snug">{l(title)}</span>
                </motion.div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3} className="mt-6 bg-white text-ink">
            <div className="grid grid-cols-2 border-b border-deep/10">
              {tabs.map(({ h, Icon }, i) => (
                <button key={h} type="button" onClick={() => setTab(i)} aria-pressed={tab === i}
                  className={`relative flex items-center justify-center gap-2 px-3 py-4 font-semibold ${tab === i ? 'text-deep' : 'text-ink/55'}`}>
                  <Icon size={18} aria-hidden="true" />
                  {t.about[h]}
                  {tab === i && <motion.span layoutId="about-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" />}
                </button>
              ))}
            </div>
            {/* Both texts share a cell, so switching tabs never shifts the page. */}
            <div className="grid p-6">
              {tabs.map(({ p }, i) => (
                <motion.p key={p} inert={tab !== i} className="col-start-1 row-start-1 text-ink/75" initial={false}
                  animate={{ opacity: tab === i ? 1 : 0, y: tab === i ? 0 : 12 }}>
                  {t.about[p]}
                </motion.p>
              ))}
            </div>
          </Reveal>

          {!full && <Reveal delay={0.4}><Link to="/about" className="btn btn-light mt-8">{t.cta.readMore}</Link></Reveal>}
        </div>
      </div>
    </section>
  )
}
