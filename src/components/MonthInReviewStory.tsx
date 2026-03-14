import { useState, useRef, useEffect } from 'react'

interface MonthInReviewStoryProps {
  onComplete: () => void
  onClose: () => void
}

// ─── Slide definitions ────────────────────────────────────────────────────

interface Slide {
  id: string
  bg: string
  render: () => React.ReactNode
}

function CountUp({ to, suffix = '', duration = 800 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(ease * to))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [to, duration])
  return <>{val}{suffix}</>
}

// Shared slide layout
function SlideLayout({ tag, tagColor, headline, sub, detail, emoji, extra }: {
  tag: string; tagColor: string; headline: React.ReactNode; sub?: string
  detail?: string; emoji: string; extra?: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 36px', textAlign: 'center', gap: '0' }}>
      <span style={{ fontSize: '64px', marginBottom: '20px', display: 'block', filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.4))' }}>{emoji}</span>
      <p style={{ margin: '0 0 12px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', color: tagColor, textTransform: 'uppercase' }}>{tag}</p>
      <h2 style={{ margin: '0 0 12px', fontSize: '44px', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-1px', color: '#fff', textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
        {headline}
      </h2>
      {sub && <p style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: 600, color: 'rgba(255,255,255,0.75)', lineHeight: 1.35 }}>{sub}</p>}
      {detail && <p style={{ margin: '8px 0 0', fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{detail}</p>}
      {extra}
    </div>
  )
}

function CompareBar({ label, value, maxValue, color }: { label: string; value: number; maxValue: number; color: string }) {
  const pct = (value / maxValue) * 100
  return (
    <div style={{ width: '100%', marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{label}</span>
        <span style={{ fontSize: '12px', fontWeight: 700, color }}>{value}</span>
      </div>
      <div style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: '4px' }}>
        <div style={{ height: '100%', width: `${pct}%`, backgroundColor: color, borderRadius: '4px', transition: 'width 0.8s ease' }} />
      </div>
    </div>
  )
}

const slides: Slide[] = [
  {
    id: 'intro',
    bg: 'linear-gradient(160deg, #1e0b4a 0%, #0d1a3e 50%, #0a1628 100%)',
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', padding: '0 36px' }}>
        <p style={{ margin: '0 0 8px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.16em', color: '#818cf8', textTransform: 'uppercase' }}>Atis – Group 3</p>
        <h1 style={{ margin: '0 0 6px', fontSize: '72px', fontWeight: 900, lineHeight: 1, letterSpacing: '-3px', color: '#fff' }}>March</h1>
        <h2 style={{ margin: '0 0 24px', fontSize: '36px', fontWeight: 300, color: 'rgba(255,255,255,0.5)', letterSpacing: '-1px' }}>2026</h2>
        <div style={{ width: '40px', height: '2px', backgroundColor: '#818cf8', borderRadius: '1px', marginBottom: '24px' }} />
        <p style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>Your month<br />in review</p>
        <p style={{ margin: '16px 0 0', fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>7 highlights · tap to explore</p>
      </div>
    ),
  },
  {
    id: 'pb',
    bg: 'linear-gradient(160deg, #003d35 0%, #00201c 50%, #0a1210 100%)',
    render: () => (
      <SlideLayout
        emoji="🏋️"
        tag="New Personal Best"
        tagColor="#00c4b0"
        headline={<><CountUp to={110} />kg</>}
        sub="Back Squat"
        detail="Up from 105kg last month · Your biggest lift ever"
        extra={
          <div style={{ marginTop: '24px', display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 2px', fontSize: '20px', fontWeight: 800, color: '#6b7280' }}>105</p>
              <p style={{ margin: 0, fontSize: '11px', color: '#4b5563' }}>Feb</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', color: '#00c4b0', fontSize: '20px', fontWeight: 700 }}>▲</div>
            <div style={{ flex: 1, backgroundColor: 'rgba(0,196,176,0.15)', borderRadius: '12px', padding: '12px', textAlign: 'center', border: '1px solid rgba(0,196,176,0.3)' }}>
              <p style={{ margin: '0 0 2px', fontSize: '20px', fontWeight: 800, color: '#00c4b0' }}>110</p>
              <p style={{ margin: 0, fontSize: '11px', color: '#00c4b0' }}>Mar 🔥</p>
            </div>
          </div>
        }
      />
    ),
  },
  {
    id: 'stress',
    bg: 'linear-gradient(160deg, #052e16 0%, #031a0e 50%, #020f08 100%)',
    render: () => (
      <SlideLayout
        emoji="😌"
        tag="Stress this month"
        tagColor="#34d399"
        headline={<>3% lower</>}
        sub="Great mental management"
        detail="Your avg stress score dropped from 4.8 → 4.6"
        extra={
          <div style={{ marginTop: '28px', width: '100%' }}>
            <CompareBar label="February avg" value={4.8} maxValue={10} color="rgba(255,255,255,0.3)" />
            <CompareBar label="March avg" value={4.6} maxValue={10} color="#34d399" />
          </div>
        }
      />
    ),
  },
  {
    id: 'sleep-warn',
    bg: 'linear-gradient(160deg, #1a1040 0%, #0e0824 50%, #080612 100%)',
    render: () => (
      <SlideLayout
        emoji="😴"
        tag="Sleep · needs attention"
        tagColor="#f87171"
        headline={<>9% lower</>}
        sub="Than last month"
        detail="Avg 6.6 hrs in March vs 7.2 hrs in February"
        extra={
          <div style={{ marginTop: '24px', width: '100%' }}>
            <CompareBar label="February avg" value={7.2} maxValue={10} color="rgba(255,255,255,0.3)" />
            <CompareBar label="March avg" value={6.6} maxValue={10} color="#f87171" />
            <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>
              Tap to see how this affected your training →
            </p>
          </div>
        }
      />
    ),
  },
  {
    id: 'sleep-impact',
    bg: 'linear-gradient(160deg, #2d1515 0%, #1a0c0c 50%, #0f0808 100%)',
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 36px', textAlign: 'center' }}>
        <span style={{ fontSize: '52px', marginBottom: '16px' }}>⚠️</span>
        <p style={{ margin: '0 0 10px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', color: '#fb923c', textTransform: 'uppercase' }}>Sleep × Performance</p>
        <p style={{ margin: '0 0 8px', fontSize: '16px', color: 'rgba(255,255,255,0.55)' }}>On nights you slept under 7 hrs</p>
        <h2 style={{ margin: '0 0 6px', fontSize: '52px', fontWeight: 900, letterSpacing: '-2px', color: '#fb923c' }}>5% less</h2>
        <p style={{ margin: '0 0 28px', fontSize: '16px', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>weight lifted the next day</p>
        <div style={{ backgroundColor: 'rgba(251,146,60,0.1)', borderRadius: '14px', padding: '14px 18px', border: '1px solid rgba(251,146,60,0.2)', width: '100%' }}>
          <p style={{ margin: 0, fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
            Prioritising <span style={{ color: '#fb923c', fontWeight: 700 }}>7+ hrs of sleep</span> is the single biggest thing you can do to improve your lifts this month.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'sessions',
    bg: 'linear-gradient(160deg, #3d2000 0%, #1f1100 50%, #110a00 100%)',
    render: () => (
      <SlideLayout
        emoji="💪"
        tag="Training Volume"
        tagColor="#f59e0b"
        headline={<><CountUp to={18} /></>}
        sub="Sessions completed"
        detail="Across 4 weeks · 5 sessions per week target"
        extra={
          <div style={{ marginTop: '24px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)' }}>Monthly target</span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#f59e0b' }}>18 / 20</span>
            </div>
            <div style={{ height: '10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px' }}>
              <div style={{ height: '100%', width: '90%', backgroundColor: '#f59e0b', borderRadius: '5px' }} />
            </div>
            <p style={{ margin: '10px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>90% · 2 sessions from target 🎯</p>
          </div>
        }
      />
    ),
  },
  {
    id: 'motivation',
    bg: 'linear-gradient(160deg, #1a0a3d 0%, #0d0520 60%, #1a1200 100%)',
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 36px', textAlign: 'center' }}>
        <span style={{ fontSize: '64px', marginBottom: '16px' }}>🔥</span>
        <p style={{ margin: '0 0 10px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', color: '#f59e0b', textTransform: 'uppercase' }}>Motivation</p>
        <h2 style={{ margin: '0 0 6px', fontSize: '64px', fontWeight: 900, letterSpacing: '-2px', color: '#fff' }}>
          <CountUp to={82} suffix="%" duration={1000} />
        </h2>
        <p style={{ margin: '0 0 24px', fontSize: '18px', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Average motivation score</p>
        <div style={{ backgroundColor: 'rgba(245,158,11,0.1)', borderRadius: '14px', padding: '14px 18px', border: '1px solid rgba(245,158,11,0.25)', width: '100%', marginBottom: '20px' }}>
          <p style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#f59e0b' }}>🏆 Top 15% in your group</p>
        </div>
        <p style={{ margin: 0, fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
          Keep that fire going into April.<br />The best is still ahead.
        </p>
      </div>
    ),
  },
]

// ─── Main component ───────────────────────────────────────────────────────

export default function MonthInReviewStory({ onComplete, onClose }: MonthInReviewStoryProps) {
  const [idx, setIdx] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const isLast = idx === slides.length - 1

  const advance = () => {
    if (isLast) { onComplete(); return }
    setIdx(i => i + 1)
  }

  const retreat = () => {
    if (idx === 0) { onClose(); return }
    setIdx(i => i - 1)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (dx < -40) advance()
    else if (dx > 40) retreat()
    touchStartX.current = null
  }

  const slide = slides[idx]

  return (
    <div
      style={{ position: 'absolute', inset: 0, zIndex: 100, overflow: 'hidden', background: slide.bg, transition: 'background 0.5s ease' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Progress bars */}
      <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', gap: '4px', zIndex: 10 }}>
        {slides.map((s, i) => (
          <div key={s.id} style={{ flex: 1, height: '3px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.25)', overflow: 'hidden' }}>
            <div style={{ height: '100%', backgroundColor: '#fff', width: i < idx ? '100%' : i === idx ? '100%' : '0%', transition: i === idx ? 'none' : 'none' }} />
          </div>
        ))}
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: 28, right: 16, zIndex: 11, background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', color: '#fff', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        ×
      </button>

      {/* Tap zones */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', zIndex: 5 }}>
        <div style={{ flex: 1 }} onClick={retreat} />
        <div style={{ flex: 2 }} onClick={advance} />
      </div>

      {/* Slide content */}
      <div style={{ height: '100%', background: slide.bg, transition: 'background 0.4s ease' }}>
        {slide.render()}
      </div>

      {/* Bottom nav hint */}
      <div style={{ position: 'absolute', bottom: 32, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 10 }}>
        {isLast ? (
          <button
            onClick={onComplete}
            style={{ backgroundColor: '#fff', border: 'none', borderRadius: '24px', padding: '13px 36px', fontSize: '15px', fontWeight: 800, color: '#111214', cursor: 'pointer', letterSpacing: '0.01em' }}
          >
            Done 🎉
          </button>
        ) : (
          <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>
            Tap right to continue · {idx + 1} / {slides.length}
          </p>
        )}
      </div>
    </div>
  )
}
