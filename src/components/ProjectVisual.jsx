// Illustrative visuals for project cards (no real or confidential data).
const NAVY = '#1f3a5f'
const MID = '#7d93ad'
const LIGHT = '#d5dde7'
const RED = '#b5544b'
const AMBER = '#c9a24a'
const MUTED = '#6b7280'

function Heatmap() {
  const rows = [
    [9, 8, 6, 4, 3, 2.8, 2.4],
    [5.5, 4.9, 3.2, 2.6, 2.3, 4.1, 5],
    [11, 11, 10, 10.9, 11.5, 12, 12.7],
    [8.9, 7.6, 6.8, 8.2, 8.8, 9.4, 9.1],
    [10, 9, 8.3, 6.7, 5.4, 3.6, 2.9],
  ]
  const c = (v) => (v < 4 ? NAVY : v < 8 ? MID : LIGHT)
  return (
    <svg viewBox="0 0 300 130" className="block h-auto w-full max-w-full" aria-hidden>
      {['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'].map((w, x) => (
        <text key={w} x={68 + x * 33 + 15} y="10" textAnchor="middle" fontSize="9" fill={MUTED}>{w}</text>
      ))}
      {rows.map((r, y) => (
        <g key={y}>
          <text x="0" y={30 + y * 22} fontSize="9" fill={MUTED}>MAT-{40217 + y * 911}</text>
          {r.map((v, x) => <rect key={x} x={68 + x * 33} y={17 + y * 22} width="30" height="18" fill={c(v)} />)}
        </g>
      ))}
    </svg>
  )
}

function Pipeline() {
  return (
    <svg viewBox="0 0 300 130" className="block h-auto w-full max-w-full" aria-hidden fill="none">
      {[['Amazon FBA', 25], ['Finance ledger', 65], ['FX & tax', 105]].map(([t, y]) => (
        <g key={t}>
          <rect x="0" y={y - 12} width="84" height="24" stroke={MID} fill="white" />
          <text x="42" y={y + 4} textAnchor="middle" fontSize="10" fill={MUTED}>{t}</text>
          <path d={`M84 ${y} C 125 ${y}, 125 65, 160 65`} stroke={MID} />
        </g>
      ))}
      <rect x="160" y="47" width="56" height="36" fill={NAVY} />
      <text x="188" y="69" textAnchor="middle" fontSize="11" fill="white">Python</text>
      <path d="M216 65 H 236" stroke={NAVY} />
      <text x="268" y="62" textAnchor="middle" fontSize="15" fill={NAVY}>5 min</text>
      <text x="268" y="80" textAnchor="middle" fontSize="10" fill={MUTED} textDecoration="line-through">4 hrs</text>
    </svg>
  )
}

function Traffic() {
  const items = [['Yarn', RED, 0.2], ['Dye', AMBER, 0.5], ['Fabric', NAVY, 0.9], ['Thread', NAVY, 0.8], ['Zips', AMBER, 0.45]]
  return (
    <svg viewBox="0 0 300 130" className="block h-auto w-full max-w-full" aria-hidden>
      {items.map(([n, col, w], i) => (
        <g key={n} transform={`translate(10 ${8 + i * 24})`}>
          <circle cx="6" cy="8" r="6" fill={col} />
          <text x="22" y="12" fontSize="11" fill={MUTED}>{n}</text>
          <rect x="80" y="3" width="190" height="10" fill="#eceae4" />
          <rect x="80" y="3" width={190 * w} height="10" fill={col} opacity="0.85" />
        </g>
      ))}
    </svg>
  )
}

function Breakeven() {
  return (
    <svg viewBox="0 0 300 130" className="block h-auto w-full max-w-full" aria-hidden fill="none">
      <path d="M30 115 H 290 M30 115 V 8" stroke={LIGHT} />
      <path d="M30 95 L 285 30" stroke={MID} strokeWidth="1.5" />
      <path d="M30 72 C 110 68, 180 52, 285 14" stroke={NAVY} strokeWidth="2" />
      <circle cx="146" cy="62" r="4.5" fill="white" stroke={NAVY} strokeWidth="2" />
      <text x="150" y="84" fontSize="10" fill={MUTED}>break-even</text>
      <text x="288" y="56" textAnchor="end" fontSize="10" fill={MID}>Direct shipping</text>
      <text x="226" y="12" textAnchor="end" fontSize="10" fill={NAVY}>Overseas warehouse</text>
      <text x="290" y="127" textAnchor="end" fontSize="9" fill={MUTED}>volume →</text>
    </svg>
  )
}

const map = { heatmap: Heatmap, pipeline: Pipeline, traffic: Traffic, breakeven: Breakeven }

export default function ProjectVisual({ kind }) {
  const V = map[kind] ?? Heatmap
  return <V />
}
