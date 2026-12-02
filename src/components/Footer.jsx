import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Dribbble,
  Github,
  Instagram,
  Linkedin,
} from 'lucide-react'
import Logo from './ui/Logo'
import { SOCIALS } from '../data/site'

const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, dribbble: Dribbble, instagram: Instagram }
const EASE = [0.22, 1, 0.36, 1]

export default function Footer() {
  const reduce = useReducedMotion()
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')

  const reveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.75, delay, ease: EASE },
        }

  const subscribe = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState('error')
      return
    }
    setState('done')
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="container footer-top">
        <motion.div className="footer-brand" {...reveal()}>
          <Logo />
          <p>
            We design and build digital experiences that move people — and move business forward.
            Senior craft, no hand-offs, shipped with care.
          </p>
          <div className="footer-socials">
            {SOCIALS.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`TechWebDeveloper on ${social.label}`}
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.div className="footer-links" {...reveal(0.08)}>
          <div>
            <h4>Studio</h4>
            <a href="#about">About</a>
            <a href="#work">Selected work</a>
            <a href="#team">The team</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h4>Services</h4>
            <a href="#services">Web development</a>
            <a href="#services">UI / UX design</a>
            <a href="#services">Mobile apps</a>
            <a href="#services">AI integrations</a>
          </div>
          <div>
            <h4>Say hello</h4>
            <a href="mailto:hello@techwebdeveloper.studio">hello@techwebdeveloper.studio</a>
            <a href="tel:+14155550132">+1 (415) 555-0132</a>
            <span className="footer-loc">Remote-first · Worldwide</span>
            <a href="#contact" className="footer-book">
              Book a discovery call
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div className="footer-news" {...reveal(0.16)}>
          <h4>The studio note</h4>
          <p>A short monthly email on craft, code and shipping better products.</p>
          {state === 'done' ? (
            <p className="newsletter-success" role="status">
              <CheckCircle2 size={16} aria-hidden="true" />
              You're on the list. Welcome to the studio.
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={subscribe} noValidate>
              <label htmlFor="newsletter-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                placeholder="you@company.com"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (state === 'error') setState('idle')
                }}
                aria-invalid={state === 'error'}
                aria-describedby={state === 'error' ? 'newsletter-error' : undefined}
              />
              <button type="submit" aria-label="Subscribe to the studio note">
                <ArrowUpRight size={16} />
              </button>
            </form>
          )}
          {state === 'error' && (
            <span className="newsletter-error" id="newsletter-error" role="alert">
              Please enter a valid email address.
            </span>
          )}
          <span className="footer-news-note">No noise. Unsubscribe any time.</span>
        </motion.div>
      </div>

      <div className="footer-mark-wrap" aria-hidden="true">
        <motion.span
          className="footer-mark"
          initial={reduce ? false : { y: '34%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.15, ease: EASE }}
        >
          TECHWEB<span>DEVELOPER</span>
        </motion.span>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 TechWebDeveloper. All rights reserved.</span>
        <span className="footer-made">Designed &amp; built in React · Motion</span>
        <span className="footer-status">
          <span className="pulse-dot" aria-hidden="true" />
          Available for Q1 2027
        </span>
      </div>
    </footer>
  )
}
