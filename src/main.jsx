import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/marcellus'
import '@fontsource-variable/figtree'
import '@fontsource-variable/noto-sans-tamil'
import '@fontsource-variable/noto-serif-tamil'
import './styles/index.css'
import App from './App'
import { LanguageProvider } from './hooks/useLanguage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
