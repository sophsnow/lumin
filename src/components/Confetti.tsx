import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  rotation: number
  rotationSpeed: number
  shape: 'rect' | 'circle'
  opacity: number
}

const COLORS = ['#00c4b0', '#34d399', '#818cf8', '#f59e0b', '#f87171', '#fff', '#facc15', '#a78bfa']

export default function Confetti({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef<number>(0)
  const startRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const W = canvas.width
    const H = canvas.height

    // Spawn particles in a burst from the center-top area
    particlesRef.current = Array.from({ length: 120 }, () => {
      const angle = (Math.random() * Math.PI * 2)
      const speed = 4 + Math.random() * 8
      return {
        x: W / 2 + (Math.random() - 0.5) * 80,
        y: H * 0.35,
        vx: Math.cos(angle) * speed,
        vy: -Math.abs(Math.sin(angle) * speed) - 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 5 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        shape: Math.random() > 0.4 ? 'rect' : 'circle',
        opacity: 1,
      }
    })

    const DURATION = 2600

    const tick = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const fadeStart = DURATION * 0.55

      ctx.clearRect(0, 0, W, H)

      let allDone = true
      for (const p of particlesRef.current) {
        p.vy += 0.25 // gravity
        p.vx *= 0.99 // air drag
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed

        if (elapsed > fadeStart) {
          p.opacity = Math.max(0, 1 - (elapsed - fadeStart) / (DURATION - fadeStart))
        }

        if (p.y < H + 20) allDone = false

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      if (elapsed < DURATION && !allDone) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        onDone()
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [onDone])

  return (
    <canvas
      ref={canvasRef}
      width={390}
      height={844}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    />
  )
}
