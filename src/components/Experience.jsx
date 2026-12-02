import { experience } from '../content'
import { Reveal, SectionHeader } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Experience" title={<>Where I've <em>shipped</em> things</>}>
          Semiconductors, e-commerce and manufacturing — each time starting from the process, not the tool.
        </SectionHeader>

        <ol className="relative">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 0.05} className="group grid gap-6 border-t border-black/10 py-10 md:grid-cols-[220px_1fr] md:gap-12 dark:border-white/10">
              <div>
                <p className="font-mono text-xs text-slate-500">{job.period}</p>
                <p className="mt-2 text-xs text-slate-500">{job.place}</p>
              </div>
              <div>
                <h3 className="font-display text-3xl text-ink dark:text-white">{job.company}</h3>
                <p className="mt-1 text-sm font-medium text-accent dark:text-glow">{job.role}</p>
                <p className="mt-5 max-w-2xl text-lg leading-snug text-ink dark:text-slate-200">{job.summary}</p>
                <ul className="mt-5 max-w-2xl space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent dark:bg-glow" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {job.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
