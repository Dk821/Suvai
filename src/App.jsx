import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import { useLanguage } from './hooks/useLanguage'

const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const FoodMenu = lazy(() => import('./pages/FoodMenu'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const TeamPage = lazy(() => import('./pages/TeamPage'))
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'))
const Contact = lazy(() => import('./pages/Contact'))
const Credits = lazy(() => import('./pages/Credits'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Rendered inside each page, so it runs only once the lazy page is on screen.
// Menu filter changes use `replace`, which must not move the page.
function ScrollToTarget() {
  const { hash, key } = useLocation()
  const type = useNavigationType()
  useEffect(() => {
    if (type === 'REPLACE') return
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, key, type])
  return null
}

export default function App() {
  const location = useLocation()
  const { t } = useLanguage()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(id)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <a href="#main" className="btn btn-primary fixed left-3 top-3 z-[90] -translate-y-24 focus:translate-y-0">{t.skip}</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>
          <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/menu" element={<FoodMenu />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ScrollToTarget />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton floating />
    </MotionConfig>
  )
}
