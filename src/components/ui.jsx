import { motion, useReducedMotion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`border-t border-line py-20 sm:py-24 ${className}`}>
      <div className="wrap">
        <Reveal className="mb-12 flex items-baseline gap-6">
          <span className="kicker">{kicker}</span>
          <h2 className="h2">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
