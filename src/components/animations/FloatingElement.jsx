
import { motion, useReducedMotion } from 'motion/react'
import { getOffset, motionDuration, revealEase } from './motionUtils'

function getFloatValues(direction, distance) {
  const amount = Math.max(2, Math.min(distance, 10))

  if (direction === 'left' || direction === 'right') {
    const sign = direction === 'left' ? -1 : 1
    return { x: [0, sign * amount, 0] }
  }

  const sign = direction === 'down' ? 1 : -1
  return { y: [0, sign * amount, 0] }
}

export default function FloatingElement({
  children,
  delay = 0,
  duration = 7,
  direction = 'up',
  distance = 6,
  once = true,
  amount = 0.18,
  className,
  style,
}) {
  const shouldReduceMotion = useReducedMotion()
  const offset = shouldReduceMotion
    ? { x: 0, y: 0 }
    : getOffset(direction, Math.min(distance, 18))

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: motionDuration(0.9, shouldReduceMotion),
        delay: shouldReduceMotion ? 0 : delay,
        ease: revealEase,
      }}
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : getFloatValues(direction, distance)
        }
        transition={{
          duration,
          delay: shouldReduceMotion ? 0 : delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
