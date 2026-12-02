import { MARQUEE_ITEMS } from '../data/site'

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <section className="marquee-section" aria-label="The tools behind our work">
      <div className="container marquee-inner">
        <span className="marquee-label">
          <span className="marquee-label-dot" aria-hidden="true" />
          The toolkit
        </span>
        <div className="marquee">
          <div className="marquee-track">
            {items.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="marquee-item"
                aria-hidden={index >= MARQUEE_ITEMS.length}
              >
                {item}
                <span className="marquee-star" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
