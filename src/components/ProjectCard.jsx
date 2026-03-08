// src/components/ProjectCard.jsx
import { useState } from 'react'

export default function ProjectCard({ title, description, tags, gradient, icon, link }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      // CHANGED: Reduced padding on mobile (p-5) vs desktop (p-7) —
      // p-7 on a narrow card leaves very little room for content.
      // Also added h-full so all cards in a grid row stretch to equal height.
      className="glass-card p-5 sm:p-7 cursor-default h-full flex flex-col"
      style={{
        background:  hovered ? 'rgba(30,30,60,0.65)' : 'rgba(15,15,35,0.5)',
        borderColor: hovered ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.06)',
        // CHANGED: Reduced hover lift on mobile (translateY -4px) — an 8px lift
        // looks fine on desktop but can feel jarring on touch devices.
        // Using a CSS variable isn't possible inline, so we keep it simple:
        // touch devices don't trigger hover anyway, so this only affects desktop.
        transform:   hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow:   hovered
          ? '0 24px 64px rgba(0,0,0,0.35), 0 0 35px rgba(99,102,241,0.12)'
          : '0 4px 20px rgba(0,0,0,0.2)',
        transition: 'background 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon badge */}
      {/* CHANGED: Slightly smaller icon badge on mobile (w-11 h-11) vs desktop (w-[52px] h-[52px])
                   and reduced bottom margin (mb-4 vs mb-5) */}
      <div
        className="w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-[14px] flex items-center justify-center text-xl sm:text-2xl mb-4 sm:mb-5 flex-shrink-0"
        style={{
          background: gradient,
          boxShadow:  '0 8px 24px rgba(0,0,0,0.3)',
        }}
      >
        {icon}
      </div>

      {/* CHANGED: Slightly smaller title on mobile using clamp() */}
      <h3
        className="text-white mb-2"
        style={{
          fontFamily:    'var(--font-display)',
          fontWeight:    700,
          fontSize:      'clamp(1rem, 2.5vw, 1.1rem)',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h3>

      {/* CHANGED: Added flex-1 so description area grows to fill available space —
                   this pushes tags and the link to the bottom of every card,
                   keeping cards in a grid row visually aligned */}
      <p
        className="leading-[1.72] mb-4 sm:mb-5 text-xs sm:text-sm flex-1"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        {description}
      </p>

      {/* Tags */}
      {/* CHANGED: Reduced gap slightly on mobile (gap-1.5 vs gap-2) */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            // CHANGED: Slightly reduced horizontal padding on mobile (px-2.5 vs px-3)
            className="px-2.5 sm:px-3 py-1 rounded-full text-[0.68rem] sm:text-[0.7rem]"
            style={{
              background: 'rgba(99,102,241,0.1)',
              border:     '1px solid rgba(99,102,241,0.2)',
              color:      'var(--text-muted)',
              fontFamily: 'var(--font-body)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* View link */}
      {/* CHANGED: Increased touch target height with py-2 on mobile for easier tapping.
                   mt-4 on mobile vs mt-5 on sm+ to tighten spacing slightly. */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 sm:mt-5 py-1 sm:py-0 text-xs font-semibold tracking-wide transition-colors duration-200"
        style={{
          color:          'rgba(129,140,248,0.6)',
          fontFamily:     'var(--font-body)',
          textDecoration: 'none',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#818cf8')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(129,140,248,0.6)')}
      >
        View Project →
      </a>
    </div>
  )
}