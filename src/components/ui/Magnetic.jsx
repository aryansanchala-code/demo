import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const SPRING = { stiffness: 260, damping: 20, mass: 0.35 }

/**
 * Gently pulls an element toward the pointer. The motion is intentionally
 * small so it feels responsive rather than gimmicky, and it is disabled for
 * touch devices and users who prefer reduced motion.
 */
export default function Magnetic({
  as = 'div',
  children,
  className = '',
  strength = 0.18,
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, SPRING)
  const springY = useSpring(y, SPRING)
  const MotionTag = motion[as] || motion.div

  const canMagnetise = () => {
    if (reduce) return false
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine)').matches
  }

  const handleMove = (event) => {
    if (canMagnetise() && ref.current) {
      const rect = ref.current.getBoundingClientRect()
      x.set(((event.clientX - rect.left) / rect.width - 0.5) * rect.width * strength)
      y.set(((event.clientY - rect.top) / rect.height - 0.5) * rect.height * strength)
    }
    onPointerMove?.(event)
  }

  const handleLeave = (event) => {
    x.set(0)
    y.set(0)
    onPointerLeave?.(event)
  }

  return (
    <MotionTag
      ref={ref}
      data-magnetic="true"
      className={className}
      style={{ ...style, x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
