import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Mail, MapPin, Download, Linkedin } from 'lucide-react'
import { profile, metrics } from '../content'
import { Reveal } from './ui'

export default function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="grain pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-glow/25 blur-3xl dark:bg-accent/25" />

      <div className="container-x relative">
        <Reveal className="mb-8 flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft/60 px-3 py-1 font-medium text-accent dark:border-glow/20 dark:bg-glow/10 dark:text-glow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
            </span>
            {profile.status}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500"><MapPin size={12} /> {profile.location}</span>
        </Reveal>

        <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-[-0.02em] text-ink dark:text-white">
          {profile.headline.map((line, i) => (
            <motion.span
              key={i}
              className={`block ${i === 1 ? 'italic text-accent dark:text-glow' : ''}`}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <Reveal delay={0.35}>
            <p className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              <strong className="font-semibold text-ink dark:text-white">{profile.fullName}.</strong> {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary">
                See my work <ArrowDownRight size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                <Mail size={16} /> Email me
              </a>
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Linkedin size={16} /> LinkedIn
                </a>
              )}
              {profile.cv && (
                <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download className="btn btn-ghost">
                  <Download size={16} /> Download CV
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.5} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/[0.07] bg-black/[0.07] dark:border-white/[0.08] dark:bg-white/[0.08]">
            {metrics.map((m) => (
              <div key={m.value} className="bg-paper p-5 dark:bg-ink">
                <div className="font-display text-4xl text-ink dark:text-white">{m.value}</div>
                <div className="mt-1 text-[13px] leading-snug text-slate-600 dark:text-slate-400">{m.label}</div>
                <div className="mt-3 text-[10px] font-semibold tracking-[0.16em] uppercase text-accent dark:text-glow">{m.where}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
