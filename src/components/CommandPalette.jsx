import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES as routes } from '../lib/routes'

const SECTIONS = [
  { label: 'Get a campaign proposal', to: '/contact/?topic=proposal', g: 'Start' },
  { label: 'Request a data brief', to: '/contact/?topic=databrief', g: 'Start' },
  { label: 'Book speech or media training', to: '/contact/?topic=training', g: 'Start' },
  { label: 'Packages: Launch, Campaign, War Room', to: '/services/#packages', g: 'Services' },
  { label: 'What we will not do', to: '/services/#limits', g: 'Services' },
  { label: 'Close-race finder', to: '/data/#margins', g: 'Data' },
  { label: 'Free area data preview', to: '/data/#preview', g: 'Data' },
  { label: 'Election calendar', to: '/campaigns/#cal-title', g: 'Elections' },
  { label: 'Ten rules for clean campaigns', to: '/ethics/#code', g: 'Ethics' },
  { label: 'Raise a concern', to: '/ethics/#concerns', g: 'Ethics' },
  { label: 'Leadership: Amrita Ban, CEO', to: '/about/#leadership', g: 'About' },
  { label: 'Federal election 2026 results', to: '/elections/?tab=fed', g: 'Results' },
  { label: 'Provincial election 2022 results', to: '/elections/?tab=prov', g: 'Results' },
  { label: 'Local election 2022 results', to: '/elections/?tab=local', g: 'Results' },
  { label: 'Newsletter sign-up', to: '/insights/#newsletter', g: 'Insights' }
]

export default function CommandPalette({ onClose }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [places, setPlaces] = useState([])
  const input = useRef(null)
  const nav = useNavigate()

  useEffect(() => {
    input.current?.focus()
    import('../data/elections.json').then((m) => {
      const d = m.default
      const loc = d.local2022.rows.map((r) => ({ label: `${r.l} ${r.k}`, sub: `${r.d} · ${r.r}`, to: `/elections/?tab=local&q=${encodeURIComponent(r.l)}`, g: 'Local levels' }))
      const fed = d.fed2026.rows.map((r) => ({ label: `${r.c} (HoR 2026)`, sub: r.w, to: `/elections/?tab=fed&q=${encodeURIComponent(r.c)}`, g: 'Constituencies' }))
      setPlaces([...loc, ...fed])
    })
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  const pages = routes.map((r) => ({ label: r.title.split(' | ')[0], sub: r.description, to: r.path, g: 'Pages' }))
  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return [...pages, ...SECTIONS]
    const words = s.split(/\s+/)
    const hit = (x) => words.every((w) => (x.label + ' ' + (x.sub || '')).toLowerCase().includes(w))
    return [...pages.filter(hit), ...SECTIONS.filter(hit), ...places.filter(hit).slice(0, 30)]
  }, [q, places])

  useEffect(() => setSel(0), [q])
  const go = (r) => { onClose(); nav(r.to) }
  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((v) => Math.min(results.length - 1, v + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((v) => Math.max(0, v - 1)) }
    else if (e.key === 'Enter' && results[sel]) go(results[sel])
  }
  useEffect(() => { document.querySelector('.cmdk li button.on')?.scrollIntoView({ block: 'nearest' }) }, [sel])

  let last = ''
  return (
    <div className="cmdk-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Search NiTi_LAB">
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
          placeholder="Search pages, services, 753 local levels, 165 constituencies…" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="cmdk-list" />
        <ul id="cmdk-list" role="listbox">
          {results.length === 0 && <li className="empty">No matches for “{q}”.</li>}
          {results.map((r, i) => {
            const head = r.g !== last ? (last = r.g) : null
            return (
              <li key={r.g + r.to + i} role="presentation">
                {head && <div className="grp">{head}</div>}
                <button type="button" role="option" aria-selected={i === sel} className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => go(r)}>
                  <span className="cmdk-label">{r.label}</span>{r.sub && <small>{r.sub}</small>}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
