import { Children, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const slices = Array.from({ length: 9 }, (_, index) => {
  const position = (index - 4) / 4
  return {
    '--slice': index,
    '--curve-offset': (1 - position ** 2) * 43,
    '--curve-angle': position * -22,
  }
})

function offsetFrom(index, active, count) {
  const half = Math.floor(count / 2)
  return (index - active + count + half) % count - half
}

export default function CurvedSlider({ children, label, slideName, className = '' }) {
  const slides = Children.toArray(children)
  const count = slides.length
  const track = useRef(null)
  const previous = useRef(null)
  const swipe = useRef(null)
  const [active, setActive] = useState(0)

  const move = (direction) => {
    setActive((index) => (index + direction + count) % count)
  }

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const oldActive = previous.current
    const cards = Array.from(track.current.children)
    const animations = cards.map((card, index) => {
      const offset = offsetFrom(index, active, count)
      const distance = Math.abs(offset)
      const oldOffset = oldActive === null ? offset : offsetFrom(index, oldActive, count)
      const pose = {
        xPercent: -50 + offset * 98,
        yPercent: distance === 1 ? 1 : distance * 6,
        rotationY: offset * -23,
        rotationZ: offset * -15,
        scale: distance === 0 ? 1 : distance === 1 ? 0.67 : 0.55,
        opacity: distance < 2 ? 1 : 0.75,
        zIndex: count - distance,
        '--bend': distance ? 1 : 0,
      }

      if (reduced || oldActive === null || Math.abs(offset - oldOffset) > 2) {
        gsap.set(card, pose)
        return null
      }
      return gsap.to(card, { ...pose, duration: 0.58, ease: 'power3.out', overwrite: true })
    })
    previous.current = active
    return () => animations.forEach((animation) => animation?.kill())
  }, [active, count])

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <div className={`curved-slider ${className}`} role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={handleKeyDown}>
      <div
        className="curved-viewport"
        onPointerDown={(event) => {
          swipe.current = { id: event.pointerId, x: event.clientX }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerUp={(event) => {
          const start = swipe.current
          swipe.current = null
          if (start?.id !== event.pointerId) return
          const distance = event.clientX - start.x
          if (Math.abs(distance) > 38) move(distance < 0 ? 1 : -1)
        }}
        onPointerCancel={() => { swipe.current = null }}
      >
        <div className="curved-track" ref={track}>
          {slides.map((slide, index) => (
            <article
              key={slide.key}
              className="curved-card"
              role="group"
              aria-roledescription="slide"
              aria-label={index + 1 + ' of ' + count}
              aria-hidden={index !== active}
            >
              <div className="sr-only">{slide}</div>
              <div className="curved-card-art" aria-hidden="true">
                {slices.map((style, slice) => (
                  <div className="curved-slice" style={style} key={slice}>
                    <div className="curved-face">{slide}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="curved-controls">
        <button type="button" aria-label={'Previous ' + slideName} onClick={() => move(-1)}>←</button>
        <span aria-live="polite" aria-atomic="true">{active + 1} / {count}</span>
        <button type="button" aria-label={'Next ' + slideName} onClick={() => move(1)}>→</button>
      </div>
    </div>
  )
}
