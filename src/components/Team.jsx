import { ArrowUpRight, Dribbble, Github, Instagram, Linkedin } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { TEAM } from '../data/site'

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  dribbble: Dribbble,
  instagram: Instagram,
}

export default function Team() {
  return (
    <section className="section team" id="team">
      <div className="container">
        <div className="team-head">
          <SectionHeader
            index="05"
            eyebrow="The people"
            title={
              <>
                The humans behind
                <br />
                the <em className="serif-accent">pixels.</em>
              </>
            }
          />
          <Reveal className="team-head-aside" delay={0.2}>
            <p className="section-lead">
              Four disciplines, one shared obsession: work we're proud to put our names on. You'll
              work with these faces directly.
            </p>
            <a href="mailto:careers@techwebdeveloper.studio" className="text-link">
              Come build with us
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="team-grid">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.08} amount={0.15}>
              <article className="team-card">
                <div className="team-photo">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role} at TechWebDeveloper`}
                    width="900"
                    height="1100"
                    loading="lazy"
                  />
                  <span className="team-photo-shade" aria-hidden="true" />
                  <span className="team-index">0{index + 1}</span>
                  <div className="team-socials">
                    {member.socials.map((social) => {
                      const Icon = SOCIAL_ICONS[social.icon]
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} on ${social.label}`}
                        >
                          <Icon size={15} />
                        </a>
                      )
                    })}
                  </div>
                </div>
                <div className="team-info">
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                  <span className="team-info-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <p className="team-bio">{member.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="team-hiring" delay={0.1}>
          <div className="team-hiring-left">
            <span className="hiring-pulse" aria-hidden="true" />
            <div>
              <strong>We're growing.</strong>
              <span>Senior Product Designer · Remote · Full-time</span>
            </div>
          </div>
          <a href="mailto:careers@techwebdeveloper.studio" className="btn btn--ghost btn--sm">
            See the role
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
