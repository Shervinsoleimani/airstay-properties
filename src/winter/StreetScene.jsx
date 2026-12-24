import { useEffect, useRef } from 'react'
import { reducedMotion } from './season'

// A snowy night on an Old Montréal street, drawn in code (same scene as the 2026 holiday film).
// The windows light up one by one, then a few keep changing, like a lived-in street.

const TONES = ['#16335f', '#1b3a69', '#132e58', '#1d3c66', '#173562']

function build(W, H, dpr) {
  let seed = 7
  const R = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
  const rr = (a, b) => a + (b - a) * R()
  const s = W < 700 ? 0.62 : Math.min(1.05, Math.max(0.72, H / 1000))
  // phones: the hero is taller than the screen, so stand the street at the bottom of the first screen
  const ground = W < 700 ? Math.min(H - 6, window.innerHeight - 24) : H - 14
  const span = W / s
  const wins = [], lamps = []
  const base = document.createElement('canvas')
  base.width = W * dpr; base.height = H * dpr
  const g = base.getContext('2d')
  g.scale(dpr, dpr)

  const sky = g.createLinearGradient(0, 0, 0, H)
  sky.addColorStop(0, '#020b1d'); sky.addColorStop(0.5, '#062048'); sky.addColorStop(1, '#17407a')
  g.fillStyle = sky; g.fillRect(0, 0, W, H)
  g.fillStyle = '#dfe9ff'
  for (let i = 0; i < W / 9; i++) { g.globalAlpha = rr(0.12, 0.6); g.beginPath(); g.arc(rr(0, W), rr(0, H * 0.6), rr(0.4, 1.1), 0, 7); g.fill() }
  g.globalAlpha = 1
  g.translate(0, ground); g.scale(s, s)

  const snow = (x, y, w, h = 6) => {
    g.fillStyle = '#e6effd'; g.beginPath(); g.moveTo(x, y + 2)
    let p = x
    while (p < x + w) { const k = Math.min(rr(12, 26), x + w - p); g.quadraticCurveTo(p + k / 2, y - h - rr(0, 2.5), p + k, y + 1); p += k + 0.001 }
    g.lineTo(x + w, y + 3); g.lineTo(x, y + 3); g.fill()
  }
  const win = (x, y, w, h, arch, shop) => {
    const o = { x, y, w, h, arch, shop }
    wins.push(o); trace(g, o)
    g.fillStyle = '#061530'; g.fill(); g.strokeStyle = '#2a4e83'; g.lineWidth = 2.5; g.stroke()
  }

  // far roofline
  g.fillStyle = '#0a2348'
  for (let x = -20; x < span + 20;) { const w = rr(60, 130), h = rr(330, 470); g.fillRect(x, -h, w + 1, h); x += w }

  // twin-tower basilica, kept clear of the headline
  const bx = span * (W < 700 ? 0.7 : 0.72)
  for (const side of [-1, 1]) {
    const tx = bx + side * 88 - 38
    g.fillStyle = '#1a4079'; g.fillRect(tx, -660, 76, 660)
    for (const px of [0, 22, 44, 66]) { g.fillRect(tx + px, -684, 10, 26); g.beginPath(); g.moveTo(tx + px, -684); g.lineTo(tx + px + 5, -700); g.lineTo(tx + px + 10, -684); g.fill() }
    g.fillStyle = '#071c3c'
    for (const y of [-620, -520]) for (const dx of [14, 42]) { g.beginPath(); g.moveTo(tx + dx, y + 72); g.lineTo(tx + dx, y + 16); g.quadraticCurveTo(tx + dx + 2, y + 4, tx + dx + 10, y - 4); g.quadraticCurveTo(tx + dx + 18, y + 4, tx + dx + 20, y + 16); g.lineTo(tx + dx + 20, y + 72); g.fill() }
    snow(tx - 2, -660, 80, 4)
  }
  g.fillStyle = '#1a4079'; g.fillRect(bx - 52, -560, 104, 560)
  g.beginPath(); g.moveTo(bx - 52, -560); g.lineTo(bx, -610); g.lineTo(bx + 52, -560); g.fill()
  g.strokeStyle = '#071c3c'; g.lineWidth = 5; g.beginPath(); g.arc(bx, -510, 26, 0, 7); g.stroke()

  // greystone row
  const hs = [400, 450, 375, 430, 470, 395, 445, 410]
  for (let x = -30, i = 0; x < span; i++) {
    const w = rr(150, 215), h = hs[i % hs.length], mans = i % 3 !== 1
    const q = g.createLinearGradient(0, -h, 0, 0); q.addColorStop(0, TONES[i % 5]); q.addColorStop(1, '#0b2146')
    g.fillStyle = q; g.fillRect(x, -h, w - 2, h)
    g.fillStyle = 'rgba(255,255,255,.022)'; for (let y = -h + 12; y < 0; y += 14) g.fillRect(x, y, w - 2, 1)
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + w - 7, -h, 5, h)
    if (mans) {
      const rh = 78
      g.fillStyle = '#0c2142'; g.beginPath(); g.moveTo(x - 3, -h); g.lineTo(x + 16, -h - rh); g.lineTo(x + w - 18, -h - rh); g.lineTo(x + w + 1, -h); g.fill()
      const n = Math.max(2, Math.round(w / 75))
      for (let k = 0; k < n; k++) {
        const d = x + (k + 0.5) * w / n
        g.fillStyle = '#1c3b69'; g.fillRect(d - 17, -h - 56, 34, 56); g.beginPath(); g.moveTo(d - 22, -h - 56); g.lineTo(d, -h - 74); g.lineTo(d + 22, -h - 56); g.fill()
        win(d - 10, -h - 46, 20, 36, true)
        g.strokeStyle = 'rgba(232,241,255,.9)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(d - 22, -h - 57); g.lineTo(d, -h - 75); g.lineTo(d + 22, -h - 57); g.stroke()
      }
      snow(x + 14, -h - rh, w - 30)
    }
    const c = x + w * (i % 2 ? 0.2 : 0.8), top = -h - (mans ? 78 : 0)
    g.fillStyle = '#0f284e'; g.fillRect(c - 11, top - 34, 22, 36); snow(c - 13, top - 34, 26)
    g.fillStyle = '#24487c'; g.fillRect(x - 4, -h - 3, w + 6, 11); snow(x - 5, -h - 3, w + 8)
    const cols = Math.round(w / 50), floors = Math.floor((h - 125) / 84)
    for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
      const wx = x + (k + 0.5) * (w - 4) / cols + 1, wy = -h + 30 + f * 84
      win(wx - 13, wy, 26, 50, (i + f) % 3 === 0)
      g.fillStyle = 'rgba(232,241,255,.82)'; g.fillRect(wx - 16, wy + 47.6, 32, 2.8)
    }
    g.fillStyle = '#24487c'; g.fillRect(x, -104, w - 2, 6); snow(x, -104, w - 2, 3)
    const a = Math.max(2, Math.round(w / 78)); for (let k = 0; k < a; k++) win(x + (k + 0.5) * (w - 2) / a - 23, -84, 46, 80, true, true)
    x += w
  }
  const below = Math.max(60, (H - ground) / s + 2)
  const street = g.createLinearGradient(0, -4, 0, below); street.addColorStop(0, '#b9cbe8'); street.addColorStop(Math.min(1, 40 / below), '#5f7db0'); street.addColorStop(1, '#17386b')
  g.fillStyle = street; g.fillRect(0, -4, span, below + 4)
  for (let x = 130; x < span; x += 330) {
    g.fillStyle = '#050f22'; g.fillRect(x - 2.5, -150, 5, 150); g.fillRect(x - 7, -14, 14, 14)
    g.beginPath(); g.moveTo(x - 11, -178); g.lineTo(x + 11, -178); g.lineTo(x + 7, -150); g.lineTo(x - 7, -150); g.fill()
    g.beginPath(); g.moveTo(x - 13, -178); g.lineTo(x, -192); g.lineTo(x + 13, -178); g.fill()
    lamps.push([x, -165])
  }
  wins.forEach((o) => { o.lit = R() < 0.76; o.b = rr(0.6, 1); o.on = 0.3 + (1 - o.x / span) * 1.2 + R() * 2.4; o.blink = R() < 0.07 ? rr(9, 24) : 0 })
  return { base, wins, lamps, s, ground }
}

function trace(g, w) {
  g.beginPath()
  if (w.arch) { g.moveTo(w.x, w.y + w.h); g.lineTo(w.x, w.y + w.w / 2); g.arc(w.x + w.w / 2, w.y + w.w / 2, w.w / 2, Math.PI, 0); g.lineTo(w.x + w.w, w.y + w.h) } else g.rect(w.x, w.y, w.w, w.h)
  g.closePath()
}

function glowSprite() {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  q.addColorStop(0, 'rgba(255,176,82,1)'); q.addColorStop(0.18, 'rgba(255,176,82,.55)'); q.addColorStop(0.5, 'rgba(255,176,82,.12)'); q.addColorStop(1, 'rgba(255,176,82,0)')
  g.fillStyle = q; g.fillRect(0, 0, 128, 128)
  return c
}

export default function StreetScene() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d'), glow = glowSprite(), still = reducedMotion()
    let sc, W, H, dpr, timer, t0 = performance.now()
    const draw = () => {
      const t = still ? 60 : (performance.now() - t0) / 1000
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'
      g.drawImage(sc.base, 0, 0)
      g.setTransform(dpr * sc.s, 0, 0, dpr * sc.s, 0, sc.ground * dpr)
      for (const w of sc.wins) {
        w.i = 0
        if (!w.lit) continue
        let p = Math.max(0, Math.min(1, (t - w.on) / 0.7))
        if (w.blink && !still && Math.floor(t / w.blink) % 2) p = 0
        w.i = (1 - Math.pow(1 - p, 3)) * w.b
        if (!w.i) continue
        g.globalAlpha = w.i
        const q = g.createLinearGradient(0, w.y, 0, w.y + w.h); q.addColorStop(0, '#ffd98a'); q.addColorStop(1, '#f0a13c')
        trace(g, w); g.fillStyle = q; g.fill()
        g.strokeStyle = 'rgba(60,32,10,.7)'; g.lineWidth = 1.8; g.beginPath()
        g.moveTo(w.x + w.w / 2, w.y); g.lineTo(w.x + w.w / 2, w.y + w.h); g.moveTo(w.x, w.y + w.h * 0.42); g.lineTo(w.x + w.w, w.y + w.h * 0.42); g.stroke()
      }
      g.globalCompositeOperation = 'lighter'
      for (const w of sc.wins) { if (!w.i) continue; const r = w.shop ? 95 : 62; g.globalAlpha = w.i * 0.28; g.drawImage(glow, w.x + w.w / 2 - r, w.y + w.h / 2 - r, r * 2, r * 2) }
      for (const [x, y] of sc.lamps) { g.globalAlpha = 0.75; g.drawImage(glow, x - 110, y - 110, 220, 220); g.globalAlpha = 1; g.drawImage(glow, x - 16, y - 18, 32, 36) }
    }
    const size = () => {
      const w = cv.clientWidth, h = cv.clientHeight
      if (!w || !h || (w === W && Math.abs(h - H) < 90)) return // phone address bar moves the height a little; don't rebuild for that
      W = w; H = h; dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = W * dpr; cv.height = H * dpr
      sc = build(W, H, dpr); draw()
    }
    size()
    const ro = new ResizeObserver(size); ro.observe(cv)
    // 24 drawings a second while the windows come on, then one a second
    const loop = () => { if (!document.hidden) draw(); timer = setTimeout(loop, performance.now() - t0 < 5200 ? 42 : 1000) }
    if (!still) loop()
    return () => { clearTimeout(timer); ro.disconnect() }
  }, [])
  return <canvas ref={ref} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
}
