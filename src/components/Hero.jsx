import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, Star } from 'lucide-react'
import Magnetic from './ui/Magnetic'
import { TEAM } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
}

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

const lineVariant = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: 1, ease: EASE } },
}

export default function Hero({ introDone }) {
  const reduce = useReducedMotion()
  const ready = introDone || reduce
  const heroRef = useRef(null)
  const visualRef = useRef(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const spotX = useMotionValue(0)
  const spotY = useMotionValue(0)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 130,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 130,
    damping: 18,
  })
  const spotSpringX = useSpring(spotX, { stiffness: 60, damping: 20, mass: 0.6 })
  const spotSpringY = useSpring(spotY, { stiffness: 60, damping: 20, mass: 0.6 })

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])
  const windowY = useTransform(scrollYProgress, [0, 1], [0, -46])

  const onHeroMove = (event) => {
    if (reduce || !heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    spotX.set(((event.clientX - rect.left) / rect.width - 0.5) * 64)
    spotY.set(((event.clientY - rect.top) / rect.height - 0.5) * 42)
  }

  const onHeroLeave = () => {
    spotX.set(0)
    spotY.set(0)
  }

  const onVisualMove = (event) => {
    if (reduce || !visualRef.current) return
    const rect = visualRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const onVisualLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      className="hero"
      id="home"
      ref={heroRef}
      onMouseMove={onHeroMove}
      onMouseLeave={onHeroLeave}
    >
      <motion.div
        className="hero-bg"
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale }}
      >
        <span className="aurora aurora-1" />
        <span className="aurora aurora-2" />
        <span className="aurora aurora-3" />
        <span className="hero-grid" />
        <motion.span className="hero-spot" style={{ x: spotSpringX, y: spotSpringY }} />
        <span className="hero-scan" />
      </motion.div>

      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          variants={container}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
        >
          <div className="hero-badge-mask">
            <motion.div variants={fade} className="hero-badge">
              <span className="pulse-dot" aria-hidden="true" />
              Available for Q1 2027
              <span className="hero-badge-sep" aria-hidden="true" />
              <span className="hero-badge-dim">2 slots left</span>
            </motion.div>
          </div>

          <h1 className="hero-title">
            <span className="line-mask">
              <motion.span className="line" variants={lineVariant}>
                We craft digital
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span className="line" variants={lineVariant}>
                experiences that
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span className="line gradient-text" variants={lineVariant}>
                move people.
              </motion.span>
            </span>
          </h1>

          <motion.p variants={fade} className="hero-lead">
            TechWebDeveloper is a senior team of designers and engineers building high-performance
            websites, web apps and AI products for brands that refuse to blend in.
          </motion.p>

          <motion.div variants={fade} className="hero-ctas">
            <Magnetic as="a" href="#contact" className="btn btn--primary" strength={0.22}>
              Start a project
              <span className="btn-icon">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Magnetic>
            <Magnetic as="a" href="#work" className="btn btn--ghost" strength={0.22}>
              Explore our work
              <ArrowDown size={15} aria-hidden="true" />
            </Magnetic>
          </motion.div>

          <motion.div variants={fade} className="hero-proof">
            <div className="proof-avatars">
              {TEAM.slice(0, 3).map((member) => (
                <img key={member.name} src={member.image} alt="" width="40" height="40" loading="eager" />
              ))}
              <span className="proof-more">+21</span>
            </div>
            <div className="proof-copy">
              <div className="proof-stars" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
                <span>5.0</span>
              </div>
              <p>Trusted by 40+ ambitious teams</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          ref={visualRef}
          onMouseMove={onVisualMove}
          onMouseLeave={onVisualLeave}
          initial={reduce ? false : { opacity: 0, y: 36, scale: 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <div className="hero-orbit hero-orbit-1" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-2" aria-hidden="true" />
          <div className="hero-orbit-dot" aria-hidden="true" />

          <motion.div
            className="code-window"
            style={{ rotateX, rotateY, y: windowY, transformStyle: 'preserve-3d' }}
          >
            <div className="code-top">
              <div className="code-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="code-file">launch.jsx</span>
              <span className="code-live-badge">
                <span className="pulse-dot" aria-hidden="true" />
                live
              </span>
            </div>

            <div className="code-body" aria-hidden="true">
              <div className="code-line">
                <span className="tok-keyword">import</span> {'{ createExperience }'}{' '}
                <span className="tok-keyword">from</span>{' '}
                <span className="tok-string">'@twd/studio'</span>
              </div>
              <div className="code-line">
                <br />
              </div>
              <div className="code-line">
                <span className="tok-keyword">export default function</span>{' '}
                <span className="tok-fn">Launch</span>() {'{'}
              </div>
              <div className="code-line indent-1">
                <span className="tok-keyword">const</span> vision ={' '}
                <span className="tok-fn">useVision</span>(<span className="tok-string">'bold'</span>)
              </div>
              <div className="code-line indent-1">
                <span className="tok-keyword">const</span> craft ={' '}
                <span className="tok-fn">useCraft</span>({'{'} design, code {'}'})
              </div>
              <div className="code-line">
                <br />
              </div>
              <div className="code-line indent-1">
                <span className="tok-keyword">return</span> (
              </div>
              <div className="code-line indent-2">
                &lt;<span className="tok-tag">Experience</span>{' '}
                <span className="tok-attr">speed</span>=
                <span className="tok-string">"instant"</span>{' '}
                <span className="tok-attr">polish</span>=
                <span className="tok-string">"obsessive"</span>&gt;
              </div>
              <div className="code-line indent-3">
                <span className="tok-text">Ship something people remember.</span>
              </div>
              <div className="code-line indent-2">
                &lt;/<span className="tok-tag">Experience</span>&gt;
              </div>
              <div className="code-line indent-1">)</div>
              <div className="code-line">{'}'}</div>
            </div>

            <div className="code-status">
              <span className="code-terminal">
                <span className="code-prompt">$</span> npm run launch
                <span className="code-caret" aria-hidden="true" />
              </span>
              <span className="code-status-item">
                <span className="status-ok" aria-hidden="true" />
                build passing
              </span>
            </div>
          </motion.div>

          <motion.div
            className="float-card deploy-float"
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={
              ready
                ? reduce
                  ? { opacity: 1, x: 0 }
                  : { opacity: 1, x: 0, y: [0, -9, 0] }
                : undefined
            }
            transition={{
              opacity: { duration: 0.6, delay: 1 },
              x: { duration: 0.6, delay: 1 },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
            }}
          >
            <span className="float-icon float-icon--success" aria-hidden="true">
              <Check size={14} strokeWidth={2.5} />
            </span>
            <div className="float-copy">
              <strong>Deploy complete</strong>
              <small>techweb.studio · 42s ago</small>
            </div>
            <span className="float-check" aria-hidden="true" />
          </motion.div>

          <motion.div
            className="float-card metric-float"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={
              ready
                ? reduce
                  ? { opacity: 1, x: 0 }
                  : { opacity: 1, x: 0, y: [0, 8, 0] }
                : undefined
            }
            transition={{
              opacity: { duration: 0.6, delay: 1.15 },
              x: { duration: 0.6, delay: 1.15 },
              y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
            }}
          >
            <div className="metric-ring" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="18" className="metric-ring-bg" />
                <circle cx="22" cy="22" r="18" className="metric-ring-fill" />
              </svg>
              <span>100</span>
            </div>
            <div className="float-copy">
              <strong>Lighthouse</strong>
              <small>Performance · A11y · SEO</small>
            </div>
          </motion.div>

          <div className="hero-stack" aria-label="Technologies we build with">
            <span>React</span>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Motion</span>
          </div>
        </motion.div>
      </div>

      <div className="container hero-foot">
        <a href="#about" className="scroll-cue">
          <span className="scroll-cue-text">Scroll to explore</span>
          <span className="scroll-cue-line" aria-hidden="true">
            <span />
          </span>
        </a>
        <span className="hero-loc">
          <span className="hero-loc-dot" aria-hidden="true" />
          Remote-first — working worldwide
        </span>
      </div>
    </section>
  )
}
