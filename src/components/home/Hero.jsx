import { ArrowRight, Mail } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import FloatingElement from '../animations/FloatingElement'
import ScaleIn from '../animations/ScaleIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import SocialLinks from '../common/SocialLinks'
import { personal } from '../../data/personal'
import heroImage from '../../assets/thidarek.png'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="home" className="portfolio-section container-shell grid min-h-[calc(100vh-72px)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr]">
      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <span className="h-2 w-2 rounded-full" style={{ background: 'var(--primary)' }} /> Open to Opportunities
        </div>
        <StaggerContainer className="space-y-0" delay={0.04} stagger={0.1} amount={0.12}>
          <StaggerItem distance={12} scale={1}>
            <p className="mb-3 text-lg font-medium text-muted">Hello, I'm</p>
          </StaggerItem>
          <StaggerItem distance={20} scale={0.98}>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl" style={{ color: 'var(--text)' }}>{personal.name}</h1>
          </StaggerItem>
          <StaggerItem distance={12} scale={1}>
            <p className="mt-5 text-xl font-semibold md:text-2xl" style={{ color: 'var(--primary)' }}>{personal.title}</p>
          </StaggerItem>
          <StaggerItem distance={12} scale={1}>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{personal.shortDescription}</p>
          </StaggerItem>
          <StaggerItem distance={10} scale={0.96}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="motion-interactive inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white" style={{ background: 'var(--primary)' }}>View My Projects <ArrowRight size={18} /></Link>
              <Link
                to="/contact"
                className="motion-interactive inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-semibold"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--surface)',
                }}
              >
                <Mail size={18} />
                Contact Me
              </Link>          </div>
          </StaggerItem>
          <StaggerItem distance={8} scale={1}>
            <SocialLinks className="mt-8" animated />
          </StaggerItem>
        </StaggerContainer>
      </div>

      <div className="relative mx-auto w-full max-w-115">
        <FloatingElement direction="up" distance={7} duration={7} className="absolute -left-5 top-16 h-40 w-40 rounded-[38%_62%_55%_45%] opacity-35">
          <div className="h-40 w-40 rounded-[38%_62%_55%_45%]" style={{ background: 'var(--sage)' }} />
        </FloatingElement>
        <FloatingElement direction="down" distance={5} duration={6} delay={0.3} className="absolute -right-4 bottom-8 h-28 w-28 rounded-full opacity-25">
          <div className="h-28 w-28 rounded-full" style={{ background: 'var(--primary)' }} />
        </FloatingElement>
        <ScaleIn delay={0.12} duration={0.65} direction="up" distance={10} className="relative mx-auto aspect-4/5 w-[82%] overflow-hidden rounded-[44%_44%_24px_24px] border-8"
          amount={0.12} style={{ borderColor: 'var(--surface)', background: 'var(--secondary-bg)', boxShadow: '0 20px 60px rgba(38,53,42,.12)' }}>
          <motion.img src={heroImage} alt="Portrait placeholder of Rek Thida" className="h-full w-full object-cover"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }} transition={{ duration: 0.3 }} />
        </ScaleIn>
        {['Vue.js', 'React', 'Laravel'].map((item, index) => (
          <FloatingElement key={item} direction={index === 1 ? 'down' : 'up'} distance={4} duration={5 + index * 0.4} delay={index * 0.12}
            className="absolute rounded-full border px-3 py-2 text-xs font-bold shadow-sm"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)', left: index === 1 ? '8%' : 'auto', right: index === 0 ? '-2%' : index === 2 ? '-2%' : 'auto', top: index === 0 ? '18%' : index === 1 ? '72%' : '48%' }}>
            {item}
          </FloatingElement>
        ))}
      </div>
    </section>
  )
}
