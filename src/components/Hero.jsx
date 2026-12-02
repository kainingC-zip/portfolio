import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../content'

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="top" className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p {...fade(0)} className="kicker mb-6">{profile.title}</motion.p>
          <motion.h1 {...fade(0.1)} className="text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.95] tracking-tight">
            {profile.name}
          </motion.h1>
          <motion.div {...fade(0.2)} className="mt-8 h-px w-24 bg-navy" />
          <motion.p {...fade(0.25)} className="mt-8 max-w-lg text-xl leading-relaxed text-muted">
            {profile.line}
          </motion.p>
          <motion.div {...fade(0.35)} className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="btn bg-navy text-white hover:bg-ink">View work</a>
            <a href={`mailto:${profile.email}`} className="btn border border-ink/20 hover:border-ink">Contact</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-ink/20 hover:border-ink">LinkedIn</a>}
            {profile.cv && <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download className="btn border border-ink/20 hover:border-ink">CV</a>}
          </motion.div>
        </div>

        <motion.div {...fade(0.3)} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -right-4 -bottom-4 h-full w-full border border-navy/30" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden bg-navy-soft">
            {profile.photo ? (
              <img src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} className="h-full w-full object-cover grayscale-[15%]" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-8xl italic text-navy/70">KC</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
