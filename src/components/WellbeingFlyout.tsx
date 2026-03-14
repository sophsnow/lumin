import { useState, useRef } from 'react'

interface WellbeingFlyoutProps {
  onClose: () => void
  onComplete: () => void
}

interface SliderProps {
  label: string
  sublabel: string
  value: number
  onChange: (v: number) => void
  lowLabel: string
  highLabel: string
  color: string
}

function Slider({ label, sublabel, value, onChange, lowLabel, highLabel, color }: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = trackRef.current!.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    onChange(Math.round(pct * 9) + 1)
  }

  const pct = ((value - 1) / 9) * 100

  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
        <div>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#f3f4f6' }}>{label}</span>
          <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '6px' }}>{sublabel}</span>
        </div>
        <span style={{ fontSize: '18px', fontWeight: 700, color, minWidth: '24px', textAlign: 'right' }}>{value}</span>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        style={{
          position: 'relative',
          height: '6px',
          backgroundColor: '#2a2d31',
          borderRadius: '3px',
          cursor: 'pointer',
          marginBottom: '6px',
        }}
      >
        {/* Fill */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${pct}%`,
            backgroundColor: color,
            borderRadius: '3px',
            transition: 'width 0.1s',
          }}
        />
        {/* Thumb */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: `${pct}%`,
            transform: 'translate(-50%, -50%)',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: color,
            boxShadow: `0 0 0 3px rgba(0,0,0,0.6), 0 0 8px ${color}60`,
            transition: 'left 0.1s',
          }}
        />
        {/* Tick marks */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            onClick={(e) => { e.stopPropagation(); onChange(i + 1) }}
            style={{
              position: 'absolute',
              top: '50%',
              left: `${(i / 9) * 100}%`,
              transform: 'translate(-50%, -50%)',
              width: '14px',
              height: '14px',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: '#6b7280' }}>{lowLabel}</span>
        <span style={{ fontSize: '11px', color: '#6b7280' }}>{highLabel}</span>
      </div>
    </div>
  )
}

function TimeInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ flex: 1 }}>
      <p style={{ margin: '0 0 8px', fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>{label}</p>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          backgroundColor: '#2a2d31',
          border: '1px solid #3a3d42',
          borderRadius: '10px',
          padding: '12px 14px',
          fontSize: '18px',
          fontWeight: 600,
          color: '#fff',
          outline: 'none',
          colorScheme: 'dark',
          cursor: 'pointer',
        }}
      />
    </div>
  )
}

const sliders = [
  { id: 'sleep', label: 'Sleep Quality', sublabel: 'how well did you sleep?', lowLabel: 'Terrible', highLabel: 'Amazing', color: '#818cf8' },
  { id: 'soreness', label: 'Soreness', sublabel: 'muscle soreness right now', lowLabel: 'None', highLabel: 'Very sore', color: '#f87171' },
  { id: 'stress', label: 'Stress', sublabel: 'mental/emotional stress', lowLabel: 'None', highLabel: 'Very high', color: '#fb923c' },
  { id: 'fatigue', label: 'Fatigue', sublabel: 'overall tiredness', lowLabel: 'Fresh', highLabel: 'Exhausted', color: '#facc15' },
  { id: 'mood', label: 'Mood', sublabel: 'how are you feeling?', lowLabel: 'Very low', highLabel: 'Great', color: '#34d399' },
  { id: 'motivation', label: 'Motivation', sublabel: 'readiness to train', lowLabel: 'Not at all', highLabel: 'Fired up', color: '#00c4b0' },
]

export default function WellbeingFlyout({ onClose, onComplete }: WellbeingFlyoutProps) {
  const [bedTime, setBedTime] = useState('22:30')
  const [wakeTime, setWakeTime] = useState('06:30')
  const [values, setValues] = useState<Record<string, number>>({
    sleep: 7, soreness: 3, stress: 4, fatigue: 4, mood: 7, motivation: 8,
  })
  const dragStartY = useRef<number | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const setValue = (id: string, v: number) => setValues((prev) => ({ ...prev, [id]: v }))

  const handleSubmit = () => {
    onComplete()
    onClose()
  }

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
    const delta = y - dragStartY.current
    if (delta > 80) {
      onClose()
    } else {
      sheetRef.current.style.transform = ''
      sheetRef.current.style.transition = 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)'
      setTimeout(() => { if (sheetRef.current) sheetRef.current.style.transition = '' }, 300)
    }
    dragStartY.current = null
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          zIndex: 10,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        onTouchStart={onDragStart}
        onTouchMove={onDragMove}
        onTouchEnd={onDragEnd}
        onMouseDown={onDragStart}
        onMouseMove={(e) => e.buttons === 1 && onDragMove(e)}
        onMouseUp={onDragEnd}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#17191c',
          borderRadius: '20px 20px 0 0',
          zIndex: 11,
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '88%',
          boxShadow: '0 -8px 40px rgba(0,0,0,0.5)',
          animation: 'slideUp 0.32s cubic-bezier(0.32, 0.72, 0, 1)',
          cursor: 'grab',
        }}
      >
        {/* Drag handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0' }}>
          <div style={{ width: '36px', height: '4px', backgroundColor: '#3a3d42', borderRadius: '2px' }} />
        </div>

        {/* Header */}
        <div style={{ padding: '14px 20px 12px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Wellbeing Check-in</h2>
          <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6b7280' }}>Today · {new Date().toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
        </div>

        {/* Scrollable body */}
        <div style={{ overflowY: 'auto', padding: '4px 20px 24px', flex: 1, scrollbarWidth: 'none' }}>

          {/* Sleep times */}
          <div
            style={{
              backgroundColor: '#1c1e21',
              borderRadius: '14px',
              padding: '16px',
              marginBottom: '24px',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <p style={{ margin: '0 0 14px', fontSize: '14px', fontWeight: 600, color: '#f3f4f6' }}>
              🌙 Sleep Times
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <TimeInput label="Bed time" value={bedTime} onChange={setBedTime} />
              <TimeInput label="Wake time" value={wakeTime} onChange={setWakeTime} />
            </div>
          </div>

          {/* Sliders */}
          <div
            style={{
              backgroundColor: '#1c1e21',
              borderRadius: '14px',
              padding: '20px 16px 4px',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {sliders.map((s) => (
              <Slider
                key={s.id}
                label={s.label}
                sublabel={s.sublabel}
                value={values[s.id]}
                onChange={(v) => setValue(s.id, v)}
                lowLabel={s.lowLabel}
                highLabel={s.highLabel}
                color={s.color}
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <div style={{ padding: '12px 20px 20px', borderTop: '1px solid #1e2124', flexShrink: 0 }}>
          <button
            onClick={handleSubmit}
            style={{
              width: '100%',
              backgroundColor: '#00c4b0',
              border: 'none',
              borderRadius: '12px',
              padding: '15px',
              fontSize: '15px',
              fontWeight: 700,
              color: '#111214',
              cursor: 'pointer',
              letterSpacing: '0.01em',
            }}
          >
            Submit Check-in
          </button>
        </div>
      </div>
    </>
  )
}
