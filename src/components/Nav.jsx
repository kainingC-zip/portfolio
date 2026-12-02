import { useEffect, useState } from 'react'
import { Moon, Sun, Menu, X, Download } from 'lucide-react'
import { profile } from '../content'

const links = [
  ['Work', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch {}
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-black/5 bg-paper/80 backdrop-blur-xl dark:border-white/5 dark:bg-ink/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-2xl italic tracking-tight" aria-label="Back to top">
          Kelly Chuang<span className="text-accent dark:text-glow">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-slate-600 transition hover:text-ink dark:text-slate-400 dark:hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 transition hover:border-ink dark:border-white/10 dark:hover:border-white"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {profile.cv && (
            <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download className="btn btn-primary hidden !py-2 sm:inline-flex">
              <Download size={14} /> CV
            </a>
          )}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 md:hidden dark:border-white/10"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="container-x flex flex-col gap-1 pb-5 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 font-display text-2xl">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
