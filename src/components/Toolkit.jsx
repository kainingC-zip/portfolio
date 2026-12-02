import { motion } from 'framer-motion'
import { toolkit } from '../content'
import { Section } from './ui'

export default function Toolkit() {
  const { places, tools } = toolkit
  return (
    <Section id="toolkit" kicker="04" title="Toolkit">
      <div className="panel overflow-x-auto">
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
