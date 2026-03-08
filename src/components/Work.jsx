// src/components/Work.jsx
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Work() {
  return (
    <SectionWrapper id="work">
      <SectionLabel>What I've Built</SectionLabel>
      <SectionTitle>My Work</SectionTitle>

      <p
        className="text-base leading-[1.75] mb-12 max-w-[480px]"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        A selection of projects I've designed and developed — each one a unique
        challenge solved with clean code and sharp design thinking.
      </p>

      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </SectionWrapper>
  )
}
