import { ArrowUp } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import SocialLinks from '../common/SocialLinks'
import { personal } from '../../data/personal'

export default function Footer() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
      <div className="container-shell flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="text-lg font-bold">{personal.name}<span style={{ color: 'var(--primary)' }}>.</span></Link>
          <p className="mt-2 max-w-sm text-sm text-muted">Computer Science student building practical and thoughtful digital products.</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <SocialLinks />
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })} aria-label="Back to top"
            className="motion-interactive grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: 'var(--primary)' }}><ArrowUp size={18} /></button>
        </div>
      </div>
      <div className="container-shell border-t py-5 text-center text-sm text-muted" style={{ borderColor: 'var(--border)' }}>
        © {new Date().getFullYear()} {personal.name}. All rights reserved.
      </div>
    </footer>
  )
}
