import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { SERVICES } from '../data/site'

function handleSpotlight(event) {
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  card.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="split-head">
          <SectionHeader
            index="02"
            eyebrow="What we do"
            title={
              <>
                Everything you need
                <br />
                to <em className="serif-accent">ship.</em>
              </>
            }
          />
          <Reveal className="split-aside" delay={0.2}>
            <p className="section-lead">
              One senior team across strategy, design and engineering. Fewer hand-offs, better
              products, faster launches.
            </p>
            <a href="#contact" className="text-link">
              Book a discovery call
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={index * 0.06} className="service-reveal">
                <article className="service-card" onMouseMove={handleSpotlight}>
                  <div className="service-top">
                    <span className="service-index">0{index + 1}</span>
                    <span className="service-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="service-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="services-foot" delay={0.1}>
          <span>Strategy · Brand · Product · Engineering · Growth</span>
          <span className="services-foot-note">One team, end to end.</span>
        </Reveal>
      </div>
    </section>
  )
}
