const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true }
export const Arrow = () => <span className="arrow" aria-hidden="true">→</span>
export const Logo = ({ size = 28 }) => (
  <svg viewBox="0 0 36.5 40" width={size} aria-hidden="true" focusable="false">
    <rect x="0" y="0" width="15.6" height="40" rx="2.6" fill="#1d4ed8" />
    <rect x="20.4" y="0" width="15.6" height="17.7" rx="2.6" fill="#dc2626" />
    <rect x="20.4" y="22.3" width="15.6" height="17.7" rx="2.6" fill="currentColor" />
  </svg>
)
export const I = {
  search: <svg {...P}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  book: <svg {...P}><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M8 7h7M8 11h5" /></svg>,
  megaphone: <svg {...P}><path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2z" /><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14" /></svg>,
  users: <svg {...P}><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2.6" /><path d="M15.5 14.2A5 5 0 0 1 21 19" /></svg>,
  building: <svg {...P}><path d="M3 21h18M5 21V10l7-5 7 5v11" /><path d="M9 21v-6h6v6M9 12h.01M15 12h.01" /></svg>,
  chart: <svg {...P}><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></svg>,
  shield: <svg {...P}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>,
  scale: <svg {...P}><path d="M12 3v18M7 21h10M5 7h14" /><path d="M5 7 2 13a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z" /></svg>,
  mail: <svg {...P}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  phone: <svg {...P}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>,
  pin: <svg {...P}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  clock: <svg {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  menu: <svg {...P}><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
  close: <svg {...P}><path d="M6 6l12 12M18 6 6 18" /></svg>,
  doc: <svg {...P}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M8 13h8M8 17h5" /></svg>,
  globe: <svg {...P}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
}
