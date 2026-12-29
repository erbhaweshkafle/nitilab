import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ELECTIONS, SERVICES, PACKAGES, CALENDAR, WORK, campaignPath, proposalLink, electionBySlug } from '../lib/content'
import { Arrow } from './Icons'
import { PartyChip, Seg } from './UI'
import { PlaceSearch, usePlaceData, NitiSpinner } from './Interactive'
import { SourceBox } from './Editorial'
import { party } from '../lib/parties'
import { fmt } from '../lib/hooks'

const ROLES = ['The candidate', 'A party or panel', 'An organisation', "On a candidate's team"]
const BIG = ['local-election-2084', 'provincial-election-2084', 'federal-and-by-elections', 'nrna-election', 'fncci-chamber-election', 'nepal-bar-election']

function recommend(slug, role, needs) {
  if (role === 'A party or panel') return 'War Room'
  if (BIG.includes(slug) || needs.length >= 5) return 'Campaign'
  return 'Launch'
}

/* ─────────────────────────────────────────────────────────────
   Campaign planner: three quick steps → a recommended plan → a pre-filled proposal request
   ───────────────────────────────────────────────────────────── */
export function CampaignPlanner() {
  const [step, setStep] = useState(1)
  const [slug, setSlug] = useState('')
  const [role, setRole] = useState('')
  const [needs, setNeeds] = useState([])
  const [err, setErr] = useState('')
  const e = electionBySlug(slug)
  const toggle = (id) => setNeeds((n) => (n.includes(id) ? n.filter((x) => x !== id) : [...n, id]))
  const next = () => {
    if (step === 1 && !slug) return setErr('Choose the election you are preparing for.')
    if (step === 2 && !role) return setErr('Tell us who you are.')
    setErr(''); setStep((s) => s + 1)
  }
  const pkgName = recommend(slug, role, needs)
  const pkg = PACKAGES.items.find((p) => p.name === pkgName)
  const chosen = needs.length ? needs : e?.help || []

  return (
    <div className="planner" aria-live="polite">
      <div className="planner-head">
        <span className="eyebrow">Campaign planner</span>
        {step < 4 && <span className="planner-step">Step {step} of 3</span>}
      </div>
      {step < 4 && <div className="planner-bar" aria-hidden="true"><i style={{ width: `${(step / 3) * 100}%` }} /></div>}

      {step === 1 && (
        <div className="planner-body" key="s1">
          <h2>Which election are you preparing for?</h2>
          <div className="planner-chips">
            {ELECTIONS.map((x) => (
              <button key={x.slug} type="button" className="pchip" aria-pressed={slug === x.slug} onClick={() => { setSlug(x.slug); setErr('') }}>{x.chip}</button>
            ))}
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="planner-body" key="s2">
          <h2>Who are you?</h2>
          <div className="planner-list">
            {ROLES.map((r) => (
              <button key={r} type="button" className="prow" aria-pressed={role === r} onClick={() => { setRole(r); setErr('') }}>
                <span>{r}</span><i aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="planner-body" key="s3">
          <h2>What do you need most?</h2>
          <p className="planner-hint">Pick any. Skip and we will suggest a mix for {e?.chip}.</p>
          <div className="planner-chips">
            {SERVICES.map((s) => (
              <button key={s.id} type="button" className="pchip" aria-pressed={needs.includes(s.id)} onClick={() => toggle(s.id)}>{s.chip}</button>
            ))}
          </div>
        </div>
      )}
      {step === 4 && e && (
        <div className="planner-body planner-result" key="s4">
          <span className="planner-tag">Your starting plan</span>
          <h2>{pkg.name} package · {e.chip}</h2>
          <p className="planner-meta"><b>{e.next}</b>{e.seats ? ` · ${e.seats}` : ''}</p>
          <ol className="planner-phases">
            {e.phases.slice(0, 3).map((p) => <li key={p.when}><b>{p.when}</b><span>{p.what}</span></li>)}
          </ol>
          <div className="planner-mix">
            {chosen.slice(0, 6).map((id) => <span key={id}>{SERVICES.find((s) => s.id === id)?.chip}</span>)}
          </div>
          <div className="btn-row">
            <Link className="btn btn--crimson" to={proposalLink({ election: slug, role, services: chosen })}>Get this as a proposal <Arrow /></Link>
            <Link className="btn btn--ghost" to={campaignPath(slug)}>How we run it</Link>
          </div>
          <button type="button" className="planner-restart" onClick={() => { setStep(1); setNeeds([]); setRole(''); setSlug('') }}>Start again</button>
        </div>
      )}

      {err && <p className="planner-err" role="alert">{err}</p>}
      {step < 4 && (
        <div className="planner-foot">
          {step > 1 ? <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setErr(''); setStep(step - 1) }}>Back</button> : <span className="small muted">Takes 20 seconds</span>}
          <button type="button" className="btn btn--sm" onClick={next}>{step === 3 ? 'See my plan' : 'Continue'} <Arrow /></button>
        </div>
      )}
    </div>
  )
}

/* Scrolling strip of every election type */
export function ElectionTicker() {
  const items = ELECTIONS
  return (
    <nav className="ticker" aria-label="Elections we cover">
      <div className="ticker-track">
        {[...items, ...items].map((e, i) => (
          <Link key={i} to={campaignPath(e.slug)} tabIndex={i >= items.length ? -1 : undefined} aria-hidden={i >= items.length || undefined}>
            <b>{e.chip}</b><small>{e.category}</small>
          </Link>
        ))}
      </div>
    </nav>
  )
}

export function ElectionCards({ items = ELECTIONS }) {
  return (
    <div className="grid g3 ecards">
      {items.map((e) => (
        <article className="card ecard" key={e.slug}>
          <div className="card-top"><span className="tag">{e.category}</span><span className={`status-pill s-${e.status.toLowerCase().replace(/\s+/g, '-')}`}>{e.status}</span></div>
          <h3><Link className="stretched" to={campaignPath(e.slug)}>{e.name}</Link></h3>
          <p>{e.short}</p>
          <div className="foot"><span className="ecard-next">{e.next}</span><span className="text-link">Plan <Arrow /></span></div>
        </article>
      ))}
    </div>
  )
}

export function ElectionCalendar() {
  return (
    <div className="cal-wrap">
      <ol className="cal">
        {CALENDAR.items.map((c) => (
          <li key={c.title}>
            <span className="cal-when">{c.when}</span>
            <div className="cal-body">
              <Link to={campaignPath(c.slug)}><b>{c.title}</b></Link>
              <span>{c.detail}</span>
            </div>
            <span className={`status-pill s-${c.status.toLowerCase()}`}>{c.status}</span>
          </li>
        ))}
      </ol>
      <p className="small muted">{CALENDAR.note}</p>
    </div>
  )
}

export function ServiceGrid({ ids, detailed }) {
  const list = ids ? SERVICES.filter((s) => ids.includes(s.id)) : SERVICES
  return (
    <div className={`grid ${detailed ? 'g3' : 'g4'} svc-grid`}>
      {list.map((s, i) => (
        <article className="card svc" key={s.id} id={detailed ? s.id : undefined}>
          <span className="card-num">{ids ? String(i + 1).padStart(2, '0') : s.n}</span>
          <h3>{detailed ? s.title : <Link className="stretched" to={`/services/#${s.id}`}>{s.title}</Link>}</h3>
          <p>{s.short}</p>
          {detailed && <ul className="checklist">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>}
        </article>
      ))}
    </div>
  )
}

export function PackageCards() {
  return (
    <>
      <div className="pkgs">
        {PACKAGES.items.map((p) => (
          <article className={`pkg ${p.featured ? 'pkg--featured' : ''}`} key={p.name}>
            {p.featured && <span className="pkg-flag">Most chosen</span>}
            <span className="pkg-tag">{p.tagline}</span>
            <h3>{p.name}</h3>
            <p className="pkg-for">{p.for}</p>
            <ul className="checklist">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link className={`btn ${p.featured ? 'btn--crimson' : 'btn--ghost'}`} to={`/contact/?topic=proposal&message=${encodeURIComponent(`Interested in the ${p.name} package.`)}`}>{p.cta} <Arrow /></Link>
          </article>
        ))}
      </div>
      <p className="small muted pkg-note">{PACKAGES.note}</p>
    </>
  )
}

/** Case studies and client quotes, added from the admin panel. Hidden until there is at least one. */
export function WorkShowcase() {
  if (!WORK.length) return null
  return (
    <section className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head"><span className="eyebrow">Our work</span><h2 id="work-title">Campaigns we have run</h2></div>
        <div className="grid g3">
          {WORK.map((w) => (
            <article className="card work" key={w.title}>
              <span className="tag">{w.election}</span>
              <h3>{w.title}</h3>
              {w.result && <p className="work-result">{w.result}</p>}
              <p>{w.summary}</p>
              {w.quote && <blockquote><p>“{w.quote}”</p>{w.quoteBy && <cite>{w.quoteBy}</cite>}</blockquote>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   Data: closest races from public results
   ───────────────────────────────────────────────────────────── */
const pct = (m, t) => (t ? (m / t) * 100 : null)

export function MarginFinder({ limit = 10, showSource = true }) {
  const [data, load] = usePlaceData()
  useEffect(() => { load() }, [])
  const [set, setSet] = useState('fed')
  const [prov, setProv] = useState('All')
  const [open, setOpen] = useState(null)
  const rows = useMemo(() => {
    if (!data) return []
    const base = set === 'fed'
      ? data.fed2026.rows.map((r) => ({ id: r.c, name: r.c, where: `${r.d}, ${r.r}`, r: r.r, p: r.p, who: r.w, m: r.m, t: r.t, v: r.v, ru: r.ru, post: 'House of Representatives seat (first past the post)', el: 'House of Representatives election, March 2026', to: '/elections/' }))
      : data.local2022.rows.map((r) => ({ id: r.l + r.d, name: r.l, where: `${r.k}, ${r.d}`, r: r.r, p: r.c.p, who: r.c.n, m: r.c.m, t: r.c.t, v: r.c.v, post: r.k.includes('Rural') ? 'Chair of the rural municipality' : 'Mayor', el: 'Local elections, May 2022', to: `/elections/?tab=local&q=${encodeURIComponent(r.l)}` }))
    return base.filter((r) => r.t > 0 && r.m != null).map((r) => ({ ...r, pc: pct(r.m, r.t) }))
  }, [data, set])
  const provinces = useMemo(() => ['All', ...Array.from(new Set(rows.map((r) => r.r))).sort()], [rows])
  const shown = rows.filter((r) => prov === 'All' || r.r === prov).sort((a, b) => a.pc - b.pc)
  const close = shown.filter((r) => r.pc < 5).length
  if (!data) return <div className="findrep-empty"><NitiSpinner /><span>Loading results…</span></div>
  return (
    <div className="margins">
      <div className="margins-tools">
        <Seg label="Election" value={set} onChange={(v) => { setSet(v); setProv('All') }} options={[{ id: 'fed', label: 'House 2026' }, { id: 'local', label: 'Mayor and chair 2022' }]} />
        <label className="select-inline">Province
          <select value={prov} onChange={(e) => setProv(e.target.value)}>{provinces.map((p) => <option key={p}>{p}</option>)}</select>
        </label>
      </div>
      <p className="margins-sum"><b>{fmt(close)}</b> of {fmt(shown.length)} {set === 'fed' ? 'constituencies' : 'local governments'}{prov !== 'All' ? ` in ${prov}` : ''} were decided by less than 5% of the vote.</p>
      <ol className="margin-list">
        {shown.slice(0, limit).map((r, i) => (
          <li key={r.id} className={open === r.id ? 'is-open' : ''}>
            <button type="button" className="mrow" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)}>
              <span className="mrank">{i + 1}</span>
              <span className="mname"><b>{r.name}</b><span>{r.where}</span></span>
              <span className="mwho"><PartyChip code={r.p} label={party(r.p).short} /><span>{r.who}</span></span>
              <span className="mbar"><span>{fmt(r.m)} votes</span><i style={{ '--w': `${Math.max(3, 100 - r.pc * 10)}%` }} /><b>{r.pc.toFixed(2)}%</b></span>
              <span className="mchev" aria-hidden="true">▾</span>
            </button>
            {open === r.id && (
              <dl className="mdetail">
                <div><dt>Election</dt><dd>{r.el}</dd></div>
                <div><dt>Post</dt><dd>{r.post}</dd></div>
                <div><dt>Winner</dt><dd>{r.who} ({party(r.p).name || party(r.p).short}){r.v ? `: ${fmt(r.v)} votes, ${((r.v / r.t) * 100).toFixed(1)}%` : ''}</dd></div>
                <div><dt>Runner-up</dt><dd>{r.ru ? `${r.ru.n} (${party(r.ru.p) === party('__none') ? r.ru.pl || 'Other' : party(r.ru.p).name})${r.v ? `: ${fmt(r.v - r.m)} votes` : ''}` : r.v ? `${fmt(r.v - r.m)} votes (name not in our dataset)` : 'Not available'}</dd></div>
                <div><dt>Margin</dt><dd>{fmt(r.m)} votes, {r.pc.toFixed(2)}% of votes cast for the post</dd></div>
                <div><dt>Votes cast for the post</dt><dd>{fmt(r.t)}</dd></div>
                <div><dt>Invalid and blank votes</dt><dd>Not available in our dataset</dd></div>
                <div><dt>Source</dt><dd><a href="https://election.gov.np/" target="_blank" rel="noopener noreferrer">Election Commission of Nepal</a> · <Link to={r.to}>Open in the results explorer</Link></dd></div>
              </dl>
            )}
          </li>
        ))}
      </ol>
      {showSource && <ResultsSourceBox />}
    </div>
  )
}

/* Data brief builder: pick a place, see what public data already says, request the full brief */
export function DataBriefBuilder() {
  const [data, load] = usePlaceData()
  useEffect(() => { load() }, [])
  const [sel, setSel] = useState(null)
  const fed = sel && data ? data.fed2026.rows.filter((r) => r.d === sel.d) : []
  const isRural = sel?.k.includes('Rural')
  const link = sel ? `/contact/?topic=databrief&level=${encodeURIComponent('Municipality or rural municipality')}&area=${encodeURIComponent(`${sel.l} ${sel.k}, ${sel.d}`)}` : '/contact/?topic=databrief'
  return (
    <div className="brief">
      <div className="brief-search">
        <PlaceSearch label="Search any municipality or rural municipality" onChoose={setSel} />
      </div>
      {sel ? (
        <div className="brief-card" key={sel.l + sel.d} aria-live="polite">
          <div className="brief-head">
            <div><span className="eyebrow">Free preview</span><h3>{sel.l} {sel.k}</h3><p className="small muted">{sel.d} District · {sel.r} Province</p></div>
            <Link className="btn btn--sm btn--crimson" to={link}>Request the full brief <Arrow /></Link>
          </div>
          <div className="brief-kpis">
            <div><span>{isRural ? 'Chair' : 'Mayor'} 2022</span><b><PartyChip code={sel.c.p} label={party(sel.c.p).short} /></b><small>{sel.c.n}</small></div>
            <div><span>Winning margin</span><b>{fmt(sel.c.m)}</b><small>{pct(sel.c.m, sel.c.t)?.toFixed(1)}% of votes cast</small></div>
            <div><span>Votes cast for the post</span><b>{fmt(sel.c.t)}</b><small>Head of local government</small></div>
            <div><span>{isRural ? 'Vice-chair' : 'Deputy'} 2022</span><b><PartyChip code={sel.x.p} label={party(sel.x.p).short} /></b><small>won by {fmt(sel.x.m)}</small></div>
          </div>
          <h4>House 2026 in {sel.d} District</h4>
          <ul className="brief-fed">
            {fed.map((r) => (
              <li key={r.c}><span>{r.c}</span><PartyChip code={r.p} label={party(r.p).short} /><span className="small muted">margin {pct(r.m, r.t)?.toFixed(1)}%</span></li>
            ))}
          </ul>
          <div className="brief-more">
            <b>The full brief adds</b>
            <ul className="checklist">
              <li>Ward-by-ward results for every post</li>
              <li>Booth-level history and turnout</li>
              <li>Voter roll profile by age and gender</li>
              <li>Swing since 2017 and our read of the race</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="brief-empty">
          <b>753</b>
          <span>local governments. Pick one to preview its 2022 result, margin and the 2026 House picture in its district.</span>
        </div>
      )}
    </div>
  )
}

function ResultsSourceBox() {
  return (
    <SourceBox compact source="Election Commission of Nepal, official results" url="https://election.gov.np/"
      covers="House of Representatives, March 2026 (165 first-past-the-post seats); local elections, May 2022 (mayors and chairs)" compiled="December 2026"
      method="Margin is the winner's votes minus the runner-up's, as a share of all votes cast for that seat or post. Tap any row to see the numbers behind it." />
  )
}
