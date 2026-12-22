import { Code2, Database, LayoutTemplate, Wrench } from 'lucide-react'
import FadeIn from '../animations/FadeIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import SectionHeading from '../common/SectionHeading'
import { skillCategories } from '../../data/skills'

const icons = [LayoutTemplate, Code2, Database, Wrench]

export default function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section section-space">
      <div className="container-shell">
        <FadeIn><SectionHeading eyebrow="What I use" title="Technical Skills" /></FadeIn>
        <StaggerContainer className="grid gap-5 md:grid-cols-2" stagger={0.1}>
          {skillCategories.map((category, index) => {
            const Icon = icons[index]
            return (
              <StaggerItem key={category.name} delay={index * 0.02} scale={0.85} distance={10}>
                <article className="card h-full p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: 'var(--secondary-bg)', color: 'var(--primary)' }}><Icon size={21} /></div><h3 className="text-xl font-bold">{category.name}</h3></div>
                  <p className="mt-4 text-sm text-muted">{category.descriptions}</p>
                  <StaggerContainer className="mt-5 flex flex-wrap gap-2" stagger={0.04} amount={0.15}>
                    {category.skills.map((skill) => (
                      <StaggerItem key={skill} scale={0.96} distance={5}>
                        <span className="inline-block rounded-lg border px-3 py-2 text-sm font-medium transition-transform duration-200 hover:scale-[1.04]" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>{skill}</span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
