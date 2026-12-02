import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { PROJECTS, WORK_FILTERS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

function WorkCard({ project, onOpen, index = 0 }) {
  const reduce = useReducedMotion()
  const [tilt, setTilt] = useState('')

  const handleMove = (event) => {
    if (reduce) return
    const frame = event.currentTarget
    const rect = frame.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    frame.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    frame.style.setProperty('--my', `${event.clientY - rect.top}px`)
    setTilt(`perspective(1200px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg)`)
  }

  return (
    <motion.article
      layout
      className="work-card"
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.28), ease: EASE }}
    >
      <div
        className="work-frame"
        style={tilt ? { transform: tilt } : undefined}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt('')}
      >
        <ProjectVisual project={project} />
        <span className="work-veil" aria-hidden="true">
          <span className="work-view">
            View case study
            <ArrowUpRight size={16} />
          </span>
        </span>
        <button
          type="button"
          className="work-hit"
          onClick={() => onOpen(project)}
          aria-label={`Open the ${project.title} case study`}
        />
      </div>

      <div className="work-meta">
        <div>
          <h3>{project.title}</h3>
          <p>{project.subtitle}</p>
        </div>
        <div className="work-side">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
      </div>

      <div className="work-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const reduce = useReducedMotion()
  const lastFocus = useRef(null)
  const panelRef = useRef(null)

  const openCase = (project) => {
    lastFocus.current = document.activeElement
    setActive(project)
  }

  const closeCase = () => {
    setActive(null)
    window.setTimeout(() => lastFocus.current?.focus?.(), 60)
  }

  useEffect(() => {
    if (!active) return undefined
    document.body.classList.add('case-open')

    const onKey = (event) => {
      if (event.key === 'Escape') closeCase()
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('case-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  const goToContact = (event) => {
    event.preventDefault()
    setActive(null)
    window.setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', '#contact')
    }, 120)
  }

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="work-head">
          <SectionHeader
            index="03"
            eyebrow="Selected work"
            title={
              <>
                Work that
                <br />
                <em className="serif-accent">works.</em>
              </>
            }
          />
          <Reveal className="work-aside" delay={0.18}>
            <p className="section-lead">
              A few recent launches — from fintech dashboards to editorial storefronts. Every one
              shipped on time, and built to last.
            </p>
            <span className="work-range">2024 — 2026</span>
          </Reveal>
        </div>

        <Reveal className="work-toolbar" delay={0.1}>
          <div className="work-filters" role="group" aria-label="Filter projects by category">
            {WORK_FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                className={`filter-btn ${filter === option ? 'is-active' : ''}`}
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {filter === option && (
                  <motion.span
                    layoutId="work-filter-pill"
                    className="filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="filter-label">{option}</span>
              </button>
            ))}
          </div>
          <span className="work-count">
            {String(filtered.length).padStart(2, '0')} projects
          </span>
        </Reveal>

        <motion.div layout className="work-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, index) => (
              <WorkCard key={project.id} project={project} onOpen={openCase} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="work-foot" delay={0.1}>
          <span>Like what you see?</span>
          <a href="#contact" className="text-link">
            Let's build the next one
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="case-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCase}
            role="presentation"
          >
            <motion.div
              ref={panelRef}
              className="case-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" className="case-close" onClick={closeCase} aria-label="Close case study" autoFocus>
                <X size={18} />
              </button>

              <div className="case-visual">
                <ProjectVisual project={active} />
              </div>

              <div className="case-content">
                <span className="case-kicker">
                  {active.category} · {active.year}
                </span>
                <h3 id="case-title">{active.title}</h3>
                <p className="case-subtitle">{active.subtitle}</p>
                <p className="case-summary">{active.summary}</p>

                <div className="case-results">
                  {active.results.map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                <div className="case-services">
                  <span>What we did</span>
                  <ul>
                    {active.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <a href="#contact" className="btn btn--primary case-cta" onClick={goToContact}>
                  Build something like this
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
