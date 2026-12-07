import { motion } from 'framer-motion'
import logo from '../assets/images/logo.webp'

export default function Loader() {
  return (
    <motion.div aria-hidden="true" className="fixed inset-0 z-[100] grid place-items-center bg-cream" exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <div className="text-center">
        <motion.img src={logo} alt="" width="480" height="214" className="h-auto w-48" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} />
        <motion.div className="mx-auto mt-4 h-px bg-gold" initial={{ width: 0 }} animate={{ width: 160 }} transition={{ duration: 0.8 }} />
      </div>
    </motion.div>
  )
}
