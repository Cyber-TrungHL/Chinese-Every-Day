// Hoa đào rơi / xu vàng bay khi hoàn thành một lượt học. Vẽ bằng canvas, không cần thư viện.
// kind: 'petals' (hoa đào) | 'coins' (xu vàng) | 'ink' (giọt mực son nhỏ, nhẹ nhàng)
export function celebrate(kind = 'petals', count) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const canvas = document.createElement('canvas')
  canvas.className = 'celebrate-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const W = window.innerWidth
  const H = window.innerHeight
  canvas.width = W * dpr
  canvas.height = H * dpr
  ctx.scale(dpr, dpr)

  const n = count ?? (kind === 'ink' ? 26 : 90)
  const rnd = (a, b) => a + Math.random() * (b - a)
  const parts = Array.from({ length: n }, () => ({
    x: kind === 'coins' ? W / 2 + rnd(-60, 60) : rnd(0, W),
    y: kind === 'coins' ? H * 0.7 : rnd(-H * 0.4, -10),
    vx: kind === 'coins' ? rnd(-6, 6) : rnd(-0.6, 0.6),
    vy: kind === 'coins' ? rnd(-15, -8) : rnd(1.2, 3),
    r: kind === 'ink' ? rnd(3, 6) : rnd(6, 11),
    a: rnd(0, Math.PI * 2),
    va: rnd(-0.08, 0.08),
    sway: rnd(0.01, 0.03),
    phase: rnd(0, 6.28),
    hue: rnd(0, 1),
  }))

  const petal = (p) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.a)
    ctx.fillStyle = p.hue > 0.5 ? '#f6b8c4' : '#f3a1b3'
    ctx.beginPath()
    ctx.moveTo(0, -p.r)
    ctx.bezierCurveTo(p.r, -p.r, p.r, p.r * 0.6, 0, p.r)
    ctx.bezierCurveTo(-p.r, p.r * 0.6, -p.r, -p.r, 0, -p.r)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,.45)'
    ctx.beginPath()
    ctx.ellipse(-p.r * 0.2, -p.r * 0.2, p.r * 0.25, p.r * 0.5, 0.4, 0, 6.28)
    ctx.fill()
    ctx.restore()
  }
  const coin = (p) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.scale(Math.abs(Math.cos(p.a)) + 0.15, 1)
    ctx.fillStyle = '#e2b04a'
    ctx.beginPath()
    ctx.arc(0, 0, p.r, 0, 6.28)
    ctx.fill()
    ctx.strokeStyle = '#a77b1f'
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.fillStyle = '#a77b1f'
    ctx.fillRect(-p.r * 0.3, -p.r * 0.3, p.r * 0.6, p.r * 0.6) // lỗ vuông của đồng xu cổ
    ctx.restore()
  }
  const drop = (p) => {
    ctx.fillStyle = p.hue > 0.5 ? 'rgba(184,58,38,.8)' : 'rgba(35,32,28,.7)'
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.r, 0, 6.28)
    ctx.fill()
  }

  const start = performance.now()
  const life = kind === 'coins' ? 2600 : 4200
  const frame = (t) => {
    const k = t - start
    ctx.clearRect(0, 0, W, H)
    ctx.globalAlpha = k > life - 700 ? Math.max(0, (life - k) / 700) : 1
    for (const p of parts) {
      if (kind === 'coins') {
        p.vy += 0.38
        p.x += p.vx
        p.y += p.vy
      } else {
        p.phase += p.sway
        p.x += p.vx + Math.sin(p.phase) * 0.8
        p.y += p.vy
      }
      p.a += p.va * (kind === 'coins' ? 3 : 1)
      if (kind === 'coins') coin(p)
      else if (kind === 'ink') drop(p)
      else petal(p)
    }
    if (k < life) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}
