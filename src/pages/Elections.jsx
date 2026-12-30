import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import data from '../data/elections.json'
import { PageHero, SectionHead, Tabs, Seg, PartyChip, SubNav, CTA } from '../components/UI'
import { Hemicycle, StackBar, Bar } from '../components/Charts'
import { Arrow, I } from '../components/Icons'
import { party } from '../lib/parties'
import { fmt, daysUntil } from '../lib/hooks'
import { DATES } from '../lib/site'
import { downloadCSV, copyText } from '../lib/toast'
import { ShareBar } from '../components/Interactive'

const PROVINCES = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim']
const PROV_SEATS = { Koshi: '93 seats (56 FPTP + 37 PR)', Madhesh: '107 seats (64 FPTP + 43 PR)', Bagmati: '110 seats (66 FPTP + 44 PR)', Gandaki: '60 seats (36 FPTP + 24 PR)', Lumbini: '87 seats (52 FPTP + 35 PR)', Karnali: '40 seats (24 FPTP + 16 PR)', Sudurpashchim: '53 seats (32 FPTP + 21 PR)' }
const FED_SEATS = { Koshi: 28, Madhesh: 32, Bagmati: 33, Gandaki: 18, Lumbini: 26, Karnali: 12, Sudurpashchim: 16 }

const ELECTIONS = {
  fed: {
    label: 'Federal 2026', title: 'House of Representatives, 5 March 2026',
    kpis: [['Election day', '5 Mar 2026'], ['Seats', '275', '165 FPTP + 110 PR'], ['Registered voters', '18,903,689'], ['Turnout', '59.7%', 'PR ballot'], ['Valid votes', '10,540,090', 'FPTP, 165 seats']],
    notes: ['Only the House of Representatives was elected on 5 March 2026. Provincial assemblies elected in 2022 continue until November 2027.', 'PR seats are allocated only to parties with at least 3% of the PR vote. Six parties crossed it.', 'PR seats are allocated nationally, not by province; province views show FPTP seats only.'],
    sources: [['Election Commission of Nepal, HoR 2082 (2026) results portal', 'https://result.election.gov.np/MapElectionResult2082.aspx'], ['Wikipedia, 2026 Nepalese general election (compiled from EC data)', 'https://en.wikipedia.org/wiki/2026_Nepalese_general_election'], ['The Kathmandu Post, PR vote counting completes', 'https://kathmandupost.com/national/2026/03/11/pr-vote-counting-completes-rsp-secures-highest-votes']]
  },
  prov: {
    label: 'Provincial 2022', title: 'Provincial assemblies, 20 November 2022',
    kpis: [['Election day', '20 Nov 2022'], ['Seats', '550', '330 FPTP + 220 PR'], ['Registered voters', '17,988,570'], ['Turnout', '≈61%'], ['Valid votes', '10,585,300', 'FPTP, 330 seats']],
    notes: ['Each federal constituency is split into two provincial constituencies, (A) and (B).', 'CPN (Maoist Centre) contested jointly with the Nepal Socialist Party on the PR ballot.', 'In 2025 CPN (Maoist Centre) and CPN (Unified Socialist) merged into the Nepali Communist Party; results show parties as they stood in 2022.'],
    sources: [['Election Commission of Nepal, results portal', 'https://result.election.gov.np/ElectionResultState2079.aspx'], ['Wikipedia, 2022 Nepalese provincial elections (compiled from EC data)', 'https://en.wikipedia.org/wiki/2022_Nepalese_provincial_elections']]
  },
  local: {
    label: 'Local 2022', title: 'Local elections, 13 May 2022',
    kpis: [['Election day', '13 May 2022'], ['Posts filled', '35,097', 'in 753 local levels'], ['Registered voters', '17,733,723'], ['Turnout', '70.96%'], ['Valid votes', '11,236,861', 'mayor or chairperson']],
    notes: ['Chief means mayor (metropolitan city, sub-metropolitan city, municipality) or chairperson (rural municipality). Deputy means deputy mayor or vice-chairperson.', 'Parties are shown as they stood in May 2022. Some office holders have since changed party or been replaced.'],
    sources: [['Election Commission of Nepal, local election results', 'https://result.election.gov.np/LocalElectionResult2079.aspx'], ['Wikipedia, 2022 Nepalese local elections (compiled from EC data)', 'https://en.wikipedia.org/wiki/2022_Nepalese_local_elections']]
  }
}

const pct = (m, t) => (t ? (m / t) * 100 : 0)
const initials = (n) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const hl = (text, q) => {
  if (!q) return text
  const i = text.toLowerCase().indexOf(q.toLowerCase())
  if (i < 0) return text
  return <>{text.slice(0, i)}<mark className="mark">{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>
}

/* ───────── Party table ───────── */
function PartyTable({ tab, rows }) {
  const cols = tab === 'local'
    ? [['chiefs', 'Mayors & chairs'], ['deputies', 'Deputies'], ['wardChairs', 'Ward chairs'], ['wardMembers', 'Ward members'], ['total', 'All posts']]
    : tab === 'prov' ? [['fptp', 'FPTP'], ['pr', 'PR'], ['total', 'Total'], ['prVotes', 'PR votes']]
    : rows[0]?.pr !== undefined ? [['fptp', 'FPTP'], ['pr', 'PR'], ['total', 'Total'], ['prVotes', 'PR votes'], ['prShare', 'PR %']] : [['fptp', 'FPTP seats']]
  const key = tab === 'local' ? 'chiefs' : cols.find((c) => c[0] === 'total') ? 'total' : 'fptp'
  const max = Math.max(...rows.map((r) => r[key] || 0))
  const sum = (k) => rows.reduce((a, r) => a + (r[k] || 0), 0)
  return (
    <div className="table-wrap" style={{ maxHeight: 520 }} tabIndex={0} role="region" aria-label="Results table">
      <table className="data">
        <thead><tr><th scope="col">Party</th>{cols.map(([k, l]) => <th key={k} scope="col" className="num">{l}</th>)}<th scope="col" className="bar-cell">Share</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.p + r.name}>
              <th scope="row"><PartyChip code={r.p} label={r.name} /></th>
              {cols.map(([k]) => <td key={k} className="num">{k === 'prShare' ? (r[k] ? `${r[k]}%` : '–') : k === key ? <b>{fmt(r[k])}</b> : fmt(r[k])}</td>)}
              <td className="bar-cell"><Bar value={r[key] || 0} max={max} color={party(r.p).color} /></td>
            </tr>
          ))}
        </tbody>
        <tfoot><tr><td>Total</td>{cols.map(([k]) => <td key={k} className="num">{k === 'prShare' ? '' : fmt(sum(k))}</td>)}<td /></tr></tfoot>
      </table>
    </div>
  )
}

/* ───────── Highlights ───────── */
function Highlights({ tab, rows }) {
  if (!rows.length) return null
  const get = tab === 'local' ? (r) => ({ name: `${r.l} ${r.k}`, who: r.c.n, p: r.c.p, m: r.c.m, v: r.c.v, t: r.c.t }) : (r) => ({ name: r.c, who: r.w, p: r.p, m: r.m, v: r.v, t: r.t })
  const xs = rows.map(get).filter((x) => x.m != null)
  const closest = xs.reduce((a, b) => (b.m < a.m ? b : a))
  const widest = xs.reduce((a, b) => (pct(b.m, b.t) > pct(a.m, a.t) ? b : a))
  const most = xs.reduce((a, b) => ((b.v || 0) > (a.v || 0) ? b : a))
  const close = xs.filter((x) => pct(x.m, x.t) < 2).length
  return (
    <div className="highlights">
      <div className="hl"><span className="k">Closest race</span><b>{closest.name}</b><span>{closest.who} ({party(closest.p).short}) won by {fmt(closest.m)} votes · {close} race{close === 1 ? '' : 's'} decided by under 2%</span></div>
      <div className="hl"><span className="k">Widest margin</span><b>{widest.name}</b><span>{widest.who} ({party(widest.p).short}) won by {pct(widest.m, widest.t).toFixed(1)}% of valid votes</span></div>
      <div className="hl"><span className="k">Most votes for a winner</span><b>{most.name}</b><span>{most.who} ({party(most.p).short}) with {fmt(most.v)} votes</span></div>
    </div>
  )
}

/* ───────── Detail table ───────── */
const PAGE = 20
function DetailTable({ tab, rows, q, setQ }) {
  const [sort, setSort] = useState({ k: 'name', dir: 1 })
  const [page, setPage] = useState(0)
  const [kind, setKind] = useState('All')
  useEffect(() => { setPage(0) }, [q, tab, rows, kind])
  useEffect(() => { setSort({ k: 'name', dir: 1 }); setKind('All') }, [tab])

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    let r = rows
    if (tab === 'local' && kind !== 'All') r = r.filter((x) => x.k === kind)
    if (s) r = r.filter((x) => (tab === 'local'
      ? [x.l, x.k, x.d, x.r, x.c.n, x.x.n, party(x.c.p).name, party(x.c.p).short]
      : [x.c, x.d, x.r, x.w, x.wn, x.ru.n, party(x.p).name, party(x.p).short]).join(' ').toLowerCase().includes(s))
    const val = {
      name: (x) => (tab === 'local' ? x.l : x.c),
      district: (x) => x.d,
      votes: (x) => (tab === 'local' ? x.c.v : x.v) || 0,
      margin: (x) => (tab === 'local' ? x.c.m : x.m) ?? 1e12,
      marginPct: (x) => (tab === 'local' ? pct(x.c.m, x.c.t) : pct(x.m, x.t)),
      valid: (x) => (tab === 'local' ? x.c.t : x.t) || 0,
      party: (x) => party(tab === 'local' ? x.c.p : x.p).short
    }[sort.k]
    return [...r].sort((a, b) => {
      const A = val(a), B = val(b)
      return (typeof A === 'string' ? A.localeCompare(B, undefined, { numeric: true }) : A - B) * sort.dir
    })
  }, [rows, q, sort, tab, kind])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  const view = filtered.slice(page * PAGE, page * PAGE + PAGE)
  const Th = ({ k, children, num }) => (
    <th scope="col" className={num ? 'num' : undefined} aria-sort={sort.k === k ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
      <button type="button" onClick={() => setSort({ k, dir: sort.k === k ? -sort.dir : k === 'name' || k === 'district' || k === 'party' || k === 'margin' || k === 'marginPct' ? 1 : -1 })}>
        {children}<span aria-hidden="true">{sort.k === k ? (sort.dir > 0 ? '↑' : '↓') : '↕'}</span>
      </button>
    </th>
  )
  const Margin = ({ m, t }) => <span className={`margin-pill ${pct(m, t) < 2 ? 'close' : ''}`}>{fmt(m)} · {pct(m, t).toFixed(1)}%</span>
  return (
    <div>
      <div className="table-tools">
        <label className="search">
          <span className="visually-hidden">Search results</span>
          {I.search}
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tab === 'local' ? 'Find a local level, district, name or party' : 'Find a constituency, district, name or party'} />
        </label>
        <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {tab === 'local' && (
            <select className="select" value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Type of local level">
              {['All', 'Metropolitan city', 'Sub-metropolitan city', 'Municipality', 'Rural municipality'].map((k) => <option key={k}>{k}</option>)}
            </select>
          )}
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => setSort({ k: 'marginPct', dir: 1 })}>Closest races first</button>
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => exportCSV(tab, filtered)}>Download CSV</button>
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => copyText(window.location.href, 'Link to this view copied')}>Copy link</button>
        </div>
      </div>
      <p className="small muted" aria-live="polite" style={{ margin: '0 0 .6rem' }}>{fmt(filtered.length)} {tab === 'local' ? 'local levels' : 'constituencies'}{q && <> matching “{q}” · <button type="button" className="text-link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }} onClick={() => setQ('')}>clear</button></>}</p>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Party seats table">
        <table className="data">
          <thead>
            {tab === 'local' ? (
              <tr><Th k="name">Local level</Th><Th k="district">District</Th><Th k="party">Mayor or chairperson</Th><Th k="votes" num>Votes</Th><Th k="marginPct" num>Margin</Th><th scope="col">Deputy</th></tr>
            ) : (
              <tr><Th k="name">Constituency</Th><Th k="party">Elected member</Th><Th k="votes" num>Votes</Th><th scope="col">Runner-up</th><Th k="marginPct" num>Margin</Th><Th k="valid" num>Valid votes</Th></tr>
            )}
          </thead>
          <tbody>
            {view.length === 0 && <tr><td colSpan={6} className="empty">No results. Try a different search or province.</td></tr>}
            {tab === 'local' ? view.map((r) => (
              <tr key={r.l + r.d}>
                <th scope="row">{hl(r.l, q)}<span className="ne">{r.k}</span></th>
                <td>{hl(r.d, q)}<span className="ne">{r.r}</span></td>
                <td>{hl(r.c.n, q)}<span className="ne"><PartyChip code={r.c.p} label={party(r.c.p).short} /></span></td>
                <td className="num">{fmt(r.c.v)}<span className="ne">of {fmt(r.c.t)}</span></td>
                <td className="num">{r.c.m != null && <Margin m={r.c.m} t={r.c.t} />}</td>
                <td>{r.x.n}<span className="ne"><PartyChip code={r.x.p} label={party(r.x.p).short} sub={r.x.m != null ? `by ${fmt(r.x.m)}` : ''} /></span></td>
              </tr>
            )) : view.map((r) => (
              <tr key={r.c}>
                <th scope="row">{hl(r.c, q)}<span className="ne">{r.r} Province</span></th>
                <td>{hl(r.w, q)}{r.wn && <span className="ne" lang="ne">{r.wn}</span>}<span className="ne"><PartyChip code={r.p} label={party(r.p).name} /></span></td>
                <td className="num"><b>{fmt(r.v)}</b></td>
                <td><span lang="ne">{r.ru.n}</span><span className="ne"><PartyChip code={r.ru.p} label={party(r.ru.p).short} /></span></td>
                <td className="num"><Margin m={r.m} t={r.t} /></td>
                <td className="num">{fmt(r.t)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pager">
        <span>Page {page + 1} of {pages}</span>
        <div className="btns">
          <button className="btn btn--ghost btn--sm" type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>← Previous</button>
          <button className="btn btn--ghost btn--sm" type="button" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next →</button>
        </div>
      </div>
    </div>
  )
}

function exportCSV(tab, rows) {
  if (tab === 'local') {
    downloadCSV('nepal-local-election-2022.csv',
      ['Local level', 'Type', 'District', 'Province', 'Mayor/chair', 'Party', 'Votes', 'Margin', 'Valid votes', 'Deputy', 'Deputy party', 'Deputy votes'],
      rows.map((r) => [r.l, r.k, r.d, r.r, r.c.n, party(r.c.p).name, r.c.v, r.c.m, r.c.t, r.x.n, party(r.x.p).name, r.x.v]))
  } else {
    downloadCSV(tab === 'fed' ? 'nepal-house-of-representatives-2026.csv' : 'nepal-provincial-assemblies-2022.csv',
      ['Constituency', 'District', 'Province', 'Elected member', 'Party', 'Votes', 'Runner-up', 'Runner-up party', 'Margin', 'Valid votes'],
      rows.map((r) => [r.c, r.d, r.r, r.w, party(r.p).name, r.v, r.ru.n, party(r.ru.p).name, r.m, r.t]))
  }
}

/* ───────── Explore by place ───────── */
function Explorer() {
  const [prov, setProv] = useState('Bagmati')
  const districts = useMemo(() => [...new Set(data.local2022.rows.filter((r) => r.r === prov).map((r) => r.d))].sort(), [prov])
  const [dist, setDist] = useState('Kathmandu')
  useEffect(() => { if (!districts.includes(dist)) setDist(districts[0]) }, [districts])
  const places = data.local2022.rows.filter((r) => r.d === dist).sort((a, b) => a.l.localeCompare(b.l))
  const [sel, setSel] = useState(null)
  useEffect(() => { setSel(places.find((p) => p.k.startsWith('Metro')) ? places.find((p) => p.k.startsWith('Metro')).l : places[0]?.l) }, [dist])
  const cur = places.find((p) => p.l === sel)
  const fedSeats = data.fed2026.rows.filter((r) => r.d === dist)
  const provSeats = data.prov2022.rows.filter((r) => r.d === dist)
  const Official = ({ role, o }) => (
    <div className="official">
      <span className="avatar" style={{ background: party(o.p).color }} aria-hidden="true">{initials(o.n)}</span>
      <div><span className="role">{role}</span><b>{o.n}</b><PartyChip code={o.p} /><p className="small muted" style={{ margin: '.2rem 0 0' }}>{o.v != null ? `${fmt(o.v)} votes · won by ${fmt(o.m)} · ${fmt(o.t)} valid` : 'Vote details not available'}</p></div>
    </div>
  )
  return (
    <div className="explorer">
      <div className="pick panel">
        <label>Province<select className="select" value={prov} onChange={(e) => setProv(e.target.value)}>{PROVINCES.map((p) => <option key={p}>{p}</option>)}</select></label>
        <label>District<select className="select" value={dist} onChange={(e) => setDist(e.target.value)}>{districts.map((d) => <option key={d}>{d}</option>)}</select></label>
        <div className="note" style={{ marginTop: '.4rem' }}><b>{dist}</b>: {places.length} local levels, {fedSeats.length} House constituenc{fedSeats.length === 1 ? 'y' : 'ies'}, {provSeats.length} provincial constituencies.</div>
        <div>
          <p className="small muted" style={{ marginBottom: '.4rem' }}>House of Representatives 2026</p>
          <div style={{ display: 'grid', gap: '.4rem' }}>{fedSeats.map((r) => <div key={r.c} className="small"><b>{r.c}</b> · {r.w} <PartyChip code={r.p} label={party(r.p).short} /></div>)}</div>
        </div>
      </div>
      <div className="panel">
        <h3>{cur ? `${cur.l} ${cur.k}` : 'Choose a local level'}</h3>
        <p className="sub">{dist} District · {prov} Province · elected 13 May 2022</p>
        {cur && <div className="grid g2" style={{ marginBottom: '1.2rem' }}><Official role={cur.k.includes('Rural') ? 'Chairperson' : 'Mayor'} o={cur.c} /><Official role={cur.k.includes('Rural') ? 'Vice-chairperson' : 'Deputy mayor'} o={cur.x} /></div>}
        <div className="place-list" role="group" aria-label={`Local levels in ${dist}`}>
          {places.map((p) => (
            <button key={p.l} type="button" aria-pressed={sel === p.l} onClick={() => setSel(p.l)}>
              <i style={{ background: party(p.c.p).color }} aria-hidden="true" />
              <span><b>{p.l}</b><small>{p.k} · {party(p.c.p).short}</small></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function UpcomingCard({ status, title, expected, ends, countdown, note }) {
  const days = daysUntil(countdown || DATES.localTermsEnd)
  return (
    <article className="up" data-reveal>
      <span className="tag tag--research">{status}</span>
      <h3>{title}</h3>
      <dl><div><dt>Expected</dt><dd>{expected}</dd></div><div><dt>Current terms end</dt><dd>{ends}</dd></div></dl>
      {countdown && <p className="days-left"><b>{days}</b> days until current terms end</p>}
      {note && <p className="small muted" style={{ marginTop: '1rem', marginBottom: 0 }}>{note}</p>}
      <p className="small" style={{ marginTop: '1rem', marginBottom: 0 }}>Candidates will be added once the Election Commission publishes them, and results after counting.</p>
    </article>
  )
}

export default function Elections({ explore }) {
  const [params, setParams] = useSearchParams()
  const tab = ['fed', 'prov', 'local'].includes(params.get('tab')) ? params.get('tab') : 'fed'
  const prov = PROVINCES.includes(params.get('prov')) ? params.get('prov') : 'All'
  const [q, setQState] = useState(params.get('q') || '')
  useEffect(() => { setQState(params.get('q') || '') }, [params.get('q')])
  const update = (patch) => {
    const n = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v && v !== 'All' ? n.set(k, v) : n.delete(k)))
    setParams(n, { replace: true, preventScrollReset: true })
  }
  const setQ = (v) => { setQState(v); update({ q: v }) }
  useEffect(() => { if (explore) setTimeout(() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' }), 150) }, [explore])
  useEffect(() => { if (params.get('q')) setTimeout(() => document.getElementById('detail')?.scrollIntoView({ behavior: 'smooth' }), 200) }, [])

  const E = ELECTIONS[tab]
  const key = tab === 'fed' ? 'fed2026' : tab === 'prov' ? 'prov2022' : 'local2022'
  const scope = prov === 'All' ? 'all' : prov
  const summary = data[key].summary[scope] || []
  const rows = useMemo(() => data[key].rows.filter((r) => prov === 'All' || r.r === prov), [key, prov])
  const chart = tab === 'local'
    ? { valueKey: 'chiefs', total: summary.reduce((a, r) => a + (r.chiefs || 0), 0), title: prov === 'All' ? '753 mayors and chairpersons' : `${prov}: mayors and chairpersons` }
    : tab === 'prov'
      ? { valueKey: 'total', total: summary.reduce((a, r) => a + (r.total || 0), 0), title: prov === 'All' ? 'All 7 provincial assemblies' : `${prov} Provincial Assembly · ${PROV_SEATS[prov]}` }
      : prov === 'All' ? { valueKey: 'total', total: 275, title: 'House of Representatives' } : { valueKey: 'fptp', total: FED_SEATS[prov], title: `${prov}: FPTP seats (${FED_SEATS[prov]} constituencies)` }

  return (
    <>
      <PageHero eyebrow="Elections · Data" title="Nepal election results, explored"
        lede="Every result from the 2022 local and provincial elections and the 2026 federal election. Searchable, neutral and sourced to the Election Commission of Nepal.">
        <div className="btn-row"><a className="btn btn--light" href="#results">See results <Arrow /></a><a className="btn btn--ghost-light" href="#explore">Explore by place</a></div>
        <ShareBar title="Nepal election results, explored · NiTi_LAB" />
      </PageHero>
      <SubNav items={[{ id: 'results', label: 'Results' }, { id: 'detail', label: 'Every winner' }, { id: 'upcoming', label: 'Upcoming' }, { id: 'explore', label: 'Explore by place' }, { id: 'accuracy', label: 'Data & sources' }]} />

      <section className="section" id="results" aria-labelledby="res-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Section 1 · Previous election results" title={E.title} id="res-title" />
            <Tabs size="lg" label="Choose an election" value={tab} onChange={(v) => update({ tab: v, q: '' })} tabs={[{ id: 'fed', label: ELECTIONS.fed.label }, { id: 'prov', label: ELECTIONS.prov.label }, { id: 'local', label: ELECTIONS.local.label }]} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="small muted mono" style={{ textTransform: 'uppercase', letterSpacing: '.1em', fontSize: '.7rem' }}>Show results for</span>
            <Seg label="Province" value={prov} onChange={(v) => update({ prov: v })} options={[{ id: 'All', label: 'All Nepal' }, ...PROVINCES.map((p) => ({ id: p, label: p }))]} />
          </div>
          <dl className="kpis">{E.kpis.map(([k, v, s]) => <div className="kpi" key={k}><dt>{k}</dt><dd>{v}{s && <small>{s}</small>}</dd></div>)}</dl>
          <div className="dash tab-panel" key={tab + prov} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
            <div className="panel">
              <h3>{chart.title}</h3>
              <p className="sub">{tab === 'local' ? 'One dot per mayor or chairperson, grouped by party' : 'One dot per seat, grouped by party'}{prov !== 'All' && ' · national KPIs above'}</p>
              <Hemicycle data={summary} total={chart.total} valueKey={chart.valueKey} label={chart.title} />
              {tab === 'local' && <><p className="small muted" style={{ margin: '1rem 0 0' }}>Share of all {fmt(summary.reduce((a, r) => a + (r.total || 0), 0))} local posts</p><StackBar data={summary} valueKey="total" label="Share of all local posts by party" /></>}
            </div>
            <div className="panel">
              <h3>Seats and votes by party</h3>
              <p className="sub">{prov === 'All' ? 'All Nepal' : `${prov} Province`}{tab === 'fed' && prov !== 'All' ? ' · PR seats are allocated nationally' : ''}</p>
              <PartyTable tab={tab} rows={summary} />
            </div>
          </div>
          <Highlights tab={tab} rows={rows} />
          <ul className="small muted" style={{ marginTop: '1.5rem', paddingLeft: '1.1rem' }}>{E.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      <section className="section section--surface" id="detail" aria-labelledby="detail-title">
        <div className="container">
          <SectionHead eyebrow={tab === 'local' ? 'All 753 local levels' : tab === 'prov' ? 'All 330 FPTP seats' : 'All 165 FPTP seats'} title={tab === 'local' ? 'Mayors and chairpersons elected in 2022' : 'Elected members by constituency'} id="detail-title">
            {tab === 'local' ? 'Search by local level, district, name or party. Sort by votes or margin; races decided by under 2% are highlighted.' : 'With the runner-up and winning margin. Sort by margin to find the closest races; under 2% is highlighted.'}
          </SectionHead>
          <DetailTable tab={tab} rows={rows} q={q} setQ={setQ} />
          <p className="small muted" style={{ marginTop: '1rem' }}>Sources: {E.sources.map(([l, u], i) => <span key={u}>{i > 0 && '; '}<a href={u} target="_blank" rel="noopener noreferrer">{l}</a></span>)}.</p>
        </div>
      </section>

      <section className="section" id="upcoming" aria-labelledby="up-title">
        <div className="container">
          <SectionHead eyebrow="Section 2 · Upcoming elections" title="What's next on Nepal's electoral calendar" id="up-title">
            Each slot uses the same layout as the results above, so you will be able to compare the two once counting is complete.
          </SectionHead>
          <div className="upcoming">
            <UpcomingCard status="Date not fixed" title="Local elections 2027" expected="April or May 2027 is under discussion. The Election Commission has proposed the second week of May." ends="19 May 2027 (those elected 13 May 2022)" countdown={DATES.localTermsEnd} note="Parties are debating whether to hold local and provincial elections on the same day." />
            <UpcomingCard status="Date not fixed" title="Provincial assemblies 2027" expected="Due by November 2027, unless held together with the local elections." ends="November 2027 (assemblies elected 20 November 2022)" note="As of 9 December 2026 parties had not agreed whether to combine provincial and local polls." />
            <UpcomingCard status="Not yet scheduled" title="House of Representatives (next)" expected="Due by early 2031, five years after the March 2026 election, unless the House is dissolved earlier." ends="Five-year term from March 2026" />
          </div>
          <p className="small muted" style={{ marginTop: '1rem' }}>Sources: <a href="https://kathmandupost.com/national/2026/12/11/shah-says-local-election-date-will-be-announced-soon" target="_blank" rel="noopener noreferrer">The Kathmandu Post, 11 December 2026</a>; <a href="https://kathmandupost.com/politics/2026/12/09/parties-divided-amid-constitutional-hurdles-to-holding-two-polls-together" target="_blank" rel="noopener noreferrer">The Kathmandu Post, 9 December 2026</a>. <Link to="/nepal-local-election-2027/">Read our 2027 local election guide</Link>.</p>
        </div>
      </section>

      <section className="section section--paper2" id="explore" aria-labelledby="ex-title">
        <div className="container">
          <SectionHead eyebrow="Section 3 · Explore by place" title="Who represents your place?" id="ex-title">
            Choose a province and district to see every local level, its mayor or chairperson and deputy from 2022, and its House members from 2026.
          </SectionHead>
          <Explorer />
        </div>
      </section>

      <section className="section section--dark" id="accuracy" aria-labelledby="acc-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Accuracy" title="How we handle the data" id="acc-title" />
          <div data-reveal>
            <p>The Election Commission of Nepal is the authority for all results. Where we used secondary compilations, we checked that party totals add up to the official seat counts. If you spot an error, please tell us and we will correct it.</p>
            <p>Party names are shown as they stood on election day. Several parties have since merged or renamed, and some office holders have changed party or been replaced. Chart colours are for readability only and are not official party colours.</p>
            <div className="btn-row"><Link className="btn btn--light" to="/contact/?topic=correction">Report an error <Arrow /></Link><Link className="btn btn--ghost-light" to="/electoral-system-nepal/">How the system works</Link></div>
          </div>
        </div>
      </section>
      <CTA title="Need constituency research or a custom data brief?" primary={{ to: '/partner/#enquire', label: 'Commission research' }} secondary={{ to: '/services/#campaigns', label: 'Campaign services' }} />
    </>
  )
}
