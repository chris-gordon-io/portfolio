import { createPortal } from 'react-dom'
import './ProjectCursor.css'

export default function ProjectCursor({ x, y, label, locked }) {
  // Projects that aren't ready show just a padlock
  if (locked) {
    return createPortal(
      <div className="project-cursor project-cursor--locked" style={{ left: x, top: y }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
        </svg>
      </div>,
      document.body
    )
  }
  return createPortal(
    <div className="project-cursor" style={{ left: x, top: y }}>
      <span className="project-cursor-label">{label}</span>
      <svg className="project-cursor-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <line x1="2" y1="8" x2="13" y2="8" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round"/>
        <polyline points="9,4 13,8 9,12" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>,
    document.body
  )
}
