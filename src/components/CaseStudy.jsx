import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { caseStudy as cs } from '../content'
import { Section, Reveal } from './ui'

const NAVY = '#1f3a5f'
const BAND_FILL = { Critical: '#f3dedb', High: '#f6ecd6', Medium: '#eef1f5', Low: '#ffffff' }
const BAND_TEXT = { Critical: '#9b3d35', High: '#8a6a1f', Medium: '#4b5f78', Low: '#6b7280' }

function useNarrow() {
  const q = '(max-width: 639px)'
  const [n, setN] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setN(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return n
}

function WosChart({ s, narrow }) {
  // Narrow screens get a compact canvas (larger text, band legend moved below the chart)
  const W = narrow ? 340 : 640, H = narrow ? 230 : 300
  const L = narrow ? 26 : 44, R = narrow ? 8 : 92, T = 12, B = 28
  const fs = narrow ? 12 : 11
  const yMin = -4, yMax = 12
  const x = (i) => L + (i * (W - L - R)) / (cs.weeks.length - 1)
  const y = (v) => T + ((yMax - v) / (yMax - yMin)) * (H - T - B)
  const d = s.wos.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ')

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-w-full" role="img"
      aria-label={`${s.name}: weeks of supply over eight weeks, ${s.verdict.toLowerCase()}`}>
      {cs.bands.map((b) => (
        <g key={b.name}>
          <rect x={L} y={y(b.to)} width={W - L - R} height={y(b.from) - y(b.to)} fill={BAND_FILL[b.name]} />
          {!narrow && (
            <>
              <text x={W - R + 10} y={(y(b.to) + y(b.from)) / 2 - 2} fontSize="12" fill={BAND_TEXT[b.name]}>{b.name}</text>
              <text x={W - R + 10} y={(y(b.to) + y(b.from)) / 2 + 12} fontSize="10" fill="#9ca3af">{b.rule}</text>
            </>
          )}
        </g>
      ))}
      {[-4, 0, 4, 8, 12].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={v === 0 ? '#9b3d35' : '#e3e1da'} strokeWidth={v === 0 ? 1 : 0.8} strokeDasharray={v === 0 ? '4 3' : ''} />
          <text x={L - 6} y={y(v) + 4} textAnchor="end" fontSize={fs} fill="#6b7280">{v}</text>
        </g>
      ))}
      {cs.weeks.map((w, i) => (
        <text key={w} x={x(i)} y={H - 8} textAnchor="middle" fontSize={fs} fill="#6b7280">{narrow ? w.slice(1) : w}</text>
      ))}
      {!narrow && <text x="12" y={T + 4} fontSize="10" fill="#9ca3af">WoS</text>}

      <motion.path d={d} fill="none" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round"
        initial={false} animate={{ d }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
      {s.wos.map((v, i) => (
        <motion.circle key={i} r={narrow ? 4 : 4.5} fill="white" stroke={v < 0 ? '#9b3d35' : NAVY} strokeWidth="2"
          initial={false} animate={{ cx: x(i), cy: y(v) }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
      ))}
    </svg>
  )
}

function BandLegend() {
  return (
    <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
      {cs.bands.map((b) => (
        <span key={b.name} className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 border border-line" style={{ background: BAND_FILL[b.name] }} />
          <span style={{ color: BAND_TEXT[b.name] }}>{b.name}</span>
          <span className="text-muted">{b.rule}</span>
        </span>
      ))}
    </div>
  )
}

export default function CaseStudy() {
  const [active, setActive] = useState(0)
  const narrow = useNarrow()
  const s = cs.scenarios[active]

  return (
    <Section id="case" kicker="02" title="Case study">
      <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-end">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-muted">{cs.org}</p>
          <h3 className="mt-3 text-4xl tracking-tight sm:text-5xl">{cs.title}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{cs.summary}</p>
        </div>
        <div className="grid min-w-0 grid-cols-1 border-y border-line sm:grid-cols-3">
          {cs.questions.map(([k, q], i) => (
            <div key={k} className={`grid grid-cols-[2rem_7rem_1fr] items-baseline py-3 sm:block sm:py-5 sm:pr-4 ${i ? 'border-t border-line sm:border-t-0 sm:border-l sm:pl-4' : ''}`}>
              <div className="text-sm text-navy">0{i + 1}</div>
              <div className="text-lg sm:mt-1 sm:text-xl">{k}</div>
              <div className="mt-1 text-sm leading-snug text-muted">{q}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Interactive WoS chart */}
      <Reveal delay={0.1} className="panel mt-12 grid grid-cols-1 overflow-hidden lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="flex flex-row border-b border-line lg:flex-col lg:border-r lg:border-b-0" role="tablist" aria-label="Scenario">
          {cs.scenarios.map((sc, i) => (
            <button key={sc.name} role="tab" aria-selected={active === i} onClick={() => setActive(i)}
              className={`flex-1 border-line px-3 py-3 text-left sm:p-4 transition lg:flex-none lg:border-b lg:p-6 ${i ? 'border-l lg:border-l-0' : ''} ${
                active === i ? 'bg-navy text-white' : 'hover:bg-navy-soft'}`}>
              <div className={`text-[10px] tracking-[0.18em] uppercase sm:text-xs ${active === i ? 'text-white/70' : 'text-muted'}`}>{sc.name}</div>
              <div className="mt-1 text-[15px] leading-tight sm:text-lg">{sc.verdict}</div>
            </button>
          ))}
          <p className="hidden p-6 text-xs leading-relaxed text-muted lg:block">
            Same material, three plants. Weeks of Supply decides which story needs action.
          </p>
        </div>
        <div className="min-w-0 p-5 sm:p-8">
          <p className="mb-2 text-xs text-muted sm:hidden">Weeks of Supply by week</p>
          <WosChart s={s} narrow={narrow} />
          {narrow && <BandLegend />}
          <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}>
                <p className="text-[17px]">{s.note}</p>
                <p className="mt-2 text-[15px] text-navy"><span className="text-xs tracking-[0.18em] uppercase">Action&nbsp;&nbsp;</span>{s.action}</p>
              </motion.div>
            </AnimatePresence>
            <span className="text-xs italic text-muted">Illustrative data</span>
          </div>
        </div>
      </Reveal>

      {/* Approach */}
      <Reveal delay={0.1} className="mt-14">
        <ol className="relative grid grid-cols-5">
          <span className="absolute top-[11px] right-[10%] left-[10%] h-px bg-line" aria-hidden />
          {cs.steps.map((st, i) => (
            <li key={st} className="relative flex flex-col items-center text-center">
              <motion.span className="z-10 grid h-6 w-6 place-items-center rounded-full bg-navy text-xs text-white"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.12 * i, type: 'spring', stiffness: 260, damping: 18 }}>
                {i + 1}
              </motion.span>
              <span className="mt-3 text-[11px] tracking-tight sm:text-lg sm:tracking-normal">{st}</span>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* How a supply manager uses it + challenge */}
      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="panel p-6 sm:p-8">
          <p className="text-xs tracking-[0.2em] uppercase text-muted">How a supply manager uses it</p>
          <ol className="mt-6 space-y-4">
            {cs.drill.map((d, i) => (
              <li key={d.step} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3">
                <span className="text-sm text-navy">{i + 1}</span>
                <div>
                  <div className="relative h-9 bg-[#f4f3ef]">
                    <motion.div className="absolute inset-y-0 left-0 bg-navy" style={{ opacity: 0.14 + i * 0.12 }}
                      initial={{ width: 0 }} whileInView={{ width: `${d.w}%` }} viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }} />
                    <span className="absolute inset-y-0 left-3 flex items-center text-[15px] text-ink">
                      <span className="px-1">{d.step}</span>
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-muted">{d.hint}</div>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col border-l-2 border-navy bg-white p-6 sm:p-8">
          <p className="text-xs tracking-[0.2em] uppercase text-muted">Challenge</p>
          <h4 className="mt-3 text-2xl leading-snug">{cs.challenge.title}</h4>
          <p className="mt-3 leading-relaxed text-muted">{cs.challenge.text}</p>
        </Reveal>
      </div>

      <Reveal className="mt-14 flex flex-col justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
        <p className="max-w-2xl text-xl leading-relaxed">{cs.outcome}</p>
        <a href={cs.link.href} target="_blank" rel="noreferrer" className="btn shrink-0 border border-ink/20 hover:border-ink">
          {cs.link.label} →
        </a>
      </Reveal>
    </Section>
  )
}
