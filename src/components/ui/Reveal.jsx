import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  amount = 0.2,
  once = true,
  as = 'div',
  blur = 0,
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div
  const hidden = { opacity: 0, y }
  const visible = { opacity: 1, y: 0 }

  if (blur > 0) {
    hidden.filter = `blur(${blur}px)`
    visible.filter = 'blur(0px)'
  }

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : hidden}
      whileInView={reduce ? undefined : visible}
      viewport={{ once, amount }}
      transition={{ duration: blur > 0 ? 0.9 : 0.75, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  )
}
