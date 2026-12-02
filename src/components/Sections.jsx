import { ArrowUpRight, Mail, Linkedin, Github, Download } from 'lucide-react'
import { profile, skills, education, recognition, volunteering } from '../content'
import { Reveal, SectionHeader } from './ui'

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Toolkit" title={<>Analytics meets <em>operations</em></>} />
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.06} className="card p-7">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl text-ink dark:text-white">{s.group}</h3>
                <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-lg bg-black/[0.04] px-3 py-1.5 text-sm text-slate-700 dark:bg-white/[0.06] dark:text-slate-300">{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="border-t border-black/5 py-24 sm:py-32 dark:border-white/5">
      <div className="container-x grid gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeader eyebrow="Education" title="Economics, then operations" />
          <div className="space-y-5">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.06} className="card p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl text-ink dark:text-white">{e.school}</h3>
                  <span className="font-mono text-xs text-slate-500">{e.period}</span>
                </div>
                <p className="mt-1 font-medium text-accent dark:text-glow">{e.degree}</p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{e.detail}</p>
                <p className="mt-1 text-xs text-slate-500">{e.place}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader eyebrow="Recognition" title="Awards & community" />
          <div className="space-y-4">
            {recognition.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06} className="flex gap-5 border-b border-black/10 pb-5 dark:border-white/10">
                <span className="font-display text-5xl italic leading-none text-accent dark:text-glow">{r.rank}</span>
                <div>
                  <h3 className="font-medium text-ink dark:text-white">{r.title} {r.year && <span className="text-slate-400">· {r.year}</span>}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{r.detail}</p>
                </div>
              </Reveal>
            ))}
            {volunteering.map((v) => (
              <Reveal key={v.title} className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-4 text-sm dark:border-white/10">
                <div>
                  <p className="font-medium text-ink dark:text-white">{v.title}</p>
                  <p className="text-slate-500">{v.org}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-500">{v.period}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-24 text-white sm:py-32 dark:bg-white/[0.04]">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/40 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="eyebrow !text-glow mb-6">Let's talk</p>
          <h2 className="font-display text-5xl leading-[1] sm:text-7xl">
            Got a supply chain that <em className="text-glow">needs untangling?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-slate-300">
            I'm looking for 2027 graduate and internship opportunities in operations, supply chain planning and digital operations — in the UK and beyond.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn bg-white text-ink hover:bg-glow">
              <Mail size={16} /> {profile.email}
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-white/20 hover:border-white">
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            )}
            {profile.cv && (
              <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download className="btn border border-white/20 hover:border-white">
                <Download size={16} /> CV
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="container-x flex flex-col items-center justify-between gap-3 py-8 text-xs text-slate-500 sm:flex-row">
      <p>© {new Date().getFullYear()} Kai-Ning (Kelly) Chuang · Manchester, UK</p>
      <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink dark:hover:text-white">
        <Github size={14} /> Built with React, Tailwind &amp; Framer Motion
      </a>
    </footer>
  )
}
