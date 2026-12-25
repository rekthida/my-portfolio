
import { BriefcaseBusiness, Code2, Mail, Send } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import FadeIn from '../animations/FadeIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import SectionHeading from '../common/SectionHeading'
import { personal } from '../../data/personal'

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion()

  const contacts = [
    {
      href: `mailto:${personal.email}`,
      label: 'Email',
      detail: personal.email,
      Icon: Mail,
    },
    {
      href: personal.telegram,
      label: 'Telegram',
      detail: '@thidarek',
      Icon: Send,
      external: true,
    },
    {
      href: personal.github,
      label: 'GitHub',
      detail: 'View my repositories',
      Icon: Code2,
      external: true,
    },
    {
      href: personal.linkedin,
      label: 'LinkedIn',
      detail: 'Connect with me',
      Icon: BriefcaseBusiness,
      external: true,
    },
  ]

  return (
    <section
      id="contact"
      className="portfolio-section section-space"
      style={{ background: 'var(--surface)' }}
    >
      <div className="container-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Start a conversation"
            title="Let's Work Together"
            description="Have a project idea, opportunity, or just want to connect? Feel free to reach out through any of my contact channels."
          />
        </FadeIn>

        <StaggerContainer
          className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.12}
        >
          {contacts.map(({ href, label, detail, Icon, external }) => (
            <StaggerItem key={label} scale={0.9} distance={15}>
              <motion.a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -6 }
                }
                className="card flex h-full flex-col items-center p-7 text-center transition-shadow duration-200 hover:shadow-md"
              >
                <div
                  className="grid h-14 w-14 place-items-center rounded-2xl"
                  style={{
                    background: 'var(--secondary-bg)',
                    color: 'var(--primary)',
                  }}
                >
                  <Icon size={25} />
                </div>

                <h3 className="mt-5 text-lg font-bold">{label}</h3>

                <p className="mt-2 break-all text-sm text-muted">
                  {detail}
                </p>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
