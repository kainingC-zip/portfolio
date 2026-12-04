import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, animate } from 'framer-motion'
import { impact } from '../content'
import { Section, Reveal } from './ui'

const NAVY = '#1f3a5f'
const GREY = '#c9cdd3'

function useSeen() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-80px' })
  return [ref, seen]
}

function Count({ to, seen, suffix = '' }) {
  const [v, setV] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!seen) return
    if (reduce) return setV(to)
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [seen, to, reduce])
  return <>{v}{suffix}</>
}

function Tile({ big, label, org, children, delay }) {
  return (
    <Reveal delay={delay} className="panel flex min-w-0 flex-col overflow-hidden p-7">
      <div className="h-40 sm:h-44">{children}</div>
      <div className="mt-6 border-t border-line pt-5">
        <div className="text-4xl tracking-tight">{big}</div>
        <div className="mt-1 text-[15px] text-ink">{label}</div>
        <div className="mt-1 text-xs tracking-[0.2em] uppercase text-muted">{org}</div>
      </div>
    </Reveal>
  )
}

function TimeBars({ d }) {
  const [ref, seen] = useSeen()
  const rows = [['Manual', d.before, GREY], ['Automated', d.after, NAVY]]
  return (
    <svg ref={ref} viewBox="0 0 240 140" className="block h-full w-full max-w-full" role="img" aria-label={`${d.before} minutes manually versus ${d.after} minutes automated`}>
      {rows.map(([name, val, col], i) => {
        const w = Math.max(4, (val / d.before) * 165)
        return (
          <g key={name} transform={`translate(0 ${20 + i * 62})`}>
            <text x="0" y="0" className="fill-[#6b7280] text-[12px]">{name}</text>
            <motion.rect x="0" y="10" height="26" fill={col}
              initial={{ width: 0 }} animate={{ width: seen ? w : 0 }} transition={{ duration: 1.1, delay: i * 0.2 }} />
            <motion.text y="28" className="text-[13px]" fill={i ? NAVY : '#111827'}
              initial={{ x: 6, opacity: 0 }} animate={{ x: w + 6, opacity: seen ? 1 : 0 }} transition={{ duration: 1.1, delay: i * 0.2 }}>
              {val} {d.unit}
            </motion.text>
          </g>
        )
      })}
    </svg>
  )
}

function Merge({ d }) {
  const [ref, seen] = useSeen()
  const ys = [16, 50, 84, 118]
  return (
    <svg ref={ref} viewBox="0 0 240 140" className="block h-full w-full max-w-full" role="img" aria-label={`${d.sources} systems merged into one view`}>
      {ys.map((y, i) => (
        <g key={y}>
          <rect x="0" y={y - 10} width="56" height="20" fill="none" stroke={GREY} />
          <text x="28" y={y + 4} textAnchor="middle" className="fill-[#6b7280] text-[10px]">System {i + 1}</text>
          <motion.path d={`M56 ${y} C 110 ${y}, 110 67, 160 67`} fill="none" stroke={NAVY} strokeWidth="1.2"
            initial={{ pathLength: 0 }} animate={{ pathLength: seen ? 1 : 0 }} transition={{ duration: 0.9, delay: 0.1 * i }} />
        </g>
      ))}
      <motion.rect x="160" y="42" width="80" height="50" fill={NAVY}
        initial={{ opacity: 0 }} animate={{ opacity: seen ? 1 : 0 }} transition={{ delay: 0.8 }} />
      <motion.text x="200" y="72" textAnchor="middle" className="fill-white text-[12px]"
        initial={{ opacity: 0 }} animate={{ opacity: seen ? 1 : 0 }} transition={{ delay: 0.9 }}>One view</motion.text>
    </svg>
  )
}

function Ring({ value, caption }) {
  const [ref, seen] = useSeen()
  const r = 54
  const c = 2 * Math.PI * r
  return (
    <svg ref={ref} viewBox="0 0 240 140" className="block h-full w-full max-w-full" role="img" aria-label={`${value} percent`}>
      <circle cx="120" cy="70" r={r} fill="none" stroke="#eceae4" strokeWidth="12" />
      <motion.circle cx="120" cy="70" r={r} fill="none" stroke={NAVY} strokeWidth="12" transform="rotate(-90 120 70)"
        strokeDasharray={c} initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: seen ? c * (1 - value / 100) : c }} transition={{ duration: 1.4, ease: 'easeOut' }} />
      <text x="120" y="76" textAnchor="middle" className="text-[22px]" fill={NAVY}>
        <Count to={value} seen={seen} suffix="%" />
      </text>
      <text x="120" y="96" textAnchor="middle" className="fill-[#6b7280] text-[10px]">{caption}</text>
    </svg>
  )
}

function Gauge({ value }) {
  const [ref, seen] = useSeen()
  // semicircle gauge, scale 90–100%
  const min = 90
  const pct = (value - min) / (100 - min)
  const r = 80
  const len = Math.PI * r
  return (
    <svg ref={ref} viewBox="0 0 240 140" className="block h-full w-full max-w-full" role="img" aria-label={`${value} percent accuracy`}>
      <path d={`M ${120 - r} 120 A ${r} ${r} 0 0 1 ${120 + r} 120`} fill="none" stroke="#eceae4" strokeWidth="12" />
      <motion.path d={`M ${120 - r} 120 A ${r} ${r} 0 0 1 ${120 + r} 120`} fill="none" stroke={NAVY} strokeWidth="12"
        strokeDasharray={len} initial={{ strokeDashoffset: len }}
        animate={{ strokeDashoffset: seen ? len * (1 - pct) : len }} transition={{ duration: 1.4, ease: 'easeOut' }} />
      <text x={120 - r} y="136" textAnchor="middle" className="fill-[#6b7280] text-[10px]">90%</text>
      <text x={120 + r} y="136" textAnchor="middle" className="fill-[#6b7280] text-[10px]">100%</text>
      <text x="120" y="112" textAnchor="middle" className="text-[24px]" fill={NAVY}>
        <Count to={value} seen={seen} suffix="%+" />
      </text>
    </svg>
  )
}

export default function Impact() {
  const { automation: a, consolidation: m, adoption: p, accuracy: q } = impact
  return (
    <Section id="impact" kicker="01" title="Impact">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Tile delay={0} big="−98%" label={a.label} org={a.org}><TimeBars d={a} /></Tile>
        <Tile delay={0.08} big={`${m.materials}+`} label={m.label} org={m.org}><Merge d={m} /></Tile>
        <Tile delay={0.16} big={`${p.value}%`} label={`${p.label} (${p.days} days)`} org={p.org}><Ring value={p.value} caption={`${p.days}-day pilot`} /></Tile>
        <Tile delay={0.24} big={`${q.value}%+`} label={q.label} org={q.org}><Gauge value={q.value} /></Tile>
      </div>
    </Section>
  )
}
