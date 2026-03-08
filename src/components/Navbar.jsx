// src/components/Navbar.jsx
import { useState, useEffect } from 'react'

const NAV_LINKS = ['About', 'Work', 'Experience', 'Contact']

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  // CHANGED: Track active section for highlighted nav link
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // CHANGED: Close mobile menu on resize to md+ so it doesn't stay open
  // when user rotates device or resizes browser window
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // CHANGED: Lock body scroll when mobile menu is open so the page
  // doesn't scroll behind the overlay
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActiveLink(id)
    setMenuOpen(false)
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      // CHANGED: Added transition-all duration-500 via style for smoother
      // background/border fade on scroll; was missing the transition property
      style={{
        background:     scrolled ? 'rgba(8,8,20,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)'        : 'none',
        borderBottom:   scrolled ? '1px solid rgba(99,102,241,0.15)' : '1px solid transparent',
        transition:     'background 0.5s ease, backdrop-filter 0.5s ease, border-color 0.5s ease',
      }}
    >
      {/* ── Desktop bar ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[64px] md:h-[70px] flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveLink('') }}
          className="font-bold text-lg md:text-xl tracking-tight gradient-text-sm"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'none',
            border:     'none',
            cursor:     'pointer',
            // CHANGED: Smooth color transition on logo hover
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          M.Rahman
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10 list-none m-0 p-0">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="relative text-sm font-medium tracking-widest uppercase"
                style={{
                  fontFamily:  'var(--font-body)',
                  color:       activeLink === link ? '#818cf8' : 'var(--text-secondary)',
                  background:  'none',
                  border:      'none',
                  cursor:      'pointer',
                  padding:     '4px 0',
                  // CHANGED: Smooth color transition on nav links
                  transition:  'color 0.25s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#818cf8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = activeLink === link ? '#818cf8' : 'var(--text-secondary)')}
              >
                {link}
                {/* CHANGED: Animated underline indicator for active/hover state */}
                <span
                  style={{
                    position:        'absolute',
                    bottom:          0,
                    left:            0,
                    width:           activeLink === link ? '100%' : '0%',
                    height:          '1.5px',
                    background:      'linear-gradient(90deg, #6366f1, #ec4899)',
                    borderRadius:    '2px',
                    transition:      'width 0.3s ease',
                    display:         'block',
                  }}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Hire me button – desktop */}
        <button
          onClick={() => scrollTo('Contact')}
          className="hidden md:block text-sm font-semibold px-5 py-2 rounded-full"
          style={{
            background:    'linear-gradient(135deg, #6366f1, #ec4899)',
            color:         '#fff',
            border:        'none',
            cursor:        'pointer',
            fontFamily:    'var(--font-body)',
            letterSpacing: '0.04em',
            boxShadow:     '0 0 20px rgba(99,102,241,0.3)',
            // CHANGED: Smooth box-shadow + transform transition on Hire Me button
            transition:    'box-shadow 0.25s ease, transform 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 0 35px rgba(99,102,241,0.55)'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 0 20px rgba(99,102,241,0.3)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Hire Me
        </button>

        {/* Hamburger – mobile */}
        {/* CHANGED: Slightly larger tap area (p-2) for better touch usability */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block rounded-sm"
              style={{
                width:      24,
                height:     2,
                background: '#818cf8',
                // CHANGED: All three bars now animate smoothly via transition
                transition: 'transform 0.35s cubic-bezier(0.23,1,0.32,1), opacity 0.25s ease, width 0.25s ease',
                transformOrigin: 'center',
                transform:
                  menuOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                  : menuOpen && i === 1 ? 'scaleX(0)'
                  : menuOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {/* CHANGED: Replaced hard show/hide with CSS max-height + opacity transition
                   for a smooth slide-down/fade-in open and slide-up/fade-out close.
                   No more jarring instant appearance. */}
      <div
        className="md:hidden overflow-hidden"
        style={{
          maxHeight:  menuOpen ? '400px' : '0px',
          opacity:    menuOpen ? 1 : 0,
          transition: 'max-height 0.4s cubic-bezier(0.23,1,0.32,1), opacity 0.3s ease',
          background: 'rgba(8,8,20,0.97)',
          borderTop:  menuOpen ? '1px solid rgba(99,102,241,0.12)' : '1px solid transparent',
        }}
      >
        {/* CHANGED: Added pt-2 pb-6 for breathing room inside the mobile menu */}
        <div className="px-6 pt-2 pb-6">
          {NAV_LINKS.map((link, i) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left py-3.5 text-base font-medium"
              style={{
                fontFamily:   'var(--font-body)',
                color:        activeLink === link ? '#818cf8' : 'var(--text-secondary)',
                background:   'none',
                border:       'none',
                borderBottom: i < NAV_LINKS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                cursor:       'pointer',
                // CHANGED: Smooth color + transform transition on mobile menu items
                transition:   'color 0.2s ease, transform 0.2s ease',
                // CHANGED: Staggered slide-in for each item when menu opens
                transform:    menuOpen ? 'translateX(0)' : 'translateX(-10px)',
                transitionDelay: menuOpen ? `${i * 0.06}s` : '0s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color     = '#818cf8'
                e.currentTarget.style.transform = 'translateX(6px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color     = activeLink === link ? '#818cf8' : 'var(--text-secondary)'
                e.currentTarget.style.transform = 'translateX(0)'
              }}
            >
              {/* CHANGED: Added arrow indicator for active link in mobile menu */}
              <span style={{ marginRight: 8, opacity: activeLink === link ? 1 : 0, transition: 'opacity 0.2s' }}>→</span>
              {link}
            </button>
          ))}

          {/* CHANGED: Added Hire Me button inside mobile menu so it's accessible on mobile too */}
          <button
            onClick={() => scrollTo('Contact')}
            className="mt-5 w-full py-3 rounded-xl font-bold text-white text-sm tracking-wide"
            style={{
              background:    'linear-gradient(135deg, #6366f1, #ec4899)',
              border:        'none',
              cursor:        'pointer',
              fontFamily:    'var(--font-body)',
              letterSpacing: '0.04em',
              boxShadow:     '0 0 20px rgba(99,102,241,0.3)',
              transition:    'opacity 0.2s ease, transform 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity   = '0.9'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity   = '1'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Hire Me ✨
          </button>
        </div>
      </div>
    </nav>
  )
}