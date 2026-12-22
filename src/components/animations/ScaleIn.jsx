import { motion, useReducedMotion } from 'motion/react'
import { getOffset, motionDuration } from './motionUtils'

export default function ScaleIn({
  children,
  delay = 0,
  duration = 0.5,
  direction = 'up',
  distance = 10,
  once = true,
  amount = 0.18,
  scale = 0.85,
  className,
  style,
}) {
  const shouldReduceMotion = useReducedMotion()
  const offset = shouldReduceMotion ? { x: 0, y: 0 } : getOffset(direction, distance)

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : scale, ...offset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        type: 'spring',
        visualDuration: motionDuration(duration, shouldReduceMotion),
        bounce: shouldReduceMotion ? 0 : 0.12,
        duration: motionDuration(duration, shouldReduceMotion),
        delay: shouldReduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  )
}
