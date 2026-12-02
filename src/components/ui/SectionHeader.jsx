import Reveal from './Reveal'

export default function SectionHeader({ index, eyebrow, title, lead, center = false, className = '' }) {
  return (
    <div className={`section-head ${center ? 'is-center' : ''} ${className}`}>
      <Reveal className="section-eyebrow">
        <span className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-dash" aria-hidden="true" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08} blur={7}>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.16}>
          <p className="section-lead">{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
