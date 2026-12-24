import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <span
          onClick={() => scrollTo('hero')}
          className="text-white text-sm font-semibold tracking-tight cursor-pointer"
        >
          Visualmotionco
        </span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {[['Work', 'work'], ['About', 'about'], ['Contact', 'contact']].map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-white/70 hover:text-white text-sm transition-colors"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mobile */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {[['Work', 'work'], ['About', 'about'], ['Contact', 'contact']].map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)} className="text-white/70 text-sm text-left">
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
