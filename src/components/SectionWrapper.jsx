// src/components/SectionWrapper.jsx
// Reusable wrapper that fades/slides in when scrolled into view.

import { useEffect, useRef, useState } from 'react'

export default function SectionWrapper({ id, children, className = '' }) {
  const ref      = useRef(null)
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
      style={{ padding: '6rem 1.5rem', maxWidth: 1152, margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      {children}
    </section>
  )
}

/* ── Small label above section titles ── */
export function SectionLabel({ children }) {
  return (
    <p
      className="text-xs font-bold uppercase tracking-[0.2em] mb-3"
      style={{ color: '#818cf8', fontFamily: 'var(--font-body)' }}
    >
      {children}
    </p>
  )
}

/* ── Section main heading ── */
export function SectionTitle({ children }) {
  return (
    <h2
      className="leading-[1.1] mb-5 text-white"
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
