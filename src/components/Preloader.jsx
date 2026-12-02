import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const PHASES = [
  'Initialising design system',
  'Composing components',
  'Wiring the motion layer',
  'Preparing for launch',
]

const EASE = [0.22, 1, 0.36, 1]

function Word({ text, accent = false }) {
  return (
    <span className={`loader-word ${accent ? 'is-accent' : ''}`} aria-hidden="true">
      {text.split('').map((char, i) => (
        <span className="loader-char-mask" key={`${char}-${i}`}>
          <motion.span
            className="loader-char"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.85, delay: 0.32 + i * 0.038, ease: EASE }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Preloader({ onReveal, onFinish }) {
  const reduce = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const revealed = useRef(false)
  const finished = useRef(false)
  const callbacks = useRef({ onReveal, onFinish })
  callbacks.current = { onReveal, onFinish }

  const reveal = () => {
    if (revealed.current) return
    revealed.current = true
    callbacks.current.onReveal?.()
  }

  const finish = () => {
    if (finished.current) return
    finished.current = true
    reveal()
    setLeaving(true)
  }

  useEffect(() => {
    const duration = reduce ? 300 : 2500
    const start = performance.now()
    let raf
    let hold

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        hold = window.setTimeout(finish, reduce ? 60 : 450)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(hold)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  useEffect(() => {
    if (!leaving) return undefined
    const fallback = window.setTimeout(() => callbacks.current.onFinish?.(), 1600)
    return () => window.clearTimeout(fallback)
  }, [leaving])

  const pct = String(progress).padStart(3, '0')
  const phaseIndex = Math.min(PHASES.length - 1, Math.floor((progress / 100) * PHASES.length))
  const complete = progress >= 100

  return (
    <motion.div
      className={`preloader ${leaving ? 'is-leaving' : ''}`}
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: leaving ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: reduce ? 0.25 : 1, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (leaving) callbacks.current.onFinish?.()
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading TechWebDeveloper"
    >
      <div className="preloader-bg" aria-hidden="true">
        <span className="preloader-blob preloader-blob-1" />
        <span className="preloader-blob preloader-blob-2" />
        <span className="preloader-grid" />
        <span className="preloader-glow" />
      </div>

      <div className="preloader-top">
        <div className="preloader-brand">
          <span className="preloader-brand-mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          <span>
            TWD<span className="preloader-brand-dot">.</span>
          </span>
        </div>
        <span className="preloader-top-note">A digital product studio — est. 2017</span>
        <span className="preloader-top-year">© 2026</span>
      </div>

      <div className="preloader-center">
        <motion.div
          className="loader-mark"
          initial={reduce ? false : { opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
        >
          <span className="loader-halo" />
          <span className="loader-arc" />
          <span className="loader-orbit loader-orbit-1" />
          <span className="loader-orbit loader-orbit-2" />
          <div className="loader-core">
            <svg viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient id="loader-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8b5cf6" />
                  <stop offset="0.55" stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <motion.path
                d="M22 20 L11 32 L22 44"
                stroke="url(#loader-grad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeInOut' }}
              />
              <motion.path
                d="M42 20 L53 32 L42 44"
                stroke="url(#loader-grad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.42, ease: 'easeInOut' }}
              />
              <motion.path
                d="M36 15 L28 49"
                stroke="url(#loader-grad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.52, ease: 'easeInOut' }}
              />
            </svg>
          </div>
        </motion.div>

        <div className="loader-copy">
          <div className="loader-wordmark" aria-label="TechWebDeveloper">
            <Word text="TECHWEB" />
            <Word text="DEVELOPER" accent />
          </div>
          <motion.p
            className="loader-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            Design <span>·</span> Code <span>·</span> Launch
          </motion.p>
        </div>

        <div className="loader-progress">
          <div className="loader-meta">
            <span className="loader-phase">{complete ? 'Ready — welcome in' : PHASES[phaseIndex]}</span>
            <span className="loader-pct">
              <span>{pct}</span>
              <i>%</i>
            </span>
          </div>
          <div
            className="loader-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Loading progress"
          >
            <span className="loader-track-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="loader-foot">
            <span>Designing the details since 2017</span>
            <button type="button" className="loader-skip" onClick={finish}>
              Skip intro <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
