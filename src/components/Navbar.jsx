// src/components/Navbar.jsx
import { useState, useEffect } from 'react'

const NAV_LINKS = ['About', 'Work', 'Experience', 'Contact']

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background:     scrolled ? 'rgba(8,8,20,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)'        : 'none',
        borderBottom:   scrolled ? '1px solid rgba(99,102,241,0.15)' : 'none',
      }}
    >
      {/* ── Desktop bar ── */}
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-bold text-xl tracking-tight gradient-text-sm"
          style={{ fontFamily: 'var(--font-display)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          M.Rahman
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="text-sm font-medium tracking-widest uppercase transition-colors duration-200"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-secondary)',
                  background: 'none', border: 'none', cursor: 'pointer',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#818cf8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Hire me button – desktop */}
        <button
          onClick={() => scrollTo('Contact')}
          className="hidden md:block text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200"
          style={{
            background:    'linear-gradient(135deg, #6366f1, #ec4899)',
            color:         '#fff',
            border:        'none',
            cursor:        'pointer',
            fontFamily:    'var(--font-body)',
            letterSpacing: '0.04em',
            boxShadow:     '0 0 20px rgba(99,102,241,0.3)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 35px rgba(99,102,241,0.55)')}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 0 20px rgba(99,102,241,0.3)')}
        >
          Hire Me
        </button>

        {/* Hamburger – mobile */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-[2px] rounded-sm transition-all duration-300"
              style={{
                width: 24,
                background: '#818cf8',
                transform:
                  menuOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                  : menuOpen && i === 1 ? 'scaleX(0)'
                  : menuOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)'
                  : 'none',
              }}
            />
          ))}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-5"
          style={{
            background: 'rgba(8,8,20,0.97)',
            borderTop:  '1px solid rgba(99,102,241,0.12)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left py-3 text-base font-medium transition-colors duration-200"
              style={{
                fontFamily:   'var(--font-body)',
                color:        'var(--text-secondary)',
                background:   'none',
                border:       'none',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                cursor:       'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#818cf8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
