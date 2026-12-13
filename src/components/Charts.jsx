import { useMemo, useState } from 'react'
import { party } from '../lib/parties'
import { fmt, useInView } from '../lib/hooks'

/** Parliament hemicycle: one dot per seat, parties in wedges from left to right. */
export function Hemicycle({ data, total, label, valueKey = 'total' }) {
  const [focus, setFocus] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.25 })
  const seats = useMemo(() => {
    const N = total
    const rows = Math.max(2, Math.round(Math.sqrt(N) * 0.55))
    const r0 = 0.44
    const radii = Array.from({ length: rows }, (_, i) => r0 + (i * (1 - r0)) / (rows - 1))
    const sumR = radii.reduce((a, b) => a + b, 0)
    let counts = radii.map((r) => Math.round((N * r) / sumR))
    let diff = N - counts.reduce((a, b) => a + b, 0)
    for (let i = rows - 1; diff !== 0; i = (i - 1 + rows) % rows) { counts[i] += Math.sign(diff); diff -= Math.sign(diff) }
    const pts = []
    radii.forEach((r, i) => {
      const n = counts[i]
      for (let j = 0; j < n; j++) {
        const a = Math.PI - (n === 1 ? Math.PI / 2 : (j * Math.PI) / (n - 1))
        pts.push({ x: r * Math.cos(a), y: r * Math.sin(a), a })
      }
    })
    pts.sort((p, q) => q.a - p.a || p.x - q.x)
    const outerGap = Math.PI / Math.max(1, counts[rows - 1] - 1)
    const dot = Math.min(outerGap, (1 - r0) / (rows - 1)) * 0.42
    const order = data.filter((d) => (d[valueKey] || 0) > 0)
    let k = 0
    order.forEach((d) => { for (let s = 0; s < d[valueKey]; s++) if (pts[k]) pts[k++].p = d.p })
    return { pts, dot }
  }, [data, total, valueKey])

  const W = 200, H = 108, cx = 100, cy = 102, R = 94
  const majority = Math.floor(total / 2) + 1
  const shown = data.filter((d) => (d[valueKey] || 0) > 0)
  return (
    <div>
      <div className="hemi-wrap">
        <svg ref={ref} className={`hemi ${inView ? 'in' : ''}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}: ${shown.map((d) => `${party(d.p).short} ${d[valueKey]}`).join(', ')}`}>
          {seats.pts.map((p, i) => (
            <circle key={i} cx={cx + p.x * R} cy={cy - p.y * R} r={seats.dot * R}
              fill={party(p.p).color} fillOpacity={focus && focus !== p.p ? 0.15 : 1} style={{ '--dd': `${Math.min(i * (900 / seats.pts.length), 900)}ms` }}>
              <title>{party(p.p).name}</title>
            </circle>
          ))}
        </svg>
        <div className="hemi-center"><b>{fmt(total)}</b></div>
      </div>
      <p className="majority">{fmt(total)} {valueKey === 'chiefs' ? 'mayors and chairpersons' : 'seats'}{valueKey !== 'chiefs' && ` · majority ${majority}`}</p>
      <div className="legend" onMouseLeave={() => setFocus(null)}>
        {shown.map((d) => (
          <button key={d.p + d.name} type="button" className={focus === d.p ? 'on' : ''}
            onMouseEnter={() => setFocus(d.p)} onFocus={() => setFocus(d.p)} onBlur={() => setFocus(null)}
            onClick={() => setFocus(focus === d.p ? null : d.p)}>
            <i style={{ background: party(d.p).color }} />{party(d.p).short} <b>{d[valueKey]}</b>
          </button>
        ))}
      </div>
    </div>
  )
}

/** Horizontal share bar, e.g. share of mayors and chairs */
export function StackBar({ data, valueKey, label }) {
  const total = data.reduce((a, d) => a + (d[valueKey] || 0), 0)
  return (
    <div>
      <div className="stack" role="img" aria-label={label}>
        {data.filter((d) => d[valueKey] > 0).map((d) => (
          <span key={d.p + d.name} style={{ flex: d[valueKey], background: party(d.p).color }} title={`${d.name}: ${d[valueKey]} (${((d[valueKey] / total) * 100).toFixed(1)}%)`} />
        ))}
      </div>
    </div>
  )
}

export function Bar({ value, max, color }) {
  return <div className="hbar"><span style={{ width: `${Math.max(1, (value / max) * 100)}%`, background: color }} /></div>
}
