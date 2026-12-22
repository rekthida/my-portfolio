
import { BriefcaseBusiness, Code2, Mail, Send } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import { personal } from '../../data/personal'

const links = [
  { href: personal.github, label: 'GitHub', Icon: Code2, external: true },
  { href: personal.linkedin, label: 'LinkedIn', Icon: BriefcaseBusiness, external: true },
  { href: personal.telegram, label: 'Telegram', Icon: Send, external: true },
  { href: `mailto:${personal.email}`, label: 'Email', Icon: Mail, external: false },
]

function SocialLink({ href, label, Icon, external }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-full border transition-colors hover:border-(--primary) hover:text-(--primary)"
      style={{ borderColor: 'var(--border)' }}
      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
    >
      <Icon size={18} />
    </motion.a>
  )
}

export default function SocialLinks({ className = '', animated = false }) {
  if (!animated) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {links.map((link) => (
          <SocialLink key={link.label} {...link} />
        ))}
      </div>
    )
  }

  return (
    <StaggerContainer
      className={`flex items-center gap-3 ${className}`}
      delay={0.04}
      stagger={0.08}
      amount={0.12}
    >
      {links.map((link) => (
        <StaggerItem
          key={link.label}
          className="grid h-10 w-10 place-items-center"
          scale={0.92}
          distance={8}
        >
          <SocialLink {...link} />
        </StaggerItem>
      ))}
    </StaggerContainer>
  )
}
