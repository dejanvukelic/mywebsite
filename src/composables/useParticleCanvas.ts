type Cleanup = () => void

export function initParticleCanvas(canvasId = 'particle-canvas'): Cleanup {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null
  if (!canvas) return () => {}

  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const COUNT = 65
  const CONNECT_DIST = 90
  const SPEED = 0.28

  const setSize = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }
  setSize()
  window.addEventListener('resize', setSize)

  const particles = Array.from({ length: COUNT }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * SPEED,
    vy: (Math.random() - 0.5) * SPEED,
    r: Math.random() * 1.2 + 0.6,
    op: Math.random() * 0.35 + 0.15,
  }))

  let animFrame: number | null = null

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    for (let i = 0; i < COUNT; i++) {
      const p = particles[i]

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1
      p.x += p.vx
      p.y += p.vy

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(99,102,241,${p.op})`
      ctx.fill()

      for (let j = i + 1; j < COUNT; j++) {
        const q = particles[j]
        const dx = p.x - q.x
        const dy = p.y - q.y
        const d = Math.sqrt(dx * dx + dy * dy)

        if (d < CONNECT_DIST) {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(q.x, q.y)
          ctx.strokeStyle = `rgba(99,102,241,${(1 - d / CONNECT_DIST) * 0.18})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }

    animFrame = requestAnimationFrame(animate)
  }

  animate()

  return () => {
    if (animFrame) cancelAnimationFrame(animFrame)
    window.removeEventListener('resize', setSize)
  }
}
