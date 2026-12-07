import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.webp'
import { useLanguage } from '../hooks/useLanguage'

export default function Brand({ light = false, compact = false }) {
  const { t } = useLanguage()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
      <img src={logo} alt="" width="480" height="214" className={`w-auto shrink-0 transition-all duration-300 ${compact ? 'h-9 sm:h-10' : 'h-9 sm:h-14'}`} />
      <span className={`min-w-0 leading-tight ${light ? 'text-white' : 'text-deep'}`}>
        <span className="font-display block text-base sm:text-xl">{t.brandShort}</span>
        <span className={`block text-[.62rem] font-semibold sm:text-xs ${light ? 'text-white/85' : 'text-bronze'}`}>{t.brandSub}</span>
      </span>
    </Link>
  )
}
