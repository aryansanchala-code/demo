import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Dribbble, Github, Instagram, Linkedin } from 'lucide-react'
import Logo from './ui/Logo'
import Magnetic from './ui/Magnetic'
import { NAV_LINKS, SOCIALS } from '../data/site'

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  dribbble: Dribbble,
  instagram: Instagram,
}

const EASE = [0.22, 1, 0.36, 1]

export default function Head() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const goTo = (event, href) => {
    event.preventDefault()
    setOpen(false)
    window.setTimeout(() => {
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.replaceState(null, '', href)
      }
    }, 90)
  }

  return (
    <header className={`site-head ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="head-inner">
        <Logo />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? 'is-active' : ''}
              onClick={(event) => goTo(event, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="head-actions">
          <span className="head-status">
            <span className="pulse-dot" aria-hidden="true" />
            Booking Q1 2027
          </span>
          <Magnetic
            as="a"
            href="#contact"
            className="head-cta"
            strength={0.24}
            onClick={(event) => goTo(event, '#contact')}
          >
            Start a project
            <ArrowUpRight size={15} aria-hidden="true" />
          </Magnetic>

          <button
            type="button"
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="mobile-menu-inner">
              <nav aria-label="Mobile navigation">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => goTo(event, link.href)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ delay: 0.12 + index * 0.055, duration: 0.5, ease: EASE }}
                  >
                    <span className="mm-index">0{index + 1}</span>
                    <span className="mm-label">{link.label}</span>
                    <ArrowUpRight className="mm-arrow" size={22} aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mobile-menu-foot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
              >
                <div>
                  <span className="mm-foot-label">Got an idea?</span>
                  <a href="mailto:hello@techwebdeveloper.studio" className="mm-email">
                    hello@techwebdeveloper.studio
                  </a>
                </div>
                <div className="mm-socials">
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
                        <Icon size={17} />
                      </a>
                    )
                  })}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
