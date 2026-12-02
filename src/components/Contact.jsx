import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Dribbble,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { CONTACT_DETAILS, SOCIALS } from '../data/site'

const DETAIL_ICONS = { mail: Mail, phone: Phone, pin: MapPin }
const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, dribbble: Dribbble, instagram: Instagram }
const BUDGETS = ['$10k – $25k', '$25k – $50k', '$50k – $100k', '$100k +']

const EMPTY_FORM = { name: '', email: '', budget: '$25k – $50k', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (form.message.trim().length < 12) {
      next.message = 'A sentence or two about the project helps us prepare.'
    }
    return next
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        const first = document.querySelector('.contact-form [aria-invalid="true"]')
        first?.focus()
      })
      return
    }
    setStatus('sending')
    timer.current = window.setTimeout(() => setStatus('sent'), 1300)
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact-bg" aria-hidden="true">
        <span className="contact-blob contact-blob-1" />
        <span className="contact-blob contact-blob-2" />
        <span className="contact-grid" />
      </div>

      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHeader
            index="07"
            eyebrow="Start something"
            title={
              <>
                Have an idea?
                <br />
                Let's make it <em className="serif-accent">real.</em>
              </>
            }
            lead="Tell us where you want to go. We'll reply within one business day with honest thoughts and a clear next step — no hard sell."
          />

          <Reveal delay={0.22}>
            <div className="contact-details">
              {CONTACT_DETAILS.map((detail) => {
                const Icon = DETAIL_ICONS[detail.icon]
                const content = (
                  <>
                    <span className="contact-detail-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <span>
                      <small>{detail.label}</small>
                      <strong>{detail.value}</strong>
                    </span>
                  </>
                )
                return detail.href ? (
                  <a key={detail.label} href={detail.href} className="contact-detail">
                    {content}
                  </a>
                ) : (
                  <div key={detail.label} className="contact-detail">
                    {content}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.3} className="contact-meta">
            <span className="contact-availability">
              <span className="pulse-dot" aria-hidden="true" />
              Booking Q1 2027 — 2 project slots
            </span>
            <div className="contact-socials">
              <span>Follow along</span>
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </Reveal>
        </div>

        <Reveal className="contact-form-wrap" delay={0.15} amount={0.1}>
          <div className="contact-form-card">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' ? (
                <motion.div
                  key="success"
                  className="form-success"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.span
                    className="form-success-icon"
                    initial={{ scale: 0.5, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                  >
                    <Check size={28} strokeWidth={2.5} />
                  </motion.span>
                  <span className="form-kicker">Enquiry received</span>
                  <h3>Good things start here.</h3>
                  <p>
                    Thanks{form.name ? `, ${form.name.split(' ')[0]}` : ''} — your note is in our
                    inbox. We read every enquiry personally and will reply within one business day.
                  </p>
                  <button type="button" className="btn btn--ghost" onClick={reset}>
                    Send another enquiry
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-head">
                    <div>
                      <span className="form-kicker">Project enquiry</span>
                      <h3>Tell us what you're building.</h3>
                    </div>
                    <span className="form-slots">
                      <span className="pulse-dot" aria-hidden="true" />2 slots left
                    </span>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="cf-name">Your name</label>
                      <input
                        id="cf-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jordan Lee"
                        value={form.name}
                        onChange={update('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'cf-name-error' : undefined}
                      />
                      {errors.name && (
                        <span className="form-error" id="cf-name-error">
                          {errors.name}
                        </span>
                      )}
                    </div>
                    <div className="form-field">
                      <label htmlFor="cf-email">Email</label>
                      <input
                        id="cf-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jordan@company.com"
                        value={form.email}
                        onChange={update('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'cf-email-error' : undefined}
                      />
                      {errors.email && (
                        <span className="form-error" id="cf-email-error">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <fieldset className="form-field form-field--full form-fieldset">
                    <legend>Budget range</legend>
                    <div className="budget-grid">
                      {BUDGETS.map((budget) => (
                        <label
                          key={budget}
                          className={`budget-pill ${form.budget === budget ? 'is-selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="budget"
                            value={budget}
                            checked={form.budget === budget}
                            onChange={update('budget')}
                          />
                          {budget}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="form-field form-field--full">
                    <div className="form-label-row">
                      <label htmlFor="cf-message">About the project</label>
                      <span>{form.message.length}/600</span>
                    </div>
                    <textarea
                      id="cf-message"
                      name="message"
                      rows={4}
                      maxLength={600}
                      placeholder="What are you building, who is it for, and what does success look like?"
                      value={form.message}
                      onChange={update('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'cf-message-error' : undefined}
                    />
                    {errors.message && (
                      <span className="form-error" id="cf-message-error">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn--primary form-submit"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send enquiry
                        <span className="btn-icon">
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </span>
                      </>
                    )}
                  </button>

                  <p className="form-note">
                    <ShieldCheck size={14} aria-hidden="true" />
                    Your details stay private. Zero spam, zero sales sequences.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
