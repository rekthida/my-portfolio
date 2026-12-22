import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from '../common/ScrollToTop'
import PageTransition from '../animations/PageTransition'
import Reveal from '../animations/Reveal'

export default function MainLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  return (
    <div className="theme-transition flex min-h-screen flex-col" style={{ background: 'var(--bg)' }}>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <PageTransition key={pathname} duration={0.5} direction="up" distance={20}>
            {outlet}
          </PageTransition>
        </AnimatePresence>
      </main>
      <Reveal direction="up" distance={12} amount={0.1}><Footer /></Reveal>
    </div>
  )
}
