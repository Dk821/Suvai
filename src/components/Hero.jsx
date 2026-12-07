import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import Img from './Img'
import Midrib from './Midrib'
import WhatsAppButton from './WhatsAppButton'
import { useLanguage } from '../hooks/useLanguage'

const ease = [0.2, 0.6, 0.2, 1]
const slides = ['hero', 'leaf-feast', 'buffet', 'stage-floral']
const SLIDE_MS = 6000

// The entrance starts as the page loader fades out.
const stagger = { hidden: {}, show: { transition: { delayChildren: 0.8, staggerChildren: 0.14 } } }
const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }
const words = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const word = { hidden: { opacity: 0, y: '0.6em', filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } } }
// The leaf midrib is drawn from stem to tip.
const draw = { hidden: { clipPath: 'inset(0 100% 0 0)' }, show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 1.1, ease } } }
const buttons = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }

export default function Hero() {
  const { t, lang } = useLanguage()
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const playing = !paused && !reduced
  // A photo is mounted one turn early, so it has loaded before it fades in.
  const [loaded, setLoaded] = useState(() => new Set([0, 1]))
  const show = (i) => {
    setIndex(i)
    setLoaded((prev) => new Set([...prev, i, (i + 1) % slides.length]))
  }
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => show((index + 1) % slides.length), SLIDE_MS)
    return () => clearTimeout(id)
  }, [index, playing])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Scroll parallax: the photo lags behind while the text lifts and fades.
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section ref={ref} className="relative isolate flex min-h-svh items-end overflow-hidden bg-night text-white">
      <motion.div className="absolute inset-0 -z-20" style={reduced ? undefined : { y: imageY }}>
        {slides.map((name, i) => loaded.has(i) && (
          // Crossfade between photos, each zooming slowly while it is on screen.
          <motion.div key={name} className="absolute inset-0" aria-hidden={i !== index}
            initial={{ opacity: i === 0 ? 1 : 0, scale: 1.14 }}
            animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.14 }}
            transition={{ opacity: { duration: 1.4, ease: 'easeInOut' }, scale: { duration: i === index ? SLIDE_MS / 1000 + 1.4 : 1.4, ease: i === index ? 'easeOut' : 'easeIn' } }}>
            <Img name={name} eager={i === 0} alt={i === 0 ? t.about.alt : ''} />
          </motion.div>
        ))}
      </motion.div>
      {/* Darkest behind the text, clear over the food. Phones need an even tint. */}
      <div className="absolute inset-0 -z-10 bg-black/55 md:bg-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/45 md:to-black/5" />
      <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/60 to-transparent" />

      <motion.div className="shell pb-20 pt-44 sm:pb-24" style={reduced ? undefined : { y: textY, opacity: textOpacity }}>
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p variants={rise} className={`mb-4 text-sm font-semibold uppercase text-[#e6cd92] ${lang === 'en' ? 'tracking-[.2em]' : ''}`}>
            {t.brand}
          </motion.p>
          {/* Split by word, never by letter, so Tamil script stays intact. */}
          <motion.h1 key={lang} variants={words} className="h-display max-w-3xl">
            {t.hero.title.split(' ').map((w, i) => (
              <span key={i}>
                <motion.span variants={word} className="inline-block">{w}</motion.span>{' '}
              </span>
            ))}
          </motion.h1>
          <motion.div variants={draw} className="mt-6 w-fit">
            <Midrib />
          </motion.div>
          <motion.p variants={rise} className="mt-5 max-w-xl text-lg text-white/90">{t.hero.text}</motion.p>
          <motion.div variants={buttons} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.div variants={rise}>
              <motion.div className="grid" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <Link to="/menu" className="btn btn-light">{t.cta.menu}</Link>
              </motion.div>
            </motion.div>
            <motion.div variants={rise}>
              <motion.div className="grid" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <WhatsAppButton className="btn btn-ghost" />
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.p variants={rise} className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/25 pt-5 text-sm text-white/85">
            <span>{t.hero.area}</span>
            <span lang={lang === 'ta' ? 'en' : 'ta'} className="font-display">{lang === 'ta' ? 'Taste the tradition' : 'அறுசுவை விருந்து, அன்பான உபசரிப்பு'}</span>
          </motion.p>
          <motion.div variants={rise} className="mt-5 flex items-center gap-1">
            {slides.map((name, i) => (
              <button key={name} type="button" onClick={() => show(i)} aria-label={`${t.gallery.view} ${i + 1}`} aria-current={i === index}
                className="grid h-8 w-12 place-items-center">
                <span className="block h-0.5 w-full overflow-hidden bg-white/35">
                  {i === index && (
                    <motion.span key={String(playing)} className="block h-full origin-left bg-gold"
                      initial={{ scaleX: playing ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }} />
                  )}
                </span>
              </button>
            ))}
            {!reduced && (
              <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t.cta.play : t.cta.pause}
                className="ml-2 grid h-8 w-8 place-items-center text-white/85 hover:text-white">
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
