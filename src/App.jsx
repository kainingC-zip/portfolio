import Nav from './components/Nav'
import Hero from './components/Hero'
import Impact from './components/Impact'
import CaseStudy from './components/CaseStudy'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Toolkit from './components/Toolkit'
import { profile } from './content'

function Contact() {
  return (
    <section id="contact" className="bg-navy py-20 text-white sm:py-24">
      <div className="wrap flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-white/60">Contact</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">{profile.name}</h2>
          <p className="mt-3 text-white/70">Manchester, UK</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn bg-white text-navy hover:bg-navy-soft">{profile.email}</a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-white/40 hover:border-white">LinkedIn</a>}
          {profile.cv && <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download className="btn border border-white/40 hover:border-white">CV</a>}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Impact />
        <CaseStudy />
        <Timeline />
        <Projects />
        <Toolkit />
        <Contact />
      </main>
      <footer className="wrap py-6 text-xs text-muted">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
