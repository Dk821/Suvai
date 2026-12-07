import { useLanguage } from '../hooks/useLanguage'

export default function LanguageToggle({ light = false }) {
  const { lang, setLang, t } = useLanguage()
  const state = (on) => (on ? (light ? 'bg-white text-deep' : 'bg-deep text-white') : light ? 'text-white' : 'text-deep')
  return (
    <div role="group" aria-label={t.language} className={`flex shrink-0 rounded-[2px] border text-sm ${light ? 'border-white/50' : 'border-deep/30'}`}>
      {[['en', 'EN'], ['ta', 'தமிழ்']].map(([code, label]) => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}
          className={`min-h-10 px-2.5 font-semibold transition-colors sm:px-3 ${state(lang === code)}`}>
          {label}
        </button>
      ))}
    </div>
  )
}
