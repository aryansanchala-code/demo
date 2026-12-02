import { useId } from 'react'
import { asset } from '../utils/asset'

function NovaVisual() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const areaId = `nova-area-${uid}`

  return (
    <div className="pv pv-nova">
      <div className="pv-window pv-window--nova">
        <div className="pv-chrome">
          <span className="pv-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">app.novafinance.io</span>
          <span className="pv-chrome-tag pv-chrome-tag--green">Live</span>
        </div>

        <div className="pv-nova-app">
          <aside className="pv-nova-side" aria-hidden="true">
            <span className="pv-nova-logo">N</span>
            <span className="pv-side-item is-active" />
            <span className="pv-side-item" />
            <span className="pv-side-item" />
            <span className="pv-side-item" />
            <span className="pv-side-spacer" />
            <span className="pv-side-avatar" />
          </aside>

          <div className="pv-nova-main">
            <div className="pv-nova-head">
              <div>
                <small>Dashboard</small>
                <strong>Good morning, Alex</strong>
              </div>
              <span className="pv-nova-cta">+ New transfer</span>
            </div>

            <div className="pv-nova-stats">
              <div className="pv-stat pv-stat--main">
                <small>Total balance</small>
                <strong>
                  $128,420<span>.50</span>
                </strong>
                <em>↗ 12.4% this month</em>
              </div>
              <div className="pv-stat">
                <small>Revenue</small>
                <strong>$24.8k</strong>
                <em>↗ 8.2%</em>
              </div>
              <div className="pv-stat">
                <small>Runway</small>
                <strong>18 mo</strong>
                <em className="is-neutral">On track</em>
              </div>
            </div>

            <div className="pv-nova-chart">
              <div className="pv-chart-head">
                <span>Cash flow</span>
                <div className="pv-chart-tabs">
                  <span>1W</span>
                  <span className="is-active">1M</span>
                  <span>1Y</span>
                </div>
              </div>
              <svg viewBox="0 0 520 140" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 112 C 28 102, 48 108, 76 88 S 122 94, 152 72 S 206 80, 238 54 S 298 64, 330 38 S 388 48, 420 26 S 478 34, 520 12 L520 140 L0 140 Z"
                  fill={`url(#${areaId})`}
                />
                <path
                  d="M0 112 C 28 102, 48 108, 76 88 S 122 94, 152 72 S 206 80, 238 54 S 298 64, 330 38 S 388 48, 420 26 S 478 34, 520 12"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="330" cy="38" r="3.5" fill="#05060b" stroke="#22d3ee" strokeWidth="2" />
              </svg>
              <div className="pv-chart-tooltip" aria-hidden="true">
                <span>Mar 18</span>
                <strong>$42,860</strong>
              </div>
            </div>

            <div className="pv-nova-bottom">
              <div className="pv-tx">
                <span className="pv-tx-icon pv-tx-icon--violet">S</span>
                <div>
                  <b>Stripe payout</b>
                  <small>Today · 09:41</small>
                </div>
                <em>+$8,240</em>
              </div>
              <div className="pv-tx">
                <span className="pv-tx-icon pv-tx-icon--pink">F</span>
                <div>
                  <b>Figma annual</b>
                  <small>Yesterday · 16:20</small>
                </div>
                <em className="is-down">−$1,440</em>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AtelierVisual() {
  return (
    <div className="pv pv-atelier">
      <div className="pv-window pv-window--atelier">
        <div className="pv-chrome pv-chrome--light">
          <span className="pv-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">ateliernoor.com</span>
          <span className="pv-chrome-tag">Shop</span>
        </div>

        <div className="pv-shop">
          <div className="pv-shop-nav">
            <b>ATELIER NOOR</b>
            <span className="pv-shop-links">New in&nbsp;&nbsp;&nbsp;Women&nbsp;&nbsp;&nbsp;Objects&nbsp;&nbsp;&nbsp;Journal</span>
            <span className="pv-shop-bag">Bag (0)</span>
          </div>

          <div className="pv-shop-hero">
            <img src={asset('/images/fashion.jpg')} alt="" loading="lazy" />
            <span className="pv-shop-shade" aria-hidden="true" />
            <div className="pv-shop-copy">
              <small>Spring / Summer 26</small>
              <h4>
                Soft structure,
                <br />
                <em>bold form.</em>
              </h4>
              <span className="pv-shop-link">
                Explore the collection <i>→</i>
              </span>
            </div>
            <span className="pv-shop-tag">Campaign 01</span>
          </div>

          <div className="pv-shop-row">
            <div className="pv-product">
              <img
                src={asset('/images/fashion.jpg')}
                alt=""
                loading="lazy"
                style={{ objectPosition: '20% 20%' }}
              />
              <span>Quilted tote — $420</span>
            </div>
            <div className="pv-product pv-product--tone">
              <span className="pv-swatch" aria-hidden="true" />
              <span>Silk shirt — $280</span>
            </div>
            <div className="pv-product">
              <img
                src={asset('/images/fashion.jpg')}
                alt=""
                loading="lazy"
                style={{ objectPosition: '70% 30%' }}
              />
              <span>Tailored trouser — $340</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LedgerlyVisual() {
  return (
    <div className="pv pv-ai">
      <span className="pv-ai-glow" aria-hidden="true" />
      <div className="pv-window pv-window--ai">
        <div className="pv-chrome">
          <span className="pv-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">app.ledgerly.ai</span>
          <span className="pv-chrome-tag pv-chrome-tag--green">Beta</span>
        </div>

        <div className="pv-ai-app">
          <aside className="pv-ai-side" aria-hidden="true">
            <span className="pv-ai-logo">L</span>
            <span className="pv-side-item is-active" />
            <span className="pv-side-item" />
            <span className="pv-side-item" />
            <span className="pv-side-spacer" />
            <span className="pv-side-avatar" />
          </aside>

          <div className="pv-ai-main">
            <div className="pv-ai-top">
              <div>
                <small>Workspace</small>
                <strong>
                  Ledgerly <span>Copilot</span>
                </strong>
              </div>
              <span className="pv-ai-online">
                <i /> Online
              </span>
            </div>

            <div className="pv-chat">
              <div className="pv-msg pv-msg--user">
                Summarise Q4 spend and flag anything unusual.
              </div>
              <div className="pv-msg pv-msg--ai">
                <span className="pv-ai-orb" aria-hidden="true" />
                <div>
                  <b>Ledgerly</b>
                  <p>
                    Q4 spend is <em>8.2% under budget</em>. I found two anomalies worth a look:
                  </p>
                  <div className="pv-insight">
                    <span>!</span> Duplicate SaaS charge — $1,240
                  </div>
                  <div className="pv-insight">
                    <span>!</span> Uncategorised travel — $3,860
                  </div>
                </div>
              </div>
            </div>

            <div className="pv-composer">
              <span>Ask your books anything…</span>
              <i>↑</i>
            </div>
            <div className="pv-ai-chips">
              <span>Forecast Q1</span>
              <span>Find leaks</span>
              <span>Export report</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PulseFitVisual() {
  return (
    <div className="pv pv-fitness">
      <span className="pv-fit-glow" aria-hidden="true" />

      <div className="pv-phone pv-phone--back" aria-hidden="true">
        <span className="pv-phone-notch" />
        <div className="pv-fit-head">
          <small>This week</small>
          <b>Strong start.</b>
        </div>
        <div className="pv-fit-bars">
          {[62, 44, 88, 56, 92, 38, 70].map((height, index) => (
            <span key={index} style={{ height: `${height}%` }} className={index === 4 ? 'is-active' : ''} />
          ))}
        </div>
        <div className="pv-fit-days">
          <span>M</span>
          <span>T</span>
          <span>W</span>
          <span>T</span>
          <span>F</span>
          <span>S</span>
          <span>S</span>
        </div>
        <div className="pv-fit-list">
          <div>
            Push day <span>45m</span>
          </div>
          <div>
            Mobility <span>15m</span>
          </div>
        </div>
      </div>

      <div className="pv-phone pv-phone--front">
        <span className="pv-phone-notch" />
        <div className="pv-fit-photo">
          <img src={asset('/images/fitness.jpg')} alt="" loading="lazy" />
          <span className="pv-fit-shade" aria-hidden="true" />
          <div className="pv-fit-rings">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="46" className="pv-ring-bg" />
              <circle cx="60" cy="60" r="46" className="pv-ring-fill pv-ring-fill--1" />
              <circle cx="60" cy="60" r="35" className="pv-ring-bg" />
              <circle cx="60" cy="60" r="35" className="pv-ring-fill pv-ring-fill--2" />
            </svg>
            <b>82%</b>
            <small>daily goal</small>
          </div>
          <span className="pv-fit-tag">Upper body · 45 min</span>
        </div>
        <div className="pv-fit-stats">
          <div>
            <small>Calories</small>
            <b>684</b>
          </div>
          <div>
            <small>Streak</small>
            <b>24 days</b>
          </div>
        </div>
        <div className="pv-fit-cta">Start session</div>
      </div>

      <span className="pv-fit-float">
        <b>+12%</b> strength this month
      </span>
    </div>
  )
}

export default function ProjectVisual({ project }) {
  switch (project.id) {
    case 'nova':
      return <NovaVisual />
    case 'atelier':
      return <AtelierVisual />
    case 'ledgerly':
      return <LedgerlyVisual />
    case 'pulsefit':
      return <PulseFitVisual />
    default:
      return null
  }
}
