import { useReveal } from '../../hooks/useReveal'
import ProjectHero from './ProjectHero'
import './ProjectComponents.css'

// Small 16px line icons for the key-fact cards. A detail picks one with
// `icon` ('company' | 'role' | 'timeline'); otherwise it's guessed from the label.
const ICONS = {
  company: (
    <>
      <path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17" />
      <path d="M3 21h18" />
      <path d="M9 7.5h2M13 7.5h2M9 11.5h2M13 11.5h2M10 21v-4.5h4V21" />
    </>
  ),
  role: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6z" />
    </>
  ),
  timeline: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
}

function iconName(d) {
  if (d.icon && ICONS[d.icon]) return d.icon
  const label = typeof d.label === 'string' ? d.label.toLowerCase() : ''
  if (/company|client|team/.test(label)) return 'company'
  if (/role|position/.test(label)) return 'role'
  if (/time|duration|year|date/.test(label)) return 'timeline'
  return null
}

function DetailIcon({ name }) {
  if (!name) return null
  return (
    <span className="pc-newhero-detail-icon" aria-hidden="true">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[name]}
      </svg>
    </span>
  )
}

/**
 * ProjectNewHero — the new project intro: title, summary and a 3-up of key
 * facts (company, role, timeline) inside the peach card.
 *
 * @param {string} title     Project title.
 * @param {string} subtitle  One-paragraph summary.
 * @param {Array}  details   [{ label, value }] — rendered as cards (3 fit the row).
 * @param {{ src: string, alt?: string }} image  Optional hero image, shown in a coloured card under the intro.
 * @param {string} background  CSS background (gradient or colour) for that card.
 * @param {boolean} wide      Wide image (desktop screenshots).
 */
export default function ProjectNewHero({ title, subtitle, details = [], image, background, wide }) {
  const ref = useReveal()
  return (
    <div className="pc-newhero-wrap" data-dev-component="New hero">
    <div ref={ref} className="pc-newhero-section reveal reveal--hero">
      <div className="pc-newhero">
        <div className="pc-newhero-content">
          <div className="pc-newhero-title">
            <h1 className="heading-1 pc-newhero-heading">{title}</h1>
            <p className="body-large pc-newhero-subtitle">{subtitle}</p>
          </div>
          {details.length > 0 && (
            <div className="pc-newhero-details">
              {details.map((d, i) => (
                <div key={i} className="pc-newhero-detail">
                  <DetailIcon name={iconName(d)} />
                  <div className="pc-newhero-detail-text">
                    <span className="body pc-newhero-detail-label">{d.label}</span>
                    <span className="body pc-newhero-detail-value">{d.value}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    {image && <ProjectHero background={background || undefined} image={image} wide={wide} devComponent={null} />}
    </div>
  )
}
