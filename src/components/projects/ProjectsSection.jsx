import { useState } from 'react'
import FadeIn from '../animations/FadeIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import SectionHeading from '../common/SectionHeading'
import ProjectCard from './ProjectCard'
import { projects } from '../../data/projects'

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Full Stack', 'Frontend']
  const visible =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter)

  return (
    <section id="projects" className="portfolio-section section-space">
      <div className="container-shell">
        <FadeIn>
          <SectionHeading eyebrow="Selected work" title="Featured Projects" />
        </FadeIn>
        <StaggerContainer
          className="mb-8 flex justify-center gap-2"
          delay={0.04}
          stagger={0.06}
          amount={0.1}
        >
          {filters.map((item) => (
            <StaggerItem key={item} scale={0.95} distance={6}>
              <button
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className="motion-interactive rounded-full px-4 py-2 text-sm font-semibold"
                style={
                  filter === item
                    ? { background: 'var(--primary)', color: 'white' }
                    : {
                        border: '1px solid var(--border)',
                        background: 'var(--surface)',
                      }
                }
              >
                {item}
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
