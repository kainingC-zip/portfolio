import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../content'

function Photo({ className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-navy-soft ${className}`}>
      {profile.photo ? (
        <img src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} className="h-full w-full object-cover object-top" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="italic text-navy/60" style={{ fontSize: 'clamp(1.75rem, 6vw, 5rem)' }}>KC</span>
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="top" className="pt-24 pb-14 sm:pt-32 sm:pb-20">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_17rem] md:items-start lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="min-w-0">
          <motion.p {...fade(0)} className="kicker">{profile.title} · {profile.location}</motion.p>

          {/* name (+ small photo on phones) */}
          <motion.div {...fade(0.08)} className="mt-4 flex items-center justify-between gap-4">
            <h1 className="text-[2.6rem] leading-[1] tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
            <Photo className="h-24 w-20 shrink-0 md:hidden" />
          </motion.div>

          <motion.p {...fade(0.16)} className="mt-5 max-w-xl text-lg leading-snug text-muted sm:text-xl">
            {profile.pitch}
          </motion.p>

          {/* at-a-glance facts */}
          <motion.dl {...fade(0.24)} className="mt-7 grid grid-cols-2 border-t border-line">
            {profile.facts.map(([k, main, sub], i) => (
              <div key={k} className={`border-b border-line py-3 sm:py-4 ${i % 2 ? 'pl-3 sm:pl-6' : 'border-r pr-3 sm:pr-6'}`}>
                <dt className="text-[11px] tracking-[0.22em] uppercase text-navy">{k}</dt>
                <dd className="mt-1 text-[15px] leading-snug sm:text-[17px]">{main}</dd>
                <dd className="mt-0.5 text-xs leading-snug text-muted sm:text-sm">{sub}</dd>
              </div>
            ))}
          </motion.dl>

          {/* headline numbers */}
          <motion.div {...fade(0.32)} className="mt-6 grid grid-cols-3 gap-3">
            {profile.headline.map(([n, l]) => (
              <div key={n} className="border-l-2 border-navy pl-3">
                <div className="text-2xl leading-none text-navy sm:text-3xl">{n}</div>
                <div className="mt-1 text-xs leading-snug text-muted sm:text-sm">{l}</div>
              </div>
            ))}
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap gap-3">
            <a href="#case" className="btn bg-navy text-white hover:bg-ink">See the case study</a>
            <a href={`mailto:${profile.email}`} className="btn border border-ink/20 hover:border-ink">Email</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-ink/20 hover:border-ink">LinkedIn</a>}
            {profile.cv && <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download className="btn border border-ink/20 hover:border-ink">CV</a>}
          </motion.div>
        </div>

        {/* large photo on tablet/desktop */}
        <motion.div {...fade(0.2)} className="relative hidden md:block">
          <div className="absolute -right-3 -bottom-3 h-full w-full border border-navy/30" aria-hidden />
          <Photo className="relative aspect-[4/5] w-full" />
        </motion.div>
      </div>
    </section>
  )
}
