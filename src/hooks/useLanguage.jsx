import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../data/translations'

const Ctx = createContext(null)
const stored = () => { try { return localStorage.getItem('suvai-lang') } catch { return null } }

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => (stored() === 'ta' ? 'ta' : 'en'))
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('suvai-lang', lang) } catch { /* storage blocked */ }
  }, [lang])
  const value = useMemo(() => ({ lang, setLang, t: translations[lang], l: (o) => o?.[lang] || o?.en || '' }), [lang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLanguage = () => useContext(Ctx)
