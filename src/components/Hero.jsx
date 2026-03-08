// src/components/Hero.jsx
import { techBadges } from '../data/skills'

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex items-center"
      // CHANGED: Increased horizontal padding on mobile using clamp()
      // was fixed '0 1.5rem' — now gives slightly more breathing room on very small screens
      style={{ padding: '0 clamp(1rem, 5vw, 1.5rem)' }}
    >
      <div
        // CHANGED: Stack vertically on mobile (flex-col), side-by-side on md+.
        // Removed flex-wrap/flex-nowrap pair in favour of explicit flex-col/md:flex-row.
        // Reduced gap on mobile (gap-8) vs desktop (gap-16).
        // Added pb-24 on mobile so content doesn't sit behind the scroll indicator.
        className="hero-grid max-w-6xl mx-auto w-full pt-20 pb-24 md:pb-0 flex flex-col md:flex-row items-center gap-8 md:gap-16"
      >

        {/* ── Left: Text ── */}
        {/* CHANGED: Removed min-w-[280px] that caused overflow on very narrow screens.
                     Added w-full so it fills container when stacked on mobile.
                     Added text-center on mobile, text-left restored on md+. */}
        <div className="flex-1 w-full text-center md:text-left animate-fadeSlideUp">

          <p
            className="text-xs font-bold tracking-[0.2em] uppercase mb-4"
            style={{ color: '#818cf8', fontFamily: 'var(--font-body)' }}
          >
            👋 Hello, I'm
          </p>

          {/* Name — clamp already handles font scaling, no change needed */}
          <h1
            className="gradient-text leading-[1.05] mb-4"
            style={{
              fontFamily:    'var(--font-display)',
              fontWeight:    800,
              fontSize:      'clamp(2.2rem, 6vw, 4rem)',
              letterSpacing: '-0.04em',
            }}
          >
            Md.Mahabur Rahman
          </h1>

          {/* Subtitle — clamp already handles font scaling, no change needed */}
          <h2
            className="mb-6"
            style={{
              fontFamily:    'var(--font-display)',
              fontWeight:    700,
              fontSize:      'clamp(1.1rem, 3vw, 1.9rem)',
              color:         'var(--text-secondary)',
              letterSpacing: '-0.02em',
            }}
          >
            Front-End Developer
          </h2>

          {/* CHANGED: Removed max-w-[440px] on mobile so text uses full width when centered.
                       Restored max-w on md+. Reduced font size slightly on mobile. */}
          <p
            className="mb-8 md:mb-10 md:max-w-[440px] leading-[1.85] mx-auto md:mx-0"
            style={{
              fontFamily: 'var(--font-body)',
              color:      'var(--text-secondary)',
              fontSize:   'clamp(0.9rem, 2.5vw, 1rem)',
            }}
          >
            I craft immersive digital experiences — turning creative ideas into
            high-performance, beautiful web interfaces. Passionate about clean
            code and pixel-perfect design.
          </p>

          {/* CTA Buttons */}
          {/* CHANGED: Centered on mobile (justify-center), left-aligned on md+ */}
          <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
            {/* CHANGED: Reduced horizontal padding on mobile (px-6) vs desktop (px-8)
                         so buttons don't feel oversized on small screens */}
            <button
              onClick={() => scrollTo('work')}
              className="px-6 md:px-8 py-3 rounded-xl font-bold text-white text-sm tracking-wide transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                border:     'none',
                cursor:     'pointer',
                fontFamily: 'var(--font-body)',
                boxShadow:  '0 0 30px rgba(99,102,241,0.35)',
                letterSpacing: '0.03em',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 0 50px rgba(99,102,241,0.55)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(99,102,241,0.35)'
              }}
            >
              View My Work
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="px-6 md:px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
              style={{
                background:  'transparent',
                border:      '1.5px solid rgba(129,140,248,0.35)',
                color:       'var(--text-secondary)',
                cursor:      'pointer',
                fontFamily:  'var(--font-body)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#818cf8'
                e.currentTarget.style.color       = '#818cf8'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(129,140,248,0.35)'
                e.currentTarget.style.color       = 'var(--text-secondary)'
              }}
            >
              Contact Me
            </button>
          </div>

          {/* Tech Badges */}
          {/* CHANGED: Centered on mobile, left-aligned on md+. Reduced top margin on mobile. */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-10 justify-center md:justify-start">
            {techBadges.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background:    'rgba(99,102,241,0.1)',
                  border:        '1px solid rgba(99,102,241,0.22)',
                  color:         'var(--text-secondary)',
                  fontFamily:    'var(--font-body)',
                  letterSpacing: '0.05em',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* ── Right: Photo ── */}
        {/* CHANGED: On mobile, photo is ordered first visually (order-first md:order-last)
                     so the layout reads: photo → name → text (more natural on mobile).
                     Photo container scales down on mobile using clamp(). */}
        <div className="flex justify-center flex-shrink-0 animate-fadeSlideUp2 order-first md:order-last">
          {/* CHANGED: Fixed 300×300 replaced with clamp() so the circle scales
                       gracefully from 220px on small phones to 300px on desktop */}
          <div
            className="relative"
            style={{
              width:  'clamp(220px, 50vw, 300px)',
              height: 'clamp(220px, 50vw, 300px)',
            }}
          >

            {/* Spinning gradient ring — no change needed */}
            <div
              className="animate-spinRing absolute rounded-full"
              style={{
                inset:      -12,
                background: 'conic-gradient(from 0deg, #6366f1, #ec4899, #22d3ee, #fbbf24, #6366f1)',
                padding:    3,
              }}
            />
            {/* Ring background mask */}
            <div
              className="absolute rounded-full"
              style={{ inset: -9, background: '#080814' }}
            />

            {/* Photo area */}
            <div
              className="relative w-full h-full rounded-full overflow-hidden flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(99,102,241,0.22), rgba(236,72,153,0.18), rgba(6,182,212,0.18))',
                zIndex: 1,
              }}
            >
              <img
                src="/images/profile pic.jpeg"
                alt="Md. Rahman"
                className="w-full h-full rounded-[100%] mt-6"
              />
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.3 }}>
                <circle cx="12" cy="8" r="4" fill="#818cf8" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <p
                className="text-center px-5 mt-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  color:      'rgba(255,255,255,0.25)',
                  fontSize:   '0.68rem',
                }}
              >
                Add your photo here
              </p>
            </div>

            {/* Floating badge – Experience */}
            {/* CHANGED: Reduced negative offset on mobile (right: -20px) to prevent
                         badges from clipping outside the viewport on small screens.
                         Restored original offsets on md+ via inline media workaround
                         using clamp for right/bottom offsets. */}
            <div
              className="animate-floatB absolute glass-card px-3 py-1.5 md:px-4 md:py-2"
              style={{
                bottom:      'clamp(-8px, -2vw, -10px)',
                right:       'clamp(-18px, -4vw, -35px)',
                borderColor: 'rgba(99,102,241,0.3)',
                borderRadius: 14,
              }}
            >
              <p className="m-0 font-bold text-base md:text-lg" style={{ fontFamily: 'var(--font-display)', color: '#818cf8' }}>2+ yrs</p>
              <p className="m-0 text-[0.65rem] md:text-[0.68rem]" style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>Experience</p>
            </div>

            {/* Floating badge – Projects */}
            {/* CHANGED: Same clamp treatment for left offset to prevent viewport bleed */}
            <div
              className="animate-floatA absolute glass-card px-3 py-1.5 md:px-4 md:py-2"
              style={{
                top:         10,
                left:        'clamp(-25px, -5vw, -45px)',
                borderColor: 'rgba(236,72,153,0.3)',
                borderRadius: 14,
              }}
            >
              <p className="m-0 font-bold text-base md:text-lg" style={{ fontFamily: 'var(--font-display)', color: '#ec4899' }}>20+</p>
              <p className="m-0 text-[0.65rem] md:text-[0.68rem]" style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>Projects</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — no changes needed, already uses absolute + translate-x */}
      <div className="animate-scroll-bounce absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span
          className="text-[0.65rem] uppercase tracking-[0.2em]"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-10"
          style={{ background: 'linear-gradient(to bottom, rgba(99,102,241,0.6), transparent)' }}
        />
      </div>
    </section>
  )
}