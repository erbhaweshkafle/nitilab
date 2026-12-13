import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Fade out the first-visit preloader once the app and fonts are ready (min 700 ms so the mark can finish drawing)
const t0 = performance.now()
const pre = document.getElementById('preloader')
if (pre && !document.documentElement.classList.contains('seen')) {
  const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve()
  fonts.then(() => setTimeout(() => {
    pre.classList.add('done')
    try { sessionStorage.setItem('nl_seen', '1') } catch {}
    setTimeout(() => pre.remove(), 600)
  }, Math.max(0, 700 - (performance.now() - t0))))
} else pre?.remove()
