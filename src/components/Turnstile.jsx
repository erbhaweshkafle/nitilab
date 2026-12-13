import { useEffect, useRef } from 'react'
import { TURNSTILE_SITE_KEY } from '../lib/submit'

/** Cloudflare Turnstile bot check. Renders nothing unless VITE_TURNSTILE_SITE_KEY is set. */
let loader
const load = () => loader || (loader = new Promise((resolve, reject) => {
  const s = document.createElement('script')
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  s.async = true
  s.onload = () => resolve(window.turnstile)
  s.onerror = reject
  document.head.appendChild(s)
}))

export default function Turnstile({ onToken, resetKey }) {
  const box = useRef(null)
  const id = useRef(null)
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return
    let gone = false
    load().then((ts) => {
      if (gone || !box.current) return
      id.current = ts.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (t) => onToken(t),
        'expired-callback': () => onToken(''),
        'error-callback': () => onToken('')
      })
    }).catch(() => onToken(''))
    return () => { gone = true; if (id.current && window.turnstile) window.turnstile.remove(id.current) }
  }, [])
  useEffect(() => { if (resetKey && id.current && window.turnstile) { window.turnstile.reset(id.current); onToken('') } }, [resetKey])
  if (!TURNSTILE_SITE_KEY) return null
  return <div ref={box} className="turnstile" />
}
