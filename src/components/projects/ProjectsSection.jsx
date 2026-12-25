import { useState } from 'react'
import FadeIn from '../animations/FadeIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import HorizontalScroller from '../common/HorizontalScroller'
import SectionHeading from '../common/SectionHeading'
import ProjectCard from './ProjectCard'
import { projects } from '../../data/projects'

export default function ProjectsSection({ horizontal = false }) {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Full Stack', 'Frontend']
  const visible =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter)
  const useHorizontalScroll = horizontal && visible.length > 1

  return (
    <section id="projects" className="portfolio-section section-space">
      <div className="container-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Selected work"
            title="Featured Projects"
            description="A selection of projects built with modern tools and a focus on useful, thoughtful experiences."
          />
        </FadeIn>
        <StaggerContainer
          className="mb-8 flex flex-wrap justify-center gap-2"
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
                className="motion-interactive min-h-11 rounded-full px-5 py-2 text-sm font-semibold"
                style={
                  filter === item
                    ? {
                        background: 'var(--primary)',
                        border: '1px solid var(--primary)',
                        color: 'var(--surface)',
                      }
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
        <HorizontalScroller
          enabled={useHorizontalScroll}
          label="Featured projects"
        >
          <div
            className={
              useHorizontalScroll
                ? 'flex w-max min-w-full snap-x snap-mandatory gap-6'
                : 'grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2'
            }
          >
            {visible.map((project) => (
              <div
                key={project.name}
                className={
                  useHorizontalScroll
                    ? 'w-[min(92vw,640px)] shrink-0 snap-start md:w-[min(70vw,640px)]'
                    : undefined
                }
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </HorizontalScroller>
      </div>
    </section>
  )
}
