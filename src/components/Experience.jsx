// src/components/Experience.jsx
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'
import { experiences } from '../data/experience'

function TimelineCard({ role, company, period, description, color, shadow, index }) {
  return (
    <div
      className="flex gap-8 relative pl-16"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Dot */}
      <div
        className="absolute rounded-full border-[3px] z-10"
        style={{
          left:        16,
          top:         8,
          width:       18,
          height:      18,
          background:  color,
          boxShadow:   `0 0 16px ${shadow}`,
          borderColor: '#080814',
        }}
      />

      {/* Card */}
     
<div
  className="glass-card flex-1 p-7 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg"
  style={{ transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s' }}
  onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}55`)}
  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
>
        <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
          <div>
            <h3
              className="text-white mb-1"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}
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

          <span
            className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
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

        <p
          className="text-sm leading-[1.78]"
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

      <div className="relative mt-12">

        {/* Vertical timeline line */}
        <div
          className="timeline-line absolute w-[2px] rounded-sm"
          style={{ left: 24, top: 0, bottom: 0 }}
        />

        <div className="flex flex-col gap-10">
          {experiences.map((exp, i) => (
            <TimelineCard key={exp.role} {...exp} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
