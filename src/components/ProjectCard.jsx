// src/components/ProjectCard.jsx
import { useState } from 'react'

export default function ProjectCard({ title, description, tags, gradient, icon, link }) {
  const [hovered, setHovered] = useState(false)

  return (
    
<div
  className="glass-card p-7 cursor-default"
  style={{
    background:  hovered ? 'rgba(30,30,60,0.65)' : 'rgba(15,15,35,0.5)',
    borderColor: hovered ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.06)',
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
      <div
        className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-2xl mb-5"
        style={{
          background: gradient,
          boxShadow:  '0 8px 24px rgba(0,0,0,0.3)',
        }}
      >
        {icon}
      </div>

      <h3
        className="text-white mb-2"
        style={{
          fontFamily:    'var(--font-display)',
          fontWeight:    700,
          fontSize:      '1.1rem',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h3>

      <p
        className="leading-[1.72] mb-5 text-sm"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full text-[0.7rem]"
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
      <a
        href={link}
        className="inline-block mt-5 text-xs font-semibold tracking-wide transition-colors duration-200"
        style={{
          color:      'rgba(129,140,248,0.6)',
          fontFamily: 'var(--font-body)',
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
