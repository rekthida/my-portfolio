
import { motion, useReducedMotion } from 'motion/react'
import { getOffset, motionDuration, revealEase } from './motionUtils'

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.9,
  direction = 'up',
  distance = 20,
  once = true,
  amount = 0.18,
  className,
  style,
}) {
  const shouldReduceMotion = useReducedMotion()
  const offset = shouldReduceMotion ? { x: 0, y: 0 } : getOffset(direction, distance)

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: motionDuration(duration, shouldReduceMotion),
        delay: shouldReduceMotion ? 0 : delay,
        ease: revealEase,
      }}
    >
      {children}
    </motion.div>
  )
}
