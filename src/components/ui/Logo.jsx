import { useId } from 'react'

export default function Logo({ compact = false, className = '' }) {
  const rawId = useId()
  const id = `logo-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`

  return (
    <a className={`brand ${className}`} href="#home" aria-label="TechWebDeveloper — back to top">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="0.55" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <rect x="1.25" y="1.25" width="61.5" height="61.5" rx="17" fill="rgba(124,92,255,0.07)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M24 20 L13 32 L24 44" stroke={`url(#${id})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 20 L51 32 L40 44" stroke={`url(#${id})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 16 L28 48" stroke={`url(#${id})`} strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">
          TechWeb<span className="brand-accent">Developer</span>
        </span>
        {!compact && <span className="brand-sub">Digital product studio</span>}
      </span>
    </a>
  )
}
