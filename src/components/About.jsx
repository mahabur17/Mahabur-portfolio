// src/components/About.jsx
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'
import { skills, personalInfo } from '../data/skills'

function SkillBar({ label, pct, color }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span
          className="text-sm"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
        >
          {label}
        </span>
        <span
          className="text-xs font-semibold"
          style={{ color, fontFamily: 'var(--font-body)' }}
        >
          {pct}%
        </span>
      </div>
      <div
        className="h-[5px] rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.07)' }}
      >
        <div
          className="skill-bar-fill h-full rounded-full"
          style={{
            width:     `${pct}%`,
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
            boxShadow:  `0 0 10px ${color}55`,
          }}
        />
      </div>
    </div>
  )
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionLabel>Who I Am</SectionLabel>
      <SectionTitle>About Me</SectionTitle>

      <div
        className="about-grid flex flex-col md:flex-row gap-16 mt-10 items-start"
      >
        {/* ── Bio + Info ── */}
        <div className="flex-1">
          <p
            className="leading-[1.85] mb-6 text-base"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
          >
            I'm a passionate Front-End Web Developer based in Bangladesh,
            dedicated to building responsive, performant, and visually engaging
            web experiences. I believe great design and clean code go hand-in-hand.
          </p>
          <p
            className="leading-[1.85] mb-10 text-[0.97rem]"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
          >
            When I'm not coding, I explore new design trends, contribute to
            open-source projects, and keep sharpening my craft. I'm always excited
            to take on challenging projects that push my skills further.
          </p>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-5">
            {personalInfo.map(({ label, value }) => (
              <div key={label}>
                <p
                  className="text-[0.7rem] uppercase tracking-[0.12em] mb-0.5"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
                >
                  {label}
                </p>
                <p
                  className="text-sm font-medium"
                  style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.78)' }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Download CV button */}
          <button
            className="mt-10 px-7 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{
              background:  'transparent',
              border:      '1.5px solid rgba(129,140,248,0.35)',
              color:       '#818cf8',
              cursor:      'pointer',
              fontFamily:  'var(--font-body)',
              letterSpacing: '0.04em',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background   = 'rgba(99,102,241,0.1)'
              e.currentTarget.style.borderColor  = '#818cf8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background   = 'transparent'
              e.currentTarget.style.borderColor  = 'rgba(129,140,248,0.35)'
            }}
          >
            ↓ Download CV
          </button>
        </div>

        {/* ── Skills ── */}
        <div className="flex-1 min-w-[280px]">
          <p
            className="font-bold text-[1.05rem] mb-7"
            style={{
              fontFamily: 'var(--font-display)',
              color:      'rgba(255,255,255,0.85)',
            }}
          >
            My Skills
          </p>
          <div className="flex flex-col gap-5">
            {skills.map((s) => (
              <SkillBar key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
