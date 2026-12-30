import { useEffect, useRef, useState } from 'react'

/* "Good policy grows a better Nepal": a word tree. Policies are poured onto the ground
   (citizens); the trunk and branches grow; the canopy is made of the outcomes people feel.
   Edit the words, colours and positions here. */

// Canopy words: [Nepali, English, x, y, rotation, size, colour]
const WORDS = [
  ['समृद्धि', 'Prosperity', 262, 62, 0, 34, '#dc2626'],
  ['शिक्षा', 'Education', 150, 98, -16, 28, '#1d4ed8'],
  ['स्वास्थ्य', 'Health', 378, 96, 14, 28, '#16a34a'],
  ['रोजगार', 'Jobs', 78, 168, -10, 25, '#ea580c'],
  ['खानेपानी', 'Clean water', 448, 170, 10, 23, '#0d9488'],
  ['पारदर्शिता', 'Transparency', 196, 160, -24, 19, '#7c3aed'],
  ['न्याय', 'Justice', 326, 158, 22, 22, '#14243a'],
  ['सडक', 'Roads', 262, 128, 0, 21, '#d97706'],
  ['समानता', 'Equality', 92, 246, -6, 22, '#db2777'],
  ['सुरक्षा', 'Safety', 430, 244, 6, 22, '#dc2626'],
  ['कृषि', 'Farming', 336, 222, 0, 22, '#16a34a'],
  ['सुशासन', 'Good governance', 186, 226, 0, 21, '#1d4ed8'],
  ['विश्वास', 'Trust', 262, 194, 0, 19, '#0d9488']
]

// Branches drawn in order: [path, width]
const BRANCHES = [
  ['M256 362 C 224 344 188 314 160 268', 20],
  ['M268 358 C 302 338 338 308 368 264', 20],
  ['M262 336 C 258 300 266 262 262 214', 16]
]
const TWIGS = [
  ['M182 296 C 156 292 128 280 104 258', 8],
  ['M162 272 C 150 244 150 220 156 194', 8],
  ['M262 262 C 238 236 218 212 208 184', 7],
  ['M262 252 C 288 226 306 202 314 174', 7],
  ['M346 290 C 374 286 404 272 424 250', 8],
  ['M368 266 C 380 238 380 214 372 188', 8],
  ['M262 222 C 260 196 262 176 262 150', 6],
  ['M156 200 C 146 186 136 178 120 174', 4],
  ['M372 192 C 384 180 396 174 414 172', 4]
]
// Leaves: generated around and inside the canopy (same every time)
const LEAF_GREENS = ['#16a34a', '#22c55e', '#4ade80', '#15803d', '#84cc16']
const LEAVES = (() => {
  let seed = 7
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 }
  const out = []
  for (let k = 0; k < 34; k++) {
    const a = Math.PI * (0.92 + rnd() * 1.16) // upper arc of the canopy
    const ring = k % 3 === 0 ? 0.55 + rnd() * 0.3 : 0.86 + rnd() * 0.16
    out.push([Math.round(262 + Math.cos(a) * 226 * ring), Math.round(178 + Math.sin(a) * 150 * ring), Math.round(rnd() * 180 - 90), LEAF_GREENS[k % LEAF_GREENS.length], 9 + Math.round(rnd() * 5)])
  }
  return out
})()
const BLOSSOMS = [[188, 66, '#f472b6'], [346, 60, '#fb7185'], [62, 132, '#f9a8d4'], [462, 128, '#fb7185'], [116, 220, '#fda4af'], [404, 160, '#f472b6'], [240, 240, '#fb7185'], [452, 286, '#f9a8d4']]
const POUR = [['ऐन', 'Act'], ['बजेट', 'Budget'], ['नियम', 'Rules'], ['योजना', 'Plans'], ['कार्यक्रम', 'Programmes'], ['मापदण्ड', 'Standards']]

export default function GrowingPolicy() {
  const ref = useRef(null)
  const [run, setRun] = useState(0)
  const [grow, setGrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setGrow(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGrow(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const replay = () => { setGrow(false); requestAnimationFrame(() => { setRun((r) => r + 1); setGrow(true) }) }

  return (
    <figure className="grow" ref={ref}>
      <svg key={run} className={`grow-svg wtree ${grow ? 'is-growing' : ''}`} viewBox="0 0 520 530" role="img" aria-labelledby="grow-title grow-desc">
        <title id="grow-title">Good policy grows a better Nepal</title>
        <desc id="grow-desc">A watering can labelled Niti, policies, pours words such as Act, Budget, Rules and Plans onto the ground, labelled citizens. A tree grows, and its canopy is made of words: prosperity, education, health, jobs, clean water, transparency, justice, roads, equality, safety, farming, good governance and trust.</desc>
        <defs>
          <radialGradient id="wt-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0" stopColor="#fef9c3" />
            <stop offset=".6" stopColor="#ecfccb" />
            <stop offset="1" stopColor="#ecfccb" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* soft canopy glow */}
        <ellipse className="wt-glow" cx="262" cy="178" rx="250" ry="168" fill="url(#wt-glow)" />

        {/* ground: citizens */}
        <path className="wt-ground" d="M20 482 C 120 456 400 456 500 482 L 500 530 L 20 530 Z" />
        <g className="wt-grass">
          {[200, 214, 228, 296, 310, 324].map((x, k) => <path key={k} d={`M${x} 470 q 3 -12 ${k % 2 ? 7 : -5} -16`} />)}
        </g>
        <text x="492" y="504" textAnchor="end" className="wt-ground-ne">नागरिक</text>
        <text x="492" y="519" textAnchor="end" className="wt-ground-en">Citizens: where policy lands</text>

        {/* tree */}
        <path className="wt-trunk" d="M226 482 C 242 470 248 448 247 420 C 246 392 244 368 248 346 C 251 332 256 324 262 320 C 268 324 274 332 277 346 C 280 368 278 392 277 420 C 276 448 282 470 300 482 Z" />
        <path className="wt-bark" d="M256 470 C 254 440 258 400 255 362 M268 466 C 270 430 266 396 270 368" />
        {BRANCHES.map(([d, w], k) => <path key={k} className="wt-branch" pathLength="1" d={d} style={{ strokeWidth: w, animationDelay: `${1.25 + k * 0.12}s` }} />)}
        {TWIGS.map(([d, w], k) => <path key={k} className="wt-branch" pathLength="1" d={d} style={{ strokeWidth: w, animationDelay: `${1.9 + k * 0.07}s` }} />)}

        {/* leaves and blossoms */}
        {LEAVES.map(([x, y, r, c, size], k) => (
          <g key={`l${k}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path className="wt-leaf" d={`M${-size} 0 C ${-size / 2} ${-size * 0.62} ${size / 2} ${-size * 0.62} ${size} 0 C ${size / 2} ${size * 0.62} ${-size / 2} ${size * 0.62} ${-size} 0 Z`} fill={c} style={{ animationDelay: `${2.2 + k * 0.04}s` }} />
          </g>
        ))}
        {BLOSSOMS.map(([x, y, c], k) => (
          <g key={`b${k}`} className="wt-bloom" style={{ animationDelay: `${3.6 + k * 0.08}s` }}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 5} rx="3.2" ry="5" fill={c} transform={`rotate(${a} ${x} ${y})`} />)}
            <circle cx={x} cy={y} r="2.6" fill="#fde047" />
          </g>
        ))}

        {/* canopy words */}
        {WORDS.map(([ne, en, x, y, r, size, c], k) => (
          <g key={ne} transform={`translate(${x} ${y}) rotate(${r})`}>
            <g className="wt-word" style={{ animationDelay: `${2.4 + k * 0.17}s, ${3.8 + k * 0.3}s` }}>
              <text textAnchor="middle" className="wt-ne" style={{ fontSize: size, fill: c }}>{ne}</text>
              <text y={Math.round(size * 0.55)} textAnchor="middle" className="wt-en" style={{ fill: c }}>{en}</text>
            </g>
          </g>
        ))}

        {/* watering can: policies */}
        <g className="wt-can">
          <text x="16" y="296" className="wt-can-ne">नीति</text>
          <text x="58" y="296" className="wt-can-en">Policies</text>
          <g transform="translate(0 298) rotate(18 60 50)">
            <path className="wt-can-body" d="M26 34 h60 a7 7 0 0 1 7 7 v34 a7 7 0 0 1 -7 7 h-60 a7 7 0 0 1 -7 -7 v-34 a7 7 0 0 1 7 -7 z" />
            <path className="wt-can-handle" d="M34 34 c0 -20 44 -20 44 0" />
            <path className="wt-can-spout" d="M93 48 L 142 30 L 147 39 L 93 64 z" />
            <text x="56" y="63" textAnchor="middle" className="wt-can-label">नीति</text>
          </g>
        </g>
        <g className="wt-pour">
          {POUR.map(([ne, en], k) => (
            <text key={ne} x="160" y="378" textAnchor="middle" className="wt-drop" style={{ animationDelay: `${1.2 + k * 0.6}s` }}>
              <tspan className="wt-drop-ne">{ne}</tspan><tspan x="160" dy="12" className="wt-drop-en">{en}</tspan>
            </text>
          ))}
        </g>
      </svg>
      <figcaption>
        <span><b lang="ne">राम्रो नीति, फलिफाप समाज।</b> Pour the right policies onto the ground citizens stand on, and a whole society grows.</span>
        <button type="button" className="grow-replay" onClick={replay} aria-label="Play the growing animation again">↻ Grow again</button>
      </figcaption>
    </figure>
  )
}
