import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from './season'

const KEY = 'airstay-snow'
const saved = () => { try { return localStorage.getItem(KEY) } catch { return null } }

// Light snowfall over the whole page. Never blocks clicks, pauses in background tabs.
export default function Snow() {
  const ref = useRef(null)
  const [on, setOn] = useState(() => (saved() ? saved() === 'on' : !reducedMotion()))

  useEffect(() => {
    if (!on) return
    const cv = ref.current, g = cv.getContext('2d')
    let w, h, raf, last = 0, flakes = []
    const make = () => {
      const near = Math.random() < 0.22
      return { x: Math.random() * w, y: Math.random() * h, r: near ? 1.7 + Math.random() * 1.2 : 0.7 + Math.random() * 1.2, v: near ? 42 + Math.random() * 26 : 18 + Math.random() * 20, a: near ? 0.75 : 0.5, p: Math.random() * 6.28, q: 0.4 + Math.random() * 0.5 }
    }
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      cv.width = w * d; cv.height = h * d
      g.setTransform(d, 0, 0, d, 0, 0)
      flakes = Array.from({ length: Math.min(110, Math.round((w * h) / 11000)) }, make)
    }
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (t - last) / 1000 || 0)
      last = t
      g.clearRect(0, 0, w, h)
      g.fillStyle = '#fff'
      for (const f of flakes) {
        f.y += f.v * dt
        f.x += Math.sin(t / 1000 * f.q + f.p) * 9 * dt
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
        g.globalAlpha = f.a
        g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.29); g.fill()
      }
    }
    size()
    window.addEventListener('resize', size)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [on])

  const toggle = () => {
    try { localStorage.setItem(KEY, on ? 'off' : 'on') } catch { /* private browsing */ }
    setOn(!on)
  }

  return (
    <>
      {on && <canvas ref={ref} className="snow-canvas" aria-hidden="true" />}
      <button type="button" className={on ? 'snow-toggle' : 'snow-toggle is-off'} onClick={toggle}
        aria-label={on ? 'Stop the snow' : 'Start the snow'} title={on ? 'Stop the snow' : 'Start the snow'}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
          {[0, 60, 120].map(a => <path key={a} transform={`rotate(${a} 12 12)`} d="M12 2.5v19M9.6 4.8 12 7.2l2.4-2.4M9.6 19.2l2.4-2.4 2.4 2.4" />)}
        </svg>
      </button>
    </>
  )
}
