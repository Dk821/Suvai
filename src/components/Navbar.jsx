import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Brand from './Brand'
import LanguageToggle from './LanguageToggle'
import WhatsAppButton from './WhatsAppButton'
import { useLanguage } from '../hooks/useLanguage'
import { navItems } from '../data/navigation'

export default function Navbar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const overHero = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overHero ? 'bg-transparent' : 'bg-white shadow-[0_1px_0_#174d3526,0_8px_24px_-18px_#0e2f21]'}`}>
      <div className={`shell flex items-center justify-between gap-2 transition-all duration-300 ${scrolled ? 'py-2' : 'py-3'}`}>
        <Brand light={overHero} compact={scrolled} />
        <div className="flex items-center gap-1 sm:gap-3">
          <LanguageToggle light={overHero} />
          <WhatsAppButton className={`btn max-md:!hidden ${overHero ? 'btn-light' : 'btn-primary'}`} />
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav"
            aria-label={open ? t.closeMenu : t.openMenu} className={`grid h-11 w-10 shrink-0 place-items-center lg:hidden ${overHero ? 'text-white' : 'text-deep'}`}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <nav aria-label="Primary" className={`hidden border-t lg:block ${overHero ? 'border-white/20' : 'border-deep/10'}`}>
        <ul className="shell flex justify-between">
          {navItems.map(([key, to]) => (
            <li key={key}>
              <NavLink to={to} end className={({ isActive }) => `relative block whitespace-nowrap py-2.5 text-sm font-medium transition-colors ${overHero ? 'text-white hover:text-gold' : 'text-deep hover:text-forest'} ${isActive ? 'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-gold' : ''}`}>
                {t.nav[key]}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-deep/10 bg-white lg:hidden">
            <ul className="shell py-4">
              {navItems.map(([key, to]) => (
                <li key={key} className="border-b border-deep/10">
                  <NavLink to={to} end onClick={() => setOpen(false)} className={({ isActive }) => `font-display block py-3 text-xl ${isActive ? 'text-bronze' : 'text-deep'}`}>{t.nav[key]}</NavLink>
                </li>
              ))}
            </ul>
            <div className="shell grid gap-3 pb-24">
              <WhatsAppButton />
              <Link to="/contact#enquiry" onClick={() => setOpen(false)} className="btn btn-outline">{t.cta.enquire}</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
