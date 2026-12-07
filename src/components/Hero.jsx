import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Img from './Img'
import Midrib from './Midrib'
import WhatsAppButton from './WhatsAppButton'
import { useLanguage } from '../hooks/useLanguage'

const rise = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.2, 0.6, 0.2, 1] } })

export default function Hero() {
  const { t, lang } = useLanguage()
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-night text-white">
      <motion.div className="absolute inset-0 -z-20" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: 'easeOut' }}>
        <Img name="hero" eager alt={t.about.alt} />
      </motion.div>
      {/* Darkest behind the text, clear over the food. Phones need an even tint. */}
      <div className="absolute inset-0 -z-10 bg-black/55 md:bg-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/45 md:to-black/5" />
      <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/60 to-transparent" />

      <div className="shell pb-20 pt-44 sm:pb-24">
        <motion.p {...rise(0.7)} className={`mb-4 text-sm font-semibold uppercase text-[#e6cd92] ${lang === 'en' ? 'tracking-[.2em]' : ''}`}>
          {t.brand}
        </motion.p>
        <motion.h1 {...rise(0.85)} className="h-display max-w-3xl">{t.hero.title}</motion.h1>
        <motion.div {...rise(1)}>
          <Midrib className="mt-6" />
          <p className="mt-5 max-w-xl text-lg text-white/90">{t.hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/menu" className="btn btn-light">{t.cta.menu}</Link>
            <WhatsAppButton className="btn btn-ghost" />
          </div>
        </motion.div>
        <motion.p {...rise(1.15)} className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/25 pt-5 text-sm text-white/85">
          <span>{t.hero.area}</span>
          <span lang={lang === 'ta' ? 'en' : 'ta'} className="font-display">{lang === 'ta' ? 'Taste the tradition' : 'அறுசுவை விருந்து, அன்பான உபசரிப்பு'}</span>
        </motion.p>
      </div>
    </section>
  )
}
