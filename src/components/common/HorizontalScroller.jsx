import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

export default function HorizontalScroller({
  children,
  enabled = false,
  label,
}) {
  const scrollRef = useRef(null)
  const [hasOverflow, setHasOverflow] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const element = scrollRef.current
    if (!enabled || !element) {
      setHasOverflow(false)
      return
    }

    const updateOverflow = () => {
      setHasOverflow(element.scrollWidth > element.clientWidth + 1)
    }

    updateOverflow()
    window.addEventListener('resize', updateOverflow)
    return () => window.removeEventListener('resize', updateOverflow)
  }, [children, enabled])

  if (!enabled) {
    return children
  }

  const scroll = (direction) => {
    const element = scrollRef.current
    if (!element) return

    element.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <div>
      <div
        ref={scrollRef}
        className="horizontal-scrollbar overflow-x-auto snap-x snap-mandatory"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
      {hasOverflow && (
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={`Scroll ${label} left`}
            className="grid h-11 w-11 place-items-center rounded-full border transition-colors hover:border-(--primary) hover:text-(--primary) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--surface)',
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={`Scroll ${label} right`}
            className="grid h-11 w-11 place-items-center rounded-full border transition-colors hover:border-(--primary) hover:text-(--primary) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--surface)',
            }}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
