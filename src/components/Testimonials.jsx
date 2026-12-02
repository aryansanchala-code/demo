import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import Reveal from './ui/Reveal'
import { TEAM, TESTIMONIALS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [direction, setDirection] = useState(1)
  const reduce = useReducedMotion()
  const active = TESTIMONIALS[index]

  useEffect(() => {
    if (paused || reduce) return undefined
    const timer = window.setInterval(() => {
      setDirection(1)
      setIndex((current) => (current + 1) % TESTIMONIALS.length)
    }, 7500)
    return () => window.clearInterval(timer)
  }, [paused, reduce])

  const go = (step) => {
    setDirection(step)
    setIndex((current) => (current + step + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const jumpTo = (dotIndex) => {
    setDirection(dotIndex >= index ? 1 : -1)
    setIndex(dotIndex)
  }

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container testi-grid">
        <div className="testi-intro">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-index">06</span>
              <span className="eyebrow-dash" aria-hidden="true" />
              Kind words
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title" id="testimonials-title">
              Don't take our
              <br />
              word for it.
              <br />
              <em className="serif-accent">Take theirs.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="section-lead">
              We measure success in shipped products and long-term partnerships — not just pretty
              screenshots.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="testi-score">
            <div className="testi-avatars">
              {TEAM.slice(0, 3).map((member) => (
                <img key={member.name} src={member.image} alt="" width="36" height="36" loading="lazy" />
              ))}
              <span className="testi-avatar-more">+18</span>
            </div>
            <div>
              <div className="proof-stars">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
                <span>5.0</span>
              </div>
              <p>40+ engagements · 92% return for more</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="testi-card-wrap" delay={0.15} amount={0.15}>
          <div
            className={`testi-card ${paused ? 'is-paused' : ''}`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <span className="testi-quote-icon" aria-hidden="true">
              <Quote size={38} fill="currentColor" strokeWidth={0} />
            </span>

            <div className="testi-stage" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={active.name}
                  initial={reduce ? false : { opacity: 0, x: direction * 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: direction * -32 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <div className="testi-stars" aria-label={`${active.rating} out of 5 stars`}>
                    {Array.from({ length: active.rating }).map((_, starIndex) => (
                      <Star key={starIndex} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote>{active.quote}</blockquote>
                  <figcaption>
                    <span className="testi-initials" aria-hidden="true">
                      {active.initials}
                    </span>
                    <div>
                      <strong>{active.name}</strong>
                      <span>
                        {active.role} · {active.company}
                      </span>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <span
              className="testi-progress"
              key={`${active.name}-${index}-${paused}`}
              aria-hidden="true"
            >
              <span />
            </span>

            <div className="testi-controls">
              <div className="testi-dots">
                {TESTIMONIALS.map((item, dotIndex) => (
                  <button
                    key={item.name}
                    type="button"
                    className={dotIndex === index ? 'is-active' : ''}
                    aria-label={`Show testimonial from ${item.name}`}
                    aria-current={dotIndex === index}
                    onClick={() => jumpTo(dotIndex)}
                  />
                ))}
              </div>
              <div className="testi-arrows">
                <span className="testi-count">
                  0{index + 1} <i>/ 0{TESTIMONIALS.length}</i>
                </span>
                <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)}>
                  <ArrowLeft size={17} />
                </button>
                <button type="button" aria-label="Next testimonial" onClick={() => go(1)}>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
