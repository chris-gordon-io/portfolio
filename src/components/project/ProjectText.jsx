import { useReveal } from '../../hooks/useReveal'
import './ProjectComponents.css'

/**
 * ProjectText — two-column section: heading left, body right.
 *
 * @param {string}    heading      Section heading text. Supports JSX (e.g. spans for light weight).
 * @param {boolean}   accent       Makes heading orange (topline / highlight use).
 * @param {boolean}   slim         Removes top padding (use after an image section).
 * @param {ReactNode} children     Body content — <p>, lists, checklists, etc.
 */
export default function ProjectText({ heading, accent = false, slim = false, children }) {
  // The section itself stays put; only the text inside animates (rise + un-blur + fade,
  // staggered), triggered once the text block is properly in view. See .pc-text-reveal.
  const ref = useReveal({ threshold: 0.25, rootMargin: '0px 0px -12% 0px' })
  return (
    <div className={`pc-section${slim ? ' pc-section--slim' : ''}`} data-dev-component={`Text${typeof heading === 'string' ? ` — ${heading}` : ''}`}>
      <div ref={ref} className="pc-content-block pc-text-reveal">
        <div className="pc-col-heading">
          <h2 className={`heading-3${accent ? ' accent' : ''}`}>{heading}</h2>
        </div>
        <div className="pc-col-body">
          {children}
        </div>
      </div>
    </div>
  )
}
