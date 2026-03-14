import { useState, useRef } from 'react'

interface LogSessionFlyoutProps {
  onClose: () => void
}

const sports = [
  { id: 'running', label: 'Running', emoji: '🏃' },
  { id: 'swimming', label: 'Swimming', emoji: '🏊' },
  { id: 'cycling', label: 'Cycling', emoji: '🚴' },
  { id: 'weights', label: 'Weights', emoji: '🏋️' },
  { id: 'training', label: 'Training', emoji: '⚡' },
  { id: 'game', label: 'Game', emoji: '🏆' },
  { id: 'other', label: 'Other', emoji: '•••' },
]

// Scroll drum-roll picker for hours / minutes
function DrumPicker({
  value,
  onChange,
  items,
  label,
}: {
  value: number
  onChange: (v: number) => void
  items: { value: number; label: string }[]
  label: string
}) {
  const ITEM_H = 44
  const containerRef = useRef<HTMLDivElement>(null)
  const startY = useRef<number | null>(null)
  const startVal = useRef(value)

  const onStart = (e: React.TouchEvent | React.MouseEvent) => {
    startY.current = 'touches' in e ? e.touches[0].clientY : e.clientY
    startVal.current = value
  }

  const onMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (startY.current === null) return
    const y = 'touches' in e ? e.touches[0].clientY : e.clientY
    const delta = Math.round((startY.current - y) / ITEM_H)
    const newIdx = Math.max(0, Math.min(items.length - 1, startVal.current + delta))
    onChange(newIdx)
  }

  const onEnd = () => { startY.current = null }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
      <span style={{ fontSize: '12px', color: '#6b7280', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
      <div
        ref={containerRef}
        onTouchStart={onStart}
        onTouchMove={onMove}
        onTouchEnd={onEnd}
        onMouseDown={onStart}
        onMouseMove={(e) => e.buttons === 1 && onMove(e)}
        onMouseUp={onEnd}
        style={{
          position: 'relative',
          height: `${ITEM_H * 3}px`,
          width: '100%',
          overflow: 'hidden',
          cursor: 'ns-resize',
          userSelect: 'none',
        }}
      >
        {/* Fade top/bottom */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: `${ITEM_H}px`, background: 'linear-gradient(to bottom, #1c1e21, transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: `${ITEM_H}px`, background: 'linear-gradient(to top, #1c1e21, transparent)', zIndex: 2, pointerEvents: 'none' }} />

        {/* Selection highlight */}
        <div style={{
          position: 'absolute',
          top: `${ITEM_H}px`,
          left: '8px',
          right: '8px',
          height: `${ITEM_H}px`,
          backgroundColor: 'rgba(245,158,11,0.12)',
          borderRadius: '10px',
          border: '1px solid rgba(245,158,11,0.2)',
          zIndex: 1,
          pointerEvents: 'none',
        }} />

        {/* Items */}
        <div style={{ transform: `translateY(${(1 - value) * ITEM_H}px)`, transition: 'transform 0.15s ease' }}>
          {items.map((item, i) => (
            <div
              key={item.value}
              onClick={() => onChange(i)}
              style={{
                height: `${ITEM_H}px`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: i === value ? '26px' : '20px',
                fontWeight: i === value ? 700 : 400,
                color: i === value ? '#fff' : '#4b5563',
                transition: 'all 0.15s',
                cursor: 'pointer',
                zIndex: 3,
                position: 'relative',
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const hours = Array.from({ length: 13 }, (_, i) => ({ value: i, label: String(i) }))
const minutes = Array.from({ length: 12 }, (_, i) => ({ value: i * 5, label: String(i * 5).padStart(2, '0') }))

function EffortSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const trackRef = useRef<HTMLDivElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = trackRef.current!.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    onChange(Math.round(pct * 9) + 1)
  }

  const pct = ((value - 1) / 9) * 100

  const effortLabel = value <= 3 ? 'Easy' : value <= 5 ? 'Moderate' : value <= 7 ? 'Hard' : value <= 9 ? 'Very Hard' : 'Max Effort'
  const effortColor = value <= 3 ? '#34d399' : value <= 5 ? '#facc15' : value <= 7 ? '#fb923c' : '#f87171'

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
        <div>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#f3f4f6' }}>Effort</span>
          <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '6px' }}>how hard did you push?</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '20px', fontWeight: 700, color: effortColor }}>{value}</span>
          <span style={{ fontSize: '11px', color: effortColor, display: 'block', marginTop: '-2px' }}>{effortLabel}</span>
        </div>
      </div>
      <div
        ref={trackRef}
        onClick={handleClick}
        style={{ position: 'relative', height: '6px', backgroundColor: '#2a2d31', borderRadius: '3px', cursor: 'pointer', marginBottom: '8px' }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${pct}%`, backgroundColor: effortColor, borderRadius: '3px', transition: 'width 0.1s' }} />
        <div style={{ position: 'absolute', top: '50%', left: `${pct}%`, transform: 'translate(-50%, -50%)', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: effortColor, boxShadow: `0 0 0 3px rgba(0,0,0,0.6)`, transition: 'left 0.1s' }} />
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} onClick={(e) => { e.stopPropagation(); onChange(i + 1) }} style={{ position: 'absolute', top: '50%', left: `${(i / 9) * 100}%`, transform: 'translate(-50%, -50%)', width: '14px', height: '14px', cursor: 'pointer' }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: '#6b7280' }}>Easy</span>
        <span style={{ fontSize: '11px', color: '#6b7280' }}>Max</span>
      </div>
    </div>
  )
}

export default function LogSessionFlyout({ onClose }: LogSessionFlyoutProps) {
  const today = new Date().toISOString().split('T')[0]
  const [date, setDate] = useState(today)
  const [sport, setSport] = useState<string | null>(null)
  const [hourIdx, setHourIdx] = useState(1)
  const [minIdx, setMinIdx] = useState(0)
  const [effort, setEffort] = useState(7)

  const dragStartY = useRef<number | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const onDragStart = (e: React.TouchEvent | React.MouseEvent) => {
    dragStartY.current = 'touches' in e ? e.touches[0].clientY : e.clientY
  }
  const onDragMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (dragStartY.current === null || !sheetRef.current) return
    const y = 'touches' in e ? e.touches[0].clientY : e.clientY
    const delta = Math.max(0, y - dragStartY.current)
    sheetRef.current.style.transform = `translateY(${delta}px)`
  }
  const onDragEnd = (e: React.TouchEvent | React.MouseEvent) => {
    if (dragStartY.current === null || !sheetRef.current) return
    const y = 'changedTouches' in e ? e.changedTouches[0].clientY : e.clientY
    if (y - dragStartY.current > 80) {
      onClose()
    } else {
      sheetRef.current.style.transform = ''
      sheetRef.current.style.transition = 'transform 0.3s cubic-bezier(0.32,0.72,0,1)'
      setTimeout(() => { if (sheetRef.current) sheetRef.current.style.transition = '' }, 300)
    }
    dragStartY.current = null
  }

  const canSubmit = sport !== null

  const handleSubmit = () => {
    onClose()
  }

  const durationLabel = `${hours[hourIdx].label}h ${minutes[minIdx].label}m`

  return (
    <>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 10, animation: 'fadeIn 0.2s ease' }} />

      <div
        ref={sheetRef}
        onTouchStart={onDragStart}
        onTouchMove={onDragMove}
        onTouchEnd={onDragEnd}
        onMouseDown={onDragStart}
        onMouseMove={(e) => e.buttons === 1 && onDragMove(e)}
        onMouseUp={onDragEnd}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          backgroundColor: '#17191c', borderRadius: '20px 20px 0 0',
          zIndex: 11, display: 'flex', flexDirection: 'column',
          maxHeight: '88%', boxShadow: '0 -8px 40px rgba(0,0,0,0.5)',
          animation: 'slideUp 0.32s cubic-bezier(0.32,0.72,0,1)',
          cursor: 'grab',
        }}
      >
        {/* Handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0' }}>
          <div style={{ width: '36px', height: '4px', backgroundColor: '#3a3d42', borderRadius: '2px' }} />
        </div>

        {/* Header */}
        <div style={{ padding: '14px 20px 12px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Log Session</h2>
          <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6b7280' }}>
            {new Date().toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' })}
          </p>
        </div>

        {/* Scrollable body */}
        <div style={{ overflowY: 'auto', padding: '0 20px 24px', flex: 1, scrollbarWidth: 'none' }}>

          {/* Date */}
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '14px', padding: '16px', marginBottom: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ margin: '0 0 10px', fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>Date</p>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: '100%', backgroundColor: '#2a2d31', border: '1px solid #3a3d42',
                borderRadius: '10px', padding: '12px 14px', fontSize: '16px',
                fontWeight: 600, color: '#fff', outline: 'none', colorScheme: 'dark',
              }}
            />
          </div>

          {/* Sport */}
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '14px', padding: '16px', marginBottom: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>Sport</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {sports.map((s) => {
                const active = sport === s.id
                return (
                  <button
                    key={s.id}
                    onClick={() => setSport(s.id)}
                    style={{
                      backgroundColor: active ? 'rgba(245,158,11,0.18)' : '#2a2d31',
                      border: active ? '1px solid rgba(245,158,11,0.5)' : '1px solid transparent',
                      borderRadius: '10px', padding: '10px 4px 8px',
                      cursor: 'pointer', display: 'flex', flexDirection: 'column',
                      alignItems: 'center', gap: '5px', transition: 'all 0.15s',
                    }}
                  >
                    <span style={{ fontSize: '20px', lineHeight: 1 }}>{s.emoji}</span>
                    <span style={{ fontSize: '10px', fontWeight: 600, color: active ? '#f59e0b' : '#9ca3af', letterSpacing: '0.01em' }}>{s.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Duration */}
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '14px', padding: '16px', marginBottom: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <p style={{ margin: 0, fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>Duration</p>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#f59e0b' }}>{durationLabel}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <DrumPicker value={hourIdx} onChange={setHourIdx} items={hours} label="Hours" />
              <span style={{ fontSize: '28px', fontWeight: 700, color: '#4b5563', marginTop: '20px' }}>:</span>
              <DrumPicker value={minIdx} onChange={setMinIdx} items={minutes} label="Mins" />
            </div>
          </div>

          {/* Effort */}
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '14px', padding: '18px 16px 16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <EffortSlider value={effort} onChange={setEffort} />
          </div>
        </div>

        {/* Submit */}
        <div style={{ padding: '12px 20px 28px', borderTop: '1px solid #1e2124', flexShrink: 0 }}>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            style={{
              width: '100%',
              backgroundColor: canSubmit ? '#f59e0b' : '#2a2d31',
              border: 'none', borderRadius: '12px', padding: '15px',
              fontSize: '15px', fontWeight: 700,
              color: canSubmit ? '#111214' : '#4b5563',
              cursor: canSubmit ? 'pointer' : 'not-allowed',
              transition: 'background-color 0.2s',
            }}
          >
            Log Session
          </button>
        </div>
      </div>
    </>
  )
}
