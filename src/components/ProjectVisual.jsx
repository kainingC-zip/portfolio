// Small illustrative visuals for each project card (no real/confidential data).
const tone = {
  high: 'fill-rose-400/90',
  warn: 'fill-amber-300/90',
  ok: 'fill-teal-400/80',
}

function Heatmap() {
  const rows = [
    [9, 8, 6, 4, 3, 2.8],
    [5.5, 4.9, 3.2, 2.6, 2.3, 4.1],
    [11, 11, 10, 10.9, 11.5, 12],
    [8.9, 7.6, 6.8, 8.2, 8.8, 9.4],
    [10, 9, 8.3, 6.7, 5.4, 3.6],
  ]
  const c = (v) => (v < 4 ? tone.high : v < 8 ? tone.warn : tone.ok)
  return (
    <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden>
      {rows.map((r, y) => r.map((v, x) => (
        <rect key={`${x}${y}`} x={20 + x * 35} y={12 + y * 22} width="31" height="18" rx="3" className={c(v)} />
      )))}
    </svg>
  )
}

function Pipeline() {
  return (
    <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden fill="none">
      {[['FBA', 22], ['Ledger', 70], ['FX / Tax', 118]].map(([t, y], i) => (
        <g key={t}>
          <rect x="14" y={y - 14} width="62" height="24" rx="6" className="fill-white stroke-slate-300 dark:fill-white/5 dark:stroke-white/15" />
          <text x="45" y={y + 2} textAnchor="middle" className="fill-slate-500 text-[9px] font-medium">{t}</text>
          <path d={`M76 ${y - 2} C 110 ${y - 2}, 110 65, 140 65`} className="stroke-teal-500/60 dark:stroke-teal-300/50" strokeWidth="1.5" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" from="12" to="0" dur={`${1 + i * 0.2}s`} repeatCount="indefinite" />
          </path>
        </g>
      ))}
      <rect x="140" y="47" width="40" height="36" rx="8" className="fill-teal-600 dark:fill-teal-400" />
      <text x="160" y="69" textAnchor="middle" className="fill-white text-[10px] font-bold dark:fill-slate-900">py</text>
      <path d="M180 65 H 200" className="stroke-teal-600 dark:stroke-teal-300" strokeWidth="1.5" />
      <text x="220" y="62" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-semibold dark:fill-white">5 min</text>
      <text x="220" y="76" textAnchor="middle" className="fill-slate-400 font-mono text-[8px] line-through">4 hrs</text>
    </svg>
  )
}

function Traffic() {
  const items = [['Yarn A', 'high'], ['Dye B', 'warn'], ['Fabric C', 'ok'], ['Thread D', 'ok'], ['Zip E', 'warn']]
  return (
    <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden>
      {items.map(([n, t], i) => (
        <g key={n} transform={`translate(30 ${14 + i * 22})`}>
          <circle cx="6" cy="7" r="6" className={tone[t]} />
          <text x="20" y="11" className="fill-slate-500 text-[9px]">{n}</text>
          <rect x="70" y="3" width="110" height="8" rx="4" className="fill-black/5 dark:fill-white/10" />
          <rect x="70" y="3" width={t === 'high' ? 22 : t === 'warn' ? 58 : 100} height="8" rx="4" className={tone[t]} />
        </g>
      ))}
    </svg>
  )
}

function Breakeven() {
  return (
    <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden fill="none">
      <path d="M24 110 H 224 M24 110 V 14" className="stroke-slate-300 dark:stroke-white/15" />
      <path d="M24 92 L 220 30" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2" />
      <path d="M24 70 C 90 66, 140 52, 220 18" className="stroke-teal-600 dark:stroke-teal-300" strokeWidth="2" />
      <circle cx="118" cy="62" r="5" className="fill-amber-300 stroke-white dark:stroke-ink" strokeWidth="2" />
      <text x="126" y="80" className="fill-slate-500 text-[9px]">break-even</text>
      <text x="168" y="54" className="fill-slate-400 text-[8px]">Direct</text>
      <text x="150" y="16" className="fill-teal-600 text-[8px] dark:fill-teal-300">Overseas WH</text>
    </svg>
  )
}

function Phone() {
  return (
    <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden>
      <rect x="88" y="8" width="64" height="118" rx="12" className="fill-white stroke-slate-300 dark:fill-white/5 dark:stroke-white/15" />
      <text x="120" y="34" textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-semibold dark:fill-white">£412</text>
      {[60, 38, 26, 18].map((w, i) => (
        <rect key={i} x="98" y={46 + i * 12} width={w * 0.73} height="6" rx="3" className={['fill-teal-500', 'fill-sky-400', 'fill-amber-300', 'fill-rose-300'][i]} />
      ))}
      <rect x="98" y="102" width="44" height="12" rx="6" className="fill-ink dark:fill-teal-400" />
    </svg>
  )
}

const map = { heatmap: Heatmap, pipeline: Pipeline, traffic: Traffic, breakeven: Breakeven, phone: Phone }

export default function ProjectVisual({ kind }) {
  const V = map[kind] ?? Heatmap
  return <V />
}
