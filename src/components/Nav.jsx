import { useEffect, useState } from 'react'
import { profile } from '../content'

const links = [
  ['Impact', '#impact'],
  ['Case study', '#case'],
  ['Timeline', '#timeline'],
  ['Work', '#work'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? 'border-b border-line bg-paper/90 backdrop-blur' : ''}`}>
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-lg tracking-wide">{profile.name}</a>
        <div className="flex gap-5 text-[15px] text-muted sm:gap-8">
          {links.map(([l, h]) => (
            <a key={h} href={h} className={`hover:text-ink ${h === '#timeline' || h === '#impact' || h === '#case' ? 'hidden sm:inline' : ''}`}>{l}</a>
          ))}
        </div>
      </nav>
    </header>
  )
}
