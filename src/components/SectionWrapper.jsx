// src/components/SectionWrapper.jsx
// Reusable wrapper that fades/slides in when scrolled into view.

import { useEffect, useRef, useState } from 'react'

export default function SectionWrapper({ id, children, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.08 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className={`section-hidden ${visible ? 'section-visible' : ''} ${className}`}
      style={{
        // CHANGED: Replaced fixed '6rem 1.5rem' padding with clamp() values.
        // Vertical: scales from 3.5rem on mobile → 6rem on desktop.
        // Horizontal: scales from 1rem on mobile → 1.5rem on desktop.
        // This prevents sections from feeling over-spaced on small screens
        // and stops content from sitting too close to screen edges.
        paddingTop:    'clamp(3.5rem, 8vw, 6rem)',
        paddingBottom: 'clamp(3.5rem, 8vw, 6rem)',
        paddingLeft:   'clamp(1rem, 4vw, 1.5rem)',
        paddingRight:  'clamp(1rem, 4vw, 1.5rem)',

        // CHANGED: Added w-full so the section fills its container on all screen sizes,
        // while maxWidth + auto margins continue to constrain it on large screens.
        maxWidth:  1152,
        width:     '100%',
        margin:    '0 auto',
        position:  'relative',
        zIndex:    1,
      }}
    >
      {children}
    </section>
  )
}

/* ── Small label above section titles ── */
export function SectionLabel({ children }) {
  return (
    // CHANGED: Added mb-2 on mobile vs mb-3 on sm+ — small tightening that
    // adds up across every section on mobile.
    <p
      className="text-xs font-bold uppercase tracking-[0.2em] mb-2 sm:mb-3"
      style={{ color: '#818cf8', fontFamily: 'var(--font-body)' }}
    >
      {children}
    </p>
  )
}

/* ── Section main heading ── */
export function SectionTitle({ children }) {
  return (
    // No changes needed — fontSize already uses clamp(2rem, 5vw, 3.2rem)
    // which scales perfectly across all breakpoints.
    // CHANGED: Tightened bottom margin on mobile (mb-3 sm:mb-5) — the fixed
    // mb-5 left too much gap between the title and content on small screens.
    <h2
      className="leading-[1.1] mb-3 sm:mb-5 text-white"
      style={{
        fontFamily:    'var(--font-display)',
        fontWeight:    800,
        fontSize:      'clamp(2rem, 5vw, 3.2rem)',
        letterSpacing: '-0.04em',
      }}
    >
      {children}
    </h2>
  )
}