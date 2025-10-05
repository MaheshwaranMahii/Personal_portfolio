import { useState } from 'react'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'internships', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="glass border-b border-cyan-500/20">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button onClick={() => scrollTo('home')} className="text-lg font-semibold tracking-wide">
            <span className="text-neon-green">{`<`}</span>
            Maheshwaran
            <span className="text-neon-blue">{`/>`}</span>
          </button>
          <div className="hidden md:flex gap-6">
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className="text-sm hover:text-neon-green transition-colors"
              >
                {s.label}
              </button>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setOpen(v => !v)} aria-label="Toggle Menu">
            <div className="w-6 h-0.5 bg-foreground mb-1" />
            <div className="w-6 h-0.5 bg-foreground mb-1" />
            <div className="w-6 h-0.5 bg-foreground" />
          </button>
        </nav>
        {open && (
          <div className="md:hidden px-4 pb-4 flex flex-col gap-3">
            {sections.map(s => (
              <button key={s.id} onClick={() => scrollTo(s.id)} className="text-left py-2 border-b border-white/5">
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}




