import { projects } from '../content'
import { Section, Reveal } from './ui'
import ProjectVisual from './ProjectVisual'

export default function Projects() {
  return (
    <Section id="work" kicker="04" title="Selected work">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08} className="panel group flex min-w-0 flex-col overflow-hidden">
            <div className="border-b border-line bg-[#f4f3ef] p-5 sm:p-6">
              <div className="transition duration-500 group-hover:scale-[1.02]">
                <ProjectVisual kind={p.visual} />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <div className="text-xs tracking-[0.2em] uppercase text-muted">{p.org}</div>
              <h3 className="mt-2 text-2xl">{p.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{p.text}</p>
              {p.link && (
                <a href={p.link.href} target="_blank" rel="noreferrer" className="mt-auto self-start pt-5 text-[15px] text-navy underline underline-offset-4 hover:text-ink">
                  {p.link.label} →
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
