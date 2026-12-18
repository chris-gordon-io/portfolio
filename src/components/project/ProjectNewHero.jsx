import { useReveal } from '../../hooks/useReveal'
import ProjectHero from './ProjectHero'
import './ProjectComponents.css'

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
            <p className="pc-newhero-subtitle">{subtitle}</p>
          </div>
          {details.length > 0 && (
            <div className="pc-newhero-details">
              {details.map((d, i) => (
                <div key={i} className="pc-newhero-detail">
                  <span className="pc-newhero-detail-label">{d.label}</span>
                  <span className="pc-newhero-detail-value">{d.value}</span>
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
