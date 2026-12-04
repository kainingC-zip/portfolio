import { motion } from 'framer-motion'
import { toolkit } from '../content'
import { Section } from './ui'

export default function Toolkit() {
  const { places, tools } = toolkit
  return (
    <Section id="toolkit" kicker="05" title="Toolkit">
      {/* phones: list with tags */}
      <ul className="panel divide-y divide-line md:hidden">
        {tools.map((t) => (
          <li key={t.name} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-5 py-3">
            <span className="text-[16px]">{t.name}</span>
            <span className="flex flex-wrap gap-1.5">
              {places.filter((_, i) => t.used[i]).map((p) => (
                <span key={p} className="bg-navy-soft px-2 py-0.5 text-xs text-navy">{p}</span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      {/* tablet/desktop: matrix */}
      <div className="panel hidden overflow-x-auto md:block">
        <table className="w-full min-w-[520px] border-collapse text-[15px]">
          <thead>
            <tr className="border-b border-line">
              <th className="px-6 py-4 text-left font-normal text-muted">Tool / method</th>
              {places.map((p) => (
                <th key={p} className="px-4 py-4 text-center text-xs font-normal tracking-[0.15em] uppercase text-muted">{p}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((t, r) => (
              <tr key={t.name} className="border-b border-line last:border-0">
                <td className="px-6 py-3.5">{t.name}</td>
                {t.used.map((u, c) => (
                  <td key={c} className="px-4 py-3.5 text-center">
                    {u ? (
                      <motion.span
                        className="inline-block h-3 w-3 rounded-full bg-navy"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.04 * (r + c), type: 'spring', stiffness: 300, damping: 18 }}
                        aria-label="used"
                      />
                    ) : (
                      <span className="inline-block h-1 w-1 rounded-full bg-line" aria-hidden />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
