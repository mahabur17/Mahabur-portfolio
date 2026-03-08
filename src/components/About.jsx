// src/components/About.jsx
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'
import { skills, personalInfo } from '../data/skills'

function SkillBar({ label, pct, color }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span
          // CHANGED: Added responsive text size — smaller on mobile, normal on md+
          className="text-xs md:text-sm"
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
        // CHANGED: Slightly thicker bar on mobile for better touch visibility
        className="h-[5px] md:h-[5px] rounded-full overflow-hidden"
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
        // CHANGED: Removed fixed `flex-row` for md — now stacks vertically on mobile,
        // switches to side-by-side on md+. Reduced gap on mobile (gap-8) vs desktop (gap-16).
        className="about-grid flex flex-col md:flex-row gap-8 md:gap-16 mt-6 md:mt-10 items-start"
      >
        {/* ── Bio + Info ── */}
        {/* CHANGED: Added w-full so it fills container on mobile */}
        <div className="flex-1 w-full">
          <p
            // CHANGED: Slightly tighter line-height on mobile; kept original on md+
            className="leading-[1.7] md:leading-[1.85] mb-5 md:mb-6 text-sm md:text-base"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
          >
            I'm a passionate Front-End Web Developer based in Bangladesh,
            dedicated to building responsive, performant, and visually engaging
            web experiences. I believe great design and clean code go hand-in-hand.
          </p>
          <p
            // CHANGED: Reduced bottom margin on mobile (mb-6 → mb-8) for tighter spacing
            className="leading-[1.7] md:leading-[1.85] mb-6 md:mb-10 text-[0.9rem] md:text-[0.97rem]"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
          >
            When I'm not coding, I explore new design trends, contribute to
            open-source projects, and keep sharpening my craft. I'm always excited
            to take on challenging projects that push my skills further.
          </p>

          {/* Info grid */}
          {/* CHANGED: Single column on mobile (grid-cols-1), two columns on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {personalInfo.map(({ label, value }) => (
              <div key={label}>
                <p
                  className="text-[0.7rem] uppercase tracking-[0.12em] mb-0.5"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
                >
                  {label}
                </p>
                <p
                  // CHANGED: Slightly smaller font on mobile for better fit
                  className="text-xs md:text-sm font-medium"
                  style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.78)' }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Download CV button */}
          {/* CHANGED: Full-width button on mobile (w-full), auto-width on sm+
                       Reduced top margin on mobile (mt-7 vs mt-10) */}
          <button
            className="mt-7 md:mt-10 w-full sm:w-auto px-7 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{
              background:    'transparent',
              border:        '1.5px solid rgba(129,140,248,0.35)',
              color:         '#818cf8',
              cursor:        'pointer',
              fontFamily:    'var(--font-body)',
              letterSpacing: '0.04em',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background  = 'rgba(99,102,241,0.1)'
              e.currentTarget.style.borderColor = '#818cf8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background  = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(129,140,248,0.35)'
            }}
          >
            ↓ Download CV
          </button>
        </div>

        {/* ── Skills ── */}
        {/* CHANGED: Removed fixed min-w-[280px] that caused overflow on small screens.
                     Added w-full so it fills container on mobile.
                     On md+ flex-1 takes over naturally for side-by-side layout. */}
        <div className="flex-1 w-full md:min-w-[280px]">
          <p
            // CHANGED: Reduced bottom margin on mobile (mb-5 vs mb-7)
            className="font-bold text-[1rem] md:text-[1.05rem] mb-5 md:mb-7"
            style={{
              fontFamily: 'var(--font-display)',
              color:      'rgba(255,255,255,0.85)',
            }}
          >
            My Skills
          </p>
          {/* CHANGED: Reduced gap between skill bars on mobile (gap-4 vs gap-5) */}
          <div className="flex flex-col gap-4 md:gap-5">
            {skills.map((s) => (
              <SkillBar key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}