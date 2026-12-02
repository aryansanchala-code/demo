import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { PROCESS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

export default function Process() {
  const reduce = useReducedMotion()

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="process-head">
          <SectionHeader
            index="04"
            eyebrow="How we work"
            title={
              <>
                A calm, transparent
                <br />
                path to <em className="serif-accent">launch.</em>
              </>
            }
            lead="No mystery. No runway surprises. Just a proven rhythm that gets your product into the world — beautifully."
          />
          <Reveal className="process-stamp" delay={0.2}>
            <span className="process-stamp-ring" aria-hidden="true" />
            <span className="process-stamp-value">12</span>
            <span className="process-stamp-label">
              weeks to
              <br />
              launch, avg.
            </span>
          </Reveal>
        </div>

        <div className="process-grid">
          {PROCESS.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal key={step.step} className="process-reveal" delay={index * 0.1}>
                <article className="process-step">
                  <div className="process-rail" aria-hidden="true">
                    <span className="process-node">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    {index < PROCESS.length - 1 && (
                      <motion.span
                        className="process-line"
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.9, delay: 0.15 + index * 0.1, ease: EASE }}
                      />
                    )}
                  </div>
                  <span className="process-number">{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <ul>
                    {step.items.map((item) => (
                      <li key={item}>
                        <Plus size={12} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="process-foot" delay={0.1}>
          <div>
            <span className="process-foot-title">Not sure where to start?</span>
            <span className="process-foot-copy">
              Book a free 30-minute strategy call. We'll map the next step together.
            </span>
          </div>
          <a href="#contact" className="btn btn--ghost">
            Book a call
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
