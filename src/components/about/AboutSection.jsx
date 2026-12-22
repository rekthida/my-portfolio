import { BriefcaseBusiness, GraduationCap, MapPin, Target } from 'lucide-react'
import FadeIn from '../animations/FadeIn'
import Reveal from '../animations/Reveal'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import SectionHeading from '../common/SectionHeading'
import heroImage from '../../assets/thidarek.png'
import { personal } from '../../data/personal'

export default function AboutSection() {
  const highlights = [
    [GraduationCap, 'Education', 'Computer Science'],
    [MapPin, 'Location', personal.location],
    [BriefcaseBusiness, 'Main interest', 'Full-Stack Development'],
    [Target, 'Career goal', 'Professional Developer'],
  ]
  return (
    <section id="about" className="portfolio-section section-space" style={{ background: 'var(--surface)' }}>
      <div className="container-shell">
        <FadeIn><SectionHeading eyebrow="Get to know me" title="About Me" /></FadeIn>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left" className="mx-auto w-full max-w-md">
            <div className="group overflow-hidden rounded-[28px] border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <img src={heroImage} alt="Rek Thida profile" className="h-105 w-full rounded-[20px] object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
            </div>
          </Reveal>
          <FadeIn direction="right">
            <div>
              <h3 className="text-2xl font-bold">A curious learner building useful digital experiences.</h3>
              <div className="mt-5 space-y-4 leading-7 text-muted">
                <p>I am currently pursuing a Bachelor of Computer Science at the Royal University of Phnom Penh. My academic background has strengthened my interest in both frontend and backend development.</p>
                <p>I enjoy turning ideas into practical applications, understanding how systems work, and continuously improving through personal projects and new technologies.</p>
                <p>My goal is to grow into a professional full-stack developer who creates accessible, reliable, and user-friendly software.</p>
              </div>
              <StaggerContainer className="mt-8 grid gap-3 sm:grid-cols-2" stagger={0.09} amount={0.2}>
                {highlights.map(([Icon, label, value]) => (
                  <StaggerItem key={label} scale={0.85} distance={8}>
                    <div className="card flex items-center gap-3 p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg" style={{ background: 'var(--secondary-bg)', color: 'var(--primary)' }}><Icon size={18} /></div>
                      <div><p className="text-xs text-muted">{label}</p><p className="text-sm font-bold">{value}</p></div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
