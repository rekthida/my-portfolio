import { motion, useReducedMotion } from 'motion/react'
import { getOffset, motionDuration } from './motionUtils'

export default function StaggerItem({
  children,
  delay = 0,
  duration = 0.5,
  direction = 'up',
  distance = 12,
  once = true,
  amount = 0.18,
  scale = 0.85,
  standalone = false,
  className,
  style,
}) {
  const shouldReduceMotion = useReducedMotion()
  const offset = shouldReduceMotion ? { x: 0, y: 0 } : getOffset(direction, distance)

  return (
    <motion.div
      className={className}
      style={style}
      initial={standalone ? 'hidden' : undefined}
      whileInView={standalone ? 'visible' : undefined}
      viewport={standalone ? { once, amount } : undefined}
      variants={{
        hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : scale, ...offset },
        visible: {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          transition: {
            type: 'spring',
            visualDuration: motionDuration(duration, shouldReduceMotion),
            bounce: shouldReduceMotion ? 0 : 0.1,
            duration: motionDuration(duration, shouldReduceMotion),
            delay: shouldReduceMotion ? 0 : delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
