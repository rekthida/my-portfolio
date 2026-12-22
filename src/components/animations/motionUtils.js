export const revealEase = [0.22, 1, 0.36, 1]

export function getOffset(direction, distance) {
  switch (direction) {
    case 'down':
      return { x: 0, y: -distance }
    case 'left':
      return { x: distance, y: 0 }
    case 'right':
      return { x: -distance, y: 0 }
    default:
      return { x: 0, y: distance }
  }
}

export function motionDuration(duration, shouldReduceMotion) {
  return shouldReduceMotion ? 0.01 : duration
}
