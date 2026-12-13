import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Adds .is-in to [data-reveal] elements as they scroll into view, including ones rendered later
 * (tabs, lazy pages). Tracking lives inside the effect, so React StrictMode's mount → unmount → mount
 * in development starts cleanly and nothing is left hidden.
 */
export function useRevealAll() {
  useEffect(() => {
    const reduce = prefersReducedMotion() || !('IntersectionObserver' in window)
    const seen = new WeakSet()
    const io = reduce ? null : new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    const AUTO = 'main .grid > *, main .fact-cards > *, main .timeline > *, main .highlights > *, main .upcoming > *, main .kpis > *, main .tracks > *, main .commitments > li, main .steps > li, main .pillar-grid > *, main .photo, main .tool-layout > *'
    const scan = () => {
      document.querySelectorAll(AUTO).forEach((el) => { if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', el.classList.contains('photo') ? 'zoom' : '') })
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      // Siblings that reveal together get a gentle stagger, unless a delay is already set
      if (!el.style.getPropertyValue('--d') && el.parentElement) {
        const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'))
        const k = sibs.indexOf(el)
        if (sibs.length > 1 && k > 0) el.style.setProperty('--d', `${Math.min(k, 6) * 70}ms`)
      }
      if (reduce) el.classList.add('is-in')
      else io.observe(el)
      })
    }
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    // Safety net: anything already on screen after first paint is revealed even if an observer misses it
    const t = setTimeout(() => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in')
    }), 1200)
    return () => { mo.disconnect(); io && io.disconnect(); clearTimeout(t) }
  }, [])
}

export function useInView(options = { threshold: 0.3 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}

export function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
    done: diff === 0
  }
}

export const fmt = (n) => (n == null || n === '' ? '–' : Number(n).toLocaleString('en-US'))
export const fmtIntl = (n) => (n == null || n === '' ? '–' : Number(n).toLocaleString('en-US'))

/** Whole days from now until an ISO date (Nepal time), never negative. */
export const daysUntil = (iso) => Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 864e5))
