import { motion, useReducedMotion } from 'motion/react'
import { getOffset, motionDuration, revealEase } from './motionUtils'

export default function PageTransition({
  children,
  delay = 0,
  duration = 0.5,
  direction = 'up',
  distance = 20,
  className,
}) {
  const shouldReduceMotion = useReducedMotion()
  const offset = shouldReduceMotion ? { x: 0, y: 0 } : getOffset(direction, distance)

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, ...offset }}
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985, y: shouldReduceMotion ? 0 : -8 }}
      transition={{ duration: motionDuration(duration, shouldReduceMotion), delay: shouldReduceMotion ? 0 : delay, ease: revealEase }}
    >
      {children}
    </motion.div>
  )
}
