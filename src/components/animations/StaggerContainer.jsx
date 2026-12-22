import { motion, useReducedMotion } from 'motion/react'
import { getOffset, motionDuration, revealEase } from './motionUtils'

export default function StaggerContainer({
  children,
  delay = 0,
  duration = 0.55,
  direction = 'up',
  distance = 18,
  once = true,
  amount = 0.18,
  stagger = 0.1,
  className,
  style,
}) {
  const shouldReduceMotion = useReducedMotion()
  const offset = shouldReduceMotion ? { x: 0, y: 0 } : getOffset(direction, distance)

  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: { opacity: 0, ...offset },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            delayChildren: shouldReduceMotion ? 0 : delay,
            staggerChildren: shouldReduceMotion ? 0 : stagger,
            duration: motionDuration(duration, shouldReduceMotion),
            ease: revealEase,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
