import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import PillOverlay from '../components/PillOverlay'
import ChrisBubble from '../components/ChrisBubble'
import ProjectCursor from '../components/ProjectCursor'
import { useReveal } from '../hooks/useReveal'
import { useLineReveal } from '../hooks/useLineReveal'
import useHeroScrollFade from '../hooks/useHeroScrollFade'
import CGLogo from '../components/CGLogo'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Button from '../components/Button'
import HeroGlow from '../components/HeroGlow'
import BentoArrow from '../components/BentoArrow'
import sonyMusicLogo from '../assets/logos/sony-music.png'
import motorwayLogo from '../assets/logos/motorway.png'
import toyotaLogo from '../assets/logos/toyota.png'
import sainsburysLogo from '../assets/logos/sainsburys.png'
import './Home.css'
import './HomeHero.css'

function HeroPill({ src, icon, label, body, chip, variant = 'light', renderOverlay, cursor }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [chipCenter, setChipCenter] = useState({ cx: 0, cy: 0 })
  const spanRef = useRef(null)
  const [entryX, setEntryX] = useState(null)

  function handleMouseMove(e) {
    setPos({ x: e.clientX, y: e.clientY })
  }

  function handleMouseEnter(e) {
    if (spanRef.current) {
      const r = spanRef.current.getBoundingClientRect()
      setChipCenter({ cx: r.left + r.width / 2, cy: r.top + r.height / 2, rect: r })
      setEntryX(e.clientX)
    }
    setOpen(true)
  }

  return (
    <span
      ref={spanRef}
      className={`hero-pill hero-pill--${variant}`}
      style={cursor ? { cursor } : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setOpen(false)}
      onMouseMove={handleMouseMove}
    >
      {icon && <img className="brand-chip__logo" src={icon} alt="" />}
      {label}
      {open && renderOverlay && renderOverlay({ x: pos.x, y: pos.y, cx: chipCenter.cx, cy: chipCenter.cy, rect: chipCenter.rect, entryX })}
    </span>
  )
}

// Splits copy into word units (spaces stay as plain text so wrapping is
// unchanged) so useLineReveal can animate each rendered line separately.
function Words({ children }) {
  return children.split(/(\s+)/).map((t, i) =>
    t === '' || /^\s+$/.test(t) ? t : <span key={i} className="hx-unit">{t}</span>
  )
}

// Outlined brand chip (Mobbin-style): app-icon logo + name, inline with the copy.
function BrandChip({ name, logo, href }) {
  return (
    <a className="brand-chip" href={href} target="_blank" rel="noopener noreferrer">
      <img className="brand-chip__logo" src={logo} alt="" />
      {name}
      <BentoArrow size={14} className="brand-chip__arrow" />
    </a>
  )
}


// The phones are exported at the same pixel height, so each mockup is drawn at one
// shared scale: `artWidth` is its pixel width as a share of the widest (Tu, 1600px).
// `artShift` centres what you can see, since the shadow space in the exports is uneven.
const projects = [
  {
    to: '/project/motorway',
    name: 'Motorway top of funnel',
    description: 'Increasing conversion by 6+% through multiple A/B tests',
    tags: ['A/B testing', 'Web App', 'Growth'],
    background: 'linear-gradient(180deg, #0560CB 0%, #033067 100%)',
    art: '/images/work/motorway.png',
    artWidth: '47.5%', // 760 / 1600
    artShift: '0.55%',
  },
  {
    to: '/project/stepstone',
    name: 'Stepstone First Job Search',
    description: 'Turning a blank search into a personalised one',
    tags: ['Mobile', 'Onboarding', 'Growth'],
    background: 'linear-gradient(180deg, #C0E9E7 0%, #EFF0E8 100%)', // sampled from the job search card in the screens
    art: '/images/work/stepstone.webp',
    artWidth: '94.75%', // 1516 / 1600
    artShift: '5.21%',
    disabled: true, // no project page yet
  },
  {
    to: '/project/benchmark',
    name: 'Benchmark Estimating Platform',
    description: 'Web App for managing cost and carbon',
    tags: ['Web App', 'B2B SaaS', 'Design System'],
    background: 'linear-gradient(180deg, #5CD29D 0%, #469E76 100%)',
    art: '/images/work/benchmark.png',
    artShift: '2.13%',
  },
  {
    to: '/project/toyota',
    name: 'Toyota One App Onboarding',
    description: 'Shifting the goal from education to speed',
    tags: ['App', 'User Interviews'],
    background: 'linear-gradient(180deg, #EA0A1E 0%, #B00817 100%)',
    art: '/images/work/toyota.webp',
    artWidth: '83.5%', // 1336 / 1600
    artShift: '2.23%',
    disabled: true,
  },
  {
    to: '/project/tu-help-pages',
    name: 'Tu Help Experience',
    description: 'Reimagining the Help experience for TU Web',
    tags: ['Benchmarking', 'Design System', 'Cross Squad'],
    background: 'linear-gradient(180deg, #52525E 0%, #010101 100%)',
    art: '/images/work/tu.webp',
    artShift: '6.4%',
  },
]

function ProjectCardWithCursor({ project }) {
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    return () => document.body.removeAttribute('data-cursor-hidden')
  }, [])

  return (
    <div>
      <Link
        to={project.to}
        className="project-card"
        style={hovered ? { cursor: 'none' } : undefined}
        onClick={e => { if (project.disabled) e.preventDefault() }}
        onMouseEnter={e => { setPos({ x: e.clientX, y: e.clientY }); setHovered(true); document.body.setAttribute('data-cursor-hidden', 'true') }}
        onMouseLeave={() => { setHovered(false); document.body.removeAttribute('data-cursor-hidden') }}
        onMouseMove={e => setPos({ x: e.clientX, y: e.clientY })}
      >
        {/* Background is CSS; `art` is a stand-alone (transparent) image on top of it */}
        <div className="project-image" style={{ background: project.background }}>
          {project.art && <img src={project.art} alt={project.name} style={{ width: project.artWidth, transform: project.artShift && `translateY(${project.artShift})` }} />}
        </div>
        <div className="project-info">
          <span className="project-name">{project.name}</span>
          <p className="project-description">{project.description}</p>
          <ul className="project-tags">
            {project.tags.map(tag => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        {hovered && (
          <ProjectCursor
            x={pos.x}
            y={pos.y}
            label={project.name}
            locked={project.disabled}
          />
        )}
      </Link>
    </div>
  )
}

// Horizontal, snapping row of project cards: swipe / trackpad, or the arrows for mouse users.
function ProjectCarousel({ projects }) {
  const ref = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = ref.current
    if (!el) return
    setEdge({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 1,
    })
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const step = dir => {
    const el = ref.current
    const card = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <div className="project-carousel">
      <div className="carousel-arrows">
        <button type="button" className="carousel-arrow" aria-label="Previous projects" disabled={edge.start} onClick={() => step(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" className="carousel-arrow" aria-label="Next projects" disabled={edge.end} onClick={() => step(1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div id="project-grid" ref={ref} className="project-grid" onScroll={update} data-lenis-prevent-horizontal>
        {projects.map(project => (
          <ProjectCardWithCursor key={project.to} project={project} />
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const heroRef = useLineReveal()
  useHeroScrollFade()

  return (
    <div className="home">

      <Nav />

      {/* Hero */}
      <section className="hero">
        <HeroGlow />
        <div ref={heroRef} className="hero-text hx-copy is-measuring">
          <h1>
            <Words>{"Hi, I'm "}</Words>
            <span className="hx-keep hx-unit"><HeroPill
              src="https://framerusercontent.com/images/7JaK76epjAcaHSNBbj2wWGOWQI.jpeg"
              label="Chris"
              variant="chip"
              cursor="none"
              renderOverlay={({ x, y }) => <ChrisBubble x={x} y={y} />}
            />,</span>
            <Words>{' currently a Lead Product Designer across Data and Insights '}</Words>
            <span className="hx-keep hx-unit">at <BrandChip name="Sony Music" logo={sonyMusicLogo} href="https://www.sonymusic.com" />.</span>
          </h1>
          <p>
            <Words>{'Previously at UK start '}</Words>
            <span className="hx-keep hx-unit">up <BrandChip name="Motorway" logo={motorwayLogo} href="https://www.motorway.co.uk" /></span>{' '}
            <span className="hx-keep hx-unit">and <BrandChip name="Toyota" logo={toyotaLogo} href="https://www.toyota.com" />,</span>
            <Words>{' working on onboarding and funnel conversion.'}</Words>
          </p>
          <p>
            <Words>{'Before that I was '}</Words>
            <span className="hx-keep hx-unit">at <BrandChip name="Sainsbury's" logo={sainsburysLogo} href="https://www.sainsburys.co.uk" />,</span>
            <Words>{' leading strategy across multiple squads.'}</Words>
          </p>
        </div>

        {/* Secondary CTA, 12px above the project card container */}
        <Button
          variant="secondary"
          size="sm"
          className="hero-cta"
          onClick={() => {
            if (window.lenis) window.lenis.scrollTo('#work')
            else document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Selected work
        </Button>
      </section>

      {/* Work — cards stagger in on scroll */}
      <section id="work" className="work">
        <div className="work-bottom">
          <ProjectCarousel projects={projects} />
          <Footer />
        </div>
      </section>

    </div>
  )
}
