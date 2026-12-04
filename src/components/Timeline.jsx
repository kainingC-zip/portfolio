import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { timeline } from '../content'
import { Section } from './ui'

export default function Timeline() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-80px' })
  const { start, end, rows } = timeline
  const span = end - start
  const pos = (y) => `${((y - start) / span) * 100}%`
  const years = []
  for (let y = Math.ceil(start); y <= Math.floor(end); y++) years.push(y)

  return (
    <Section id="timeline" kicker="03" title="Timeline">
      <div ref={ref} className="panel p-6 sm:p-8">
        <div className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-3 sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-x-8">
          {/* year axis */}
          <div />
          <div className="relative mb-4 h-5 text-xs text-muted">
            {years.map((y) => (
              <span key={y} className="absolute -translate-x-1/2" style={{ left: pos(y) }}>
                <span className="sm:hidden">'{String(y).slice(2)}</span>
                <span className="hidden sm:inline">{y}</span>
              </span>
            ))}
          </div>

          {rows.map((r, i) => (
            <div key={r.label} className="contents">
              <div className="border-t border-line py-3">
                <div className="truncate text-[15px]">{r.label}</div>
                <div className="truncate text-xs text-muted">{r.sub}</div>
              </div>
              <div className="relative border-t border-line">
                {years.map((y) => (
                  <span key={y} className="absolute inset-y-0 w-px bg-line/70" style={{ left: pos(y) }} />
                ))}
                <motion.div
                  className={`absolute top-1/2 h-4 -translate-y-1/2 ${r.kind === 'edu' ? 'bg-navy-soft border border-navy/40' : 'bg-navy'}`}
                  style={{ left: pos(r.from), originX: 0 }}
                  initial={{ width: 0 }}
                  animate={{ width: seen ? `${((r.to - r.from) / span) * 100}%` : 0 }}
                  transition={{ duration: 0.9, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex gap-6 text-xs text-muted">
          <span className="flex items-center gap-2"><span className="inline-block h-3 w-5 bg-navy" /> Experience</span>
          <span className="flex items-center gap-2"><span className="inline-block h-3 w-5 border border-navy/40 bg-navy-soft" /> Education</span>
        </div>
      </div>
    </Section>
  )
}
