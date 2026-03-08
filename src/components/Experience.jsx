// src/components/Experience.jsx
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'
import { experiences } from '../data/experience'

function TimelineCard({ role, company, period, description, color, shadow, index }) {
  return (
    // CHANGED: Reduced pl-16 (64px) to pl-12 on mobile — the dot sits at left:16px
    // so pl-16 was fine on desktop but felt too indented on small screens.
    // Also reduced gap-8 to gap-4 on mobile for tighter horizontal spacing.
    <div
      className="flex gap-4 md:gap-8 relative pl-12 md:pl-16"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Dot */}
      {/* CHANGED: Slightly smaller dot on mobile (w-3.5 h-3.5) vs desktop (w-[18px] h-[18px])
                   so it stays proportional to the reduced left padding */}
      <div
        className="absolute rounded-full border-[3px] z-10"
        style={{
          left:        16,
          top:         8,
          width:       'clamp(14px, 2vw, 18px)',
          height:      'clamp(14px, 2vw, 18px)',
          background:  color,
          boxShadow:   `0 0 16px ${shadow}`,
          borderColor: '#080814',
        }}
      />

      {/* Card */}
      {/* CHANGED: Reduced padding on mobile (p-4) vs desktop (p-7) —
                   p-7 on a narrow card leaves very little room for content */}
      <div
        className="glass-card flex-1 p-4 sm:p-6 md:p-7 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg"
        style={{ transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s' }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}55`)}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
      >
        {/* CHANGED: On mobile, stack role/company above the period badge (flex-col),
                     row layout restored on sm+ (flex-row). gap reduced on mobile. */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-3 mb-3 md:mb-4">
          <div>
            {/* CHANGED: Slightly smaller font on mobile (1rem) vs desktop (1.1rem) */}
            <h3
              className="text-white mb-1"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize:   'clamp(0.95rem, 2.5vw, 1.1rem)',
              }}
            >
              {role}
            </h3>
            <p
              className="text-sm font-semibold"
              style={{ fontFamily: 'var(--font-body)', color }}
            >
              {company}
            </p>
          </div>

          {/* Period badge */}
          {/* CHANGED: self-start keeps badge left-aligned when stacked on mobile,
                       auto-aligns to the right row when in sm+ flex-row layout */}
          <span
            className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
            style={{
              background: `${color}18`,
              border:     `1px solid ${color}44`,
              color,
              fontFamily: 'var(--font-body)',
            }}
          >
            {period}
          </span>
        </div>

        {/* CHANGED: Slightly tighter line-height on mobile [1.65] vs desktop [1.78] */}
        <p
          className="text-xs sm:text-sm leading-[1.65] sm:leading-[1.78]"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          {description}
        </p>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionLabel>My Journey</SectionLabel>
      <SectionTitle>Experience</SectionTitle>

      {/* CHANGED: Reduced top margin on mobile (mt-8) vs desktop (mt-12) */}
      <div className="relative mt-8 md:mt-12">

        {/* Vertical timeline line */}
        {/* No change needed — absolute positioning with left:24px works at all sizes */}
        <div
          className="timeline-line absolute w-[2px] rounded-sm"
          style={{ left: 24, top: 0, bottom: 0 }}
        />

        {/* CHANGED: Reduced gap between cards on mobile (gap-6) vs desktop (gap-10) */}
        <div className="flex flex-col gap-6 md:gap-10">
          {experiences.map((exp, i) => (
            <TimelineCard key={exp.role} {...exp} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}