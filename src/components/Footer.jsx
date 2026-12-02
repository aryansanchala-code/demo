import { useState } from 'react'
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

export default function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')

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
        <div className="footer-brand">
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
        </div>

        <div className="footer-links">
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
        </div>

        <div className="footer-news">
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
        </div>
      </div>

      <div className="footer-mark-wrap" aria-hidden="true">
        <span className="footer-mark">
          TECHWEB<span>DEVELOPER</span>
        </span>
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
