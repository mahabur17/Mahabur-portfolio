// src/components/Work.jsx
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Work() {
  return (
    <SectionWrapper id="work">
      <SectionLabel>What I've Built</SectionLabel>
      <SectionTitle>My Work</SectionTitle>

      {/* CHANGED: Removed fixed max-w-[480px] on mobile so text uses full width
                   when the section is narrow. Restored on md+.
                   Reduced mb-12 to mb-8 on mobile — 3rem gap felt too large
                   between the intro text and the card grid on small screens. */}
      <p
        className="text-sm md:text-base leading-[1.75] mb-8 md:mb-12 md:max-w-[480px]"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        A selection of projects I've designed and developed — each one a unique
        challenge solved with clean code and sharp design thinking.
      </p>

      {/* CHANGED: Replaced auto-fill minmax(300px, 1fr) with a Tailwind responsive grid.
                   - mobile:  1 column  (cards were overflowing on phones < ~340px wide
                               because 300px min couldn't fit inside ~320px viewport)
                   - sm+:     2 columns (≥ 640px — comfortable side-by-side)
                   - lg+:     3 columns (≥ 1024px — original 3-up layout restored)
                   Also added items-stretch so all cards in a row are equal height
                   (works together with h-full + flex-col added in ProjectCard). */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </SectionWrapper>
  )
}
