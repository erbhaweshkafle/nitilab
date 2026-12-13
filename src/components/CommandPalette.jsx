import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import routes from '../routes.json'

const SECTIONS = [
  { label: 'Civic Education & Public Engagement', to: '/services/#civic-education', g: 'Services' },
  { label: 'Election Campaign Strategy & Execution', to: '/services/#campaigns', g: 'Services' },
  { label: 'Candidate-Preparation Cohorts', to: '/services/#cohorts', g: 'Services' },
  { label: 'Post-Election Support', to: '/services/#post-election', g: 'Services' },
  { label: 'Policy research', to: '/services/#research', g: 'Services' },
  { label: 'What we will not do', to: '/services/#limits', g: 'Services' },
  { label: 'Ten commitments (code of conduct)', to: '/ethics/#code', g: 'Ethics' },
  { label: 'Nonpartisan policy', to: '/ethics/#nonpartisan', g: 'Ethics' },
  { label: 'Raise a concern', to: '/ethics/#concerns', g: 'Ethics' },
  { label: 'Leadership: Amrita Ban, CEO', to: '/about/#leadership', g: 'About' },
  { label: 'Roadmap', to: '/about/#roadmap', g: 'About' },
  { label: 'Federal election 2026 results', to: '/elections/?tab=fed', g: 'Elections' },
  { label: 'Provincial election 2022 results', to: '/elections/?tab=prov', g: 'Elections' },
  { label: 'Local election 2022 results', to: '/elections/?tab=local', g: 'Elections' },
  { label: 'Upcoming elections', to: '/elections/#upcoming', g: 'Elections' },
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
                  <span>{r.label}</span>{r.sub && <small>{r.sub.length > 60 ? r.sub.slice(0, 58) + '…' : r.sub}</small>}
                </button>
              </li>
            )
          })}
        </ul>
        <footer><span><span className="kbd">↑↓</span> move</span><span><span className="kbd">Enter</span> open</span><span><span className="kbd">Esc</span> close</span><span style={{ marginLeft: 'auto' }}>Tip: press <span className="kbd">Ctrl K</span> or <span className="kbd">/</span> anywhere</span></footer>
      </div>
    </div>
  )
}
