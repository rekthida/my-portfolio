import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import ThemeToggle from '../common/ThemeToggle'
import { personal } from '../../data/personal'
import { useTheme } from '../../context/ThemeContext'

const links = [
  { path: '/', id: 'home', label: 'Home' },
  { path: '/about', id: 'about', label: 'About' },
  { path: '/skills', id: 'skills', label: 'Skills' },
  { path: '/projects', id: 'projects', label: 'Projects' },
  { path: '/education', id: 'education', label: 'Education' },
  { path: '/activities', id: 'activities', label: 'Activities' },
  { path: '/contact', id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [openPath, setOpenPath] = useState(pathname)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [activeSection, setActiveSection] = useState('home')
  const { theme } = useTheme()
  const { scrollY } = useScroll()
  const shouldReduceMotion = useReducedMotion()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 24
    setScrolled((current) => current === nextScrolled ? current : nextScrolled)
  })

  useEffect(() => {
    if (pathname !== '/') return undefined

    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const topMargin = Math.round(window.innerHeight * 0.25)
    const bottomMargin = Math.round(window.innerHeight * 0.6)
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visibleSections[0]) setActiveSection(visibleSections[0].target.id)
    }, { rootMargin: `-${topMargin}px 0px -${bottomMargin}px 0px`, threshold: [0, 0.2, 0.5, 0.8] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  function handleNavigation(event, id) {
    setOpen(false)
    if (pathname !== '/') return
    event.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    setActiveSection(id)
    target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  const transparent = pathname === '/' && !scrolled
  const menuOpen = open && openPath === pathname
  const surfaceColor = theme === 'dark' ? 'rgba(28, 40, 32, 0.96)' : 'rgba(255, 255, 255, 0.96)'

  function renderLinks(mobile = false) {
    return links.map(({ path, id, label }) => {
      const active = pathname === '/' ? activeSection === id : pathname === path
      if (mobile) {
        return (
          <StaggerItem key={id} scale={0.98} distance={8}>
            <Link to={path} onClick={(event) => handleNavigation(event, id)}
              className={`block rounded-lg px-4 py-3 text-sm font-medium ${active ? '' : 'text-muted'}`}
              style={active ? { background: 'var(--secondary-bg)', color: 'var(--text)' } : undefined}>
              {label}
            </Link>
          </StaggerItem>
        )
      }

      return (
        <Link key={id} to={path} onClick={(event) => handleNavigation(event, id)}
          className={`relative rounded-full px-3 py-2 text-sm font-medium ${active ? '' : 'text-muted'}`}
          style={active ? { color: 'var(--text)' } : undefined}>
          {label}
          {active && (
            <motion.span layoutId="active-nav-indicator" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full"
              style={{ background: 'var(--primary)' }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }} />
          )}
        </Link>
      )
    })
  }

  return (
    <motion.header
      className="sticky top-0 z-50 flex h-18 items-center border-b backdrop-blur-xl"
      initial={false}
      animate={{
        backgroundColor: transparent ? 'rgba(255,255,255,0)' : surfaceColor,
        borderColor: transparent ? 'rgba(0,0,0,0)' : (theme === 'dark' ? '#303e34' : '#e1e8de'),
        boxShadow: transparent ? '0 0 0 rgba(0,0,0,0)' : '0 8px 24px rgba(30, 45, 32, 0.06)',
      }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: 'easeOut' }}
    >
      <motion.nav className="container-shell flex items-center justify-between"
        animate={{ height: scrolled ? 64 : 72 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.25, ease: 'easeOut' }}>
        <Link to="/" onClick={(event) => handleNavigation(event, 'home')} className="text-lg font-bold" style={{ color: 'var(--text)' }}>
          {personal.name}<span style={{ color: 'var(--primary)' }}>.</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {renderLinks()}
          <div className="ml-2"><ThemeToggle /></div>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button type="button" onClick={() => { setOpenPath(pathname); setOpen(!menuOpen) }} aria-expanded={menuOpen} aria-label="Toggle navigation"
            className="motion-interactive grid h-10 w-10 place-items-center rounded-full border" style={{ borderColor: 'var(--border)' }}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.18 }}
            className="absolute inset-x-0 top-full border-t px-4 py-4 shadow-lg lg:hidden"
            style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
            <StaggerContainer className="container-shell flex flex-col" delay={0.02} stagger={0.045} amount={0.05}>
              {renderLinks(true)}
            </StaggerContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
