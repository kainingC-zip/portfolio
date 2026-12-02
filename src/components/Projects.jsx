import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../content'
import { SectionHeader } from './ui'
import ProjectVisual from './ProjectVisual'

export default function Projects() {
  const cats = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const [active, setActive] = useState('All')
  const shown = projects.filter((p) => active === 'All' || p.category === active)

  return (
    <section id="projects" className="border-y border-black/5 bg-white/50 py-24 sm:py-32 dark:border-white/5 dark:bg-white/[0.015]">
      <div className="container-x">
        <SectionHeader eyebrow="Selected projects" title={<>Problem → tool → <em>result</em></>}>
          Every project starts with an operational pain point and ends with something people actually use.
        </SectionHeader>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                active === c
                  ? 'bg-ink text-white dark:bg-white dark:text-ink'
                  : 'border border-black/10 text-slate-600 hover:border-ink dark:border-white/10 dark:text-slate-400 dark:hover:border-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className={`card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/5 ${
                  p.featured && active === 'All' ? 'lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                <div className={`relative grain bg-gradient-to-br from-accent-soft/70 to-transparent p-4 dark:from-glow/10 ${
                  p.featured && active === 'All' ? 'aspect-[16/10] lg:aspect-auto lg:w-1/2' : 'aspect-[16/9]'
                }`}>
                  <span className="absolute left-4 top-4 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-accent backdrop-blur dark:bg-ink/70 dark:text-glow">
                    {p.category}
                  </span>
                  <div className="h-full pt-6 transition duration-500 group-hover:scale-[1.03]">
                    <ProjectVisual kind={p.visual} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-slate-500">{p.org}</p>
                  <h3 className="mt-1 font-display text-2xl leading-tight text-ink dark:text-white">{p.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400">Problem</dt>
                      <dd className="text-slate-600 dark:text-slate-400">{p.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-accent dark:text-glow">Result</dt>
                      <dd className="text-ink dark:text-slate-200">{p.outcome}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                  </div>
                  {p.link && (
                    <div className="mt-auto pt-6">
                      <a href={p.link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent dark:text-white dark:decoration-glow/40">
                        {p.link.label} <ArrowUpRight size={14} />
                      </a>
                      {p.note && <p className="mt-1.5 text-[11px] text-slate-500">{p.note}</p>}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
