import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import screen02 from '../../assets/toyota-onboarding/screen-02.png'
import screen04 from '../../assets/toyota-onboarding/screen-04.png'
import screen06 from '../../assets/toyota-onboarding/screen-06.png'
import backCircle from '../../assets/toyota-onboarding/back-circle-sm.svg'
import dotOn from '../../assets/toyota-onboarding/dot-on.svg'
import dotOff from '../../assets/toyota-onboarding/dot-off.svg'
import './ProjectStickyScreens.css'

// The whole composition is laid out at the Figma size and scaled to fit
const STAGE_W = 1252
const STAGE_H = 1058

// The three onboarding screens (design px, relative to the stage). `size` picks
// the small (329 wide) or large (375 wide) variant of the phone chrome.
const SCREENS = [
  {
    id: 'remote',
    size: 'sm',
    x: 134, y: 154,
    illustration: { src: screen02, x: 41.21, y: 84.18, size: 244.64 },
    title: ['Stay Connected Remotely'],
    body: ['Lock and unlock doors, start the engine, find your vehicle and monitor guest drivers all from your compatible smartphone.'],
    activeDot: 1,
  },
  {
    id: 'navigation',
    size: 'sm',
    x: 778, y: 152,
    illustration: { src: screen06, x: 42.09, y: 96.45, size: 244.64 },
    title: ['Never Get', 'Lost'],
    body: [
      'You’re in control of your journey.',
      'With Drive Connect, featuring Destination Assist, Intellegent Assist',
      'and Cloud Navigation, you can just',
      'focus on enjoying the drive.',
    ],
    activeDot: 3,
  },
  {
    // sits on top of the other two
    id: 'safety',
    size: 'lg',
    x: 433, y: 102,
    illustration: { src: screen04, x: 48, y: 110, size: 279 },
    title: ['Peace-of-mind', 'Anywhere'],
    body: ['Safety Connect can send assistance directly to your vehicle\'s GPS locations when the unexpected occurs - from accidents to your vehicle being stolen.'],
    activeDot: 2,
  },
]

// The post-it notes, in the order they stick on (top of the stage to the bottom,
// so they land one by one as the page scrolls down). `from` is the screen edge a
// note flies in from (all of them rise from the bottom); `curl` ('br' or 'bl') peels up
// that bottom corner.
const NOTES = [
  { text: 'Carousel - how discoverable are they? How many people even scroll them all?', x: 306, y: 0, from: 'bottom', tilt: -1.5 },
  { text: 'What are these things?', x: 1041, y: 46, from: 'bottom', tilt: 2, curl: 'bl' },
  { text: 'How much do they cost?', x: 0, y: 256, from: 'bottom', tilt: -2 },
  { text: 'Vague value prop - what do these things even do?', x: 1042, y: 443, from: 'bottom', tilt: 1.5 },
  { text: 'How long for?', x: 0, y: 522, from: 'bottom', tilt: 2.5, curl: 'br' },
  { text: 'Skip? So its nothing important?', x: 306, y: 848, from: 'bottom', tilt: -1 },
]

// How far you scroll while the screens are pinned, per note. Each note is scrubbed
// in over its own stretch of that scroll, one after another, with a short hold at
// the end before the block lets go.
const SCROLL_PER_NOTE = 240
const HOLD = 0.6 // extra "notes" worth of scroll at the end
const PIN_DISTANCE = (NOTES.length + HOLD) * SCROLL_PER_NOTE

// Note size in stage px, and how far past the screen edge a note starts
const NOTE_SIZE = 210
const OFFSCREEN = 40

const clamp01 = v => Math.min(1, Math.max(0, v))
const easeOut = t => 1 - Math.pow(1 - t, 3)

function Phone({ screen }) {
  const { size, x, y, illustration, title, body, activeDot } = screen
  const dots = [0, 1, 2, 3, 4]

  return (
    <div className={`pc-ss-phone pc-ss-phone--${size}`} style={{ left: x, top: y }}>
      <img
        className="pc-ss-illustration"
        src={illustration.src}
        alt=""
        style={{ left: illustration.x, top: illustration.y, width: illustration.size, height: illustration.size }}
      />

      <div className="pc-ss-nav">
        <span className="pc-ss-nav__drag" />
        <p className="pc-ss-nav__title">Connected Services</p>
        <img className="pc-ss-nav__back" src={backCircle} alt="" />
      </div>

      <div className="pc-ss-copy">
        <p className="pc-ss-copy__title">
          {title.map((line, i) => (
            <span key={i}>{line}{i < title.length - 1 && <br />}</span>
          ))}
        </p>
        <p className="pc-ss-copy__body">
          {body.map((line, i) => (
            <span key={i}>{line}{i < body.length - 1 && <br />}</span>
          ))}
        </p>
      </div>

      <div className="pc-ss-dots">
        {dots.map(d => <img key={d} src={d === activeDot ? dotOn : dotOff} alt="" />)}
      </div>

      <div className="pc-ss-skip">Skip</div>
    </div>
  )
}

/**
 * ProjectStickyScreens — the three Connected Services onboarding screens with
 * research post-it notes around them. The screens scroll into view, then stay
 * pinned while the notes stick on one by one, driven by the scroll position.
 *
 * @param {string} caption  Optional title, centred above the stage.
 */
export default function ProjectStickyScreens({ caption }) {
  const trackRef = useRef(null)
  const boxRef = useRef(null)
  const noteRefs = useRef([])
  const fitRef = useRef(null)
  const scaleRef = useRef(1)
  const [scale, setScale] = useState(1)

  // Fit the fixed-size stage into the space the pinned card leaves for it
  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = el
      const k = Math.max(0.1, Math.min(1, w / STAGE_W, h / STAGE_H))
      scaleRef.current = k
      setScale(k)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Scrub each note in as the pinned block scrolls
  useEffect(() => {
    const track = trackRef.current
    const notes = noteRefs.current
    if (!track) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const paint = () => {
      frame = 0
      const rect = track.getBoundingClientRect()
      const pinned = Math.max(1, rect.height - window.innerHeight)
      const p = reduceMotion ? 1 : clamp01(-rect.top / pinned)
      const k = scaleRef.current
      const fit = fitRef.current?.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight

      notes.forEach((note, i) => {
        if (!note) return
        const t = reduceMotion || !fit ? 1 : clamp01(p * (NOTES.length + HOLD) - i)
        if (t >= 1) {
          note.style.transform = `rotate(${NOTES[i].tilt}deg)`
          return
        }

        // Where the note sits on screen once stuck, and how far it has to travel
        // to start just beyond the edge of the viewport it comes in from
        const { x, y, from, tilt } = NOTES[i]
        const left = fit.left + x * k
        const top = fit.top + y * k
        const size = NOTE_SIZE * k
        let dx = 0
        let dy = 0
        if (from === 'left') dx = -(left + size) - OFFSCREEN
        else if (from === 'right') dx = vw - left + OFFSCREEN
        else if (from === 'top') dy = -(top + size) - OFFSCREEN
        else dy = vh - top + OFFSCREEN

        // the stage is scaled, so travel is measured in stage px; tilted on the
        // way in, then it lands flat
        const e = 1 - easeOut(t)
        note.style.transform = `translate(${(dx / k) * e}px, ${(dy / k) * e}px) rotate(${tilt - 6 * e}deg)`
      })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(paint) }

    paint()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={trackRef}
      className="pc-ss-track"
      style={{ '--pc-ss-pin': `${PIN_DISTANCE}px` }}
      data-dev-component={`Sticky screens${typeof caption === 'string' ? ` — ${caption}` : ''}`}
    >
      <div className="pc-ss-pin">
        <div className="pc-image-card pc-ss-card">
          {caption && <p className="pc-image-title">{caption}</p>}
          <div ref={boxRef} className="pc-ss-box">
            <div ref={fitRef} className="pc-ss-fit" style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
              <div
                className="pc-ss-stage"
                style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
              >
                {SCREENS.map(s => <Phone key={s.id} screen={s} />)}
                {NOTES.map((n, i) => (
                  <div
                    key={n.text}
                    ref={el => { noteRefs.current[i] = el }}
                    className={`pc-ss-note${n.curl ? ` pc-ss-note--curl pc-ss-note--curl-${n.curl}` : ''}`}
                    style={{ left: n.x, top: n.y }}
                  >
                    <div className="pc-ss-note__paper"><p>{n.text}</p></div>
                    {n.curl && <span className="pc-ss-note__curl" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
