import { ArrowRight, Check } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import Counter from './ui/Counter'
import { STATS } from '../data/site'
import { asset } from '../utils/asset'

const HIGHLIGHTS = [
  'Design and engineering in the same room',
  'Direct access to the people doing the work',
  'Weekly demos — no black boxes, no surprises',
  'Performance and accessibility baked in, not bolted on',
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <Reveal className="about-media-col" y={40} amount={0.15}>
          <div className="about-media">
            <img
              src={asset('/images/studio.jpg')}
              alt="The TechWebDeveloper team collaborating around a studio table"
              width="1200"
              height="1400"
              loading="lazy"
            />
            <span className="about-media-tint" aria-hidden="true" />
            <span className="about-tag">
              <span className="pulse-dot" aria-hidden="true" />
              The studio · 2026
            </span>
            <span className="about-badge">
              <span className="about-badge-value">9+</span>
              <span className="about-badge-label">
                years of shipping
                <br />
                the internet
              </span>
            </span>
            <div className="about-float">
              <span className="about-float-mark serif-accent" aria-hidden="true">
                “
              </span>
              <p>
                Small by design.
                <br />
                <em className="serif-accent">Senior by default.</em>
              </p>
              <span className="about-float-by">— Sofia, founder</span>
            </div>
          </div>
        </Reveal>

        <div className="about-copy">
          <SectionHeader
            index="01"
            eyebrow="Who we are"
            title={
              <>
                A senior studio built
                <br />
                for <em className="serif-accent">bold ideas.</em>
              </>
            }
          />

          <Reveal delay={0.2}>
            <p className="about-text">
              We're a tight-knit team of designers, engineers and strategists who believe the web
              deserves better than templates. Since 2017 we've partnered with founders and product
              teams to turn ambitious ideas into digital experiences that feel inevitable.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="about-text about-text--muted">
              No account managers. No hand-offs to juniors. Just the people who design and build
              your product, in the room with you from kickoff to launch — and long after.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="about-list">
              {HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <span className="about-check" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <a href="#team" className="text-link">
              Meet the team
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <Reveal className="stats-row" amount={0.3}>
          {STATS.map((stat, index) => (
            <div className="stat" key={stat.label} style={{ '--i': index }}>
              <span className="stat-value">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
