import { useState, useRef } from 'react'

interface ScreeningFlyoutProps {
  onClose: () => void
  onComplete: () => void
}

interface NumberFieldProps {
  label: string
  sublabel: string
  value: string
  onChange: (v: string) => void
  unit: string
}

function NumberField({ label, sublabel, value, onChange, unit }: NumberFieldProps) {
  return (
    <div
      style={{
        padding: '16px',
        borderBottom: '1px solid #1e2124',
      }}
    >
      <div style={{ marginBottom: '10px' }}>
        <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#f3f4f6' }}>{label}</p>
        <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>{sublabel}</p>
      </div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <input
          type="number"
          inputMode="numeric"
          pattern="[0-9]*"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="—"
          style={{
            width: '100%',
            backgroundColor: '#2a2d31',
            border: '1px solid #3a3d42',
            borderRadius: '10px',
            padding: '14px 52px 14px 16px',
            fontSize: '24px',
            fontWeight: 700,
            color: '#fff',
            outline: 'none',
            textAlign: 'center',
            colorScheme: 'dark',
          }}
        />
        <span style={{
          position: 'absolute',
          right: '16px',
          fontSize: '15px',
          fontWeight: 600,
          color: '#6b7280',
          pointerEvents: 'none',
        }}>{unit}</span>
      </div>
    </div>
  )
}

export default function ScreeningFlyout({ onClose, onComplete }: ScreeningFlyoutProps) {
  const [sitReach, setSitReach] = useState('')
  const [kneeLeft, setKneeLeft] = useState('')
  const [kneeRight, setKneeRight] = useState('')
  const dragStartY = useRef<number | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const handleSubmit = () => {
    onComplete()
    onClose()
  }

  const canSubmit = sitReach !== '' && kneeLeft !== '' && kneeRight !== ''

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
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Screening</h2>
          <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6b7280' }}>
            Today · {new Date().toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' })}
          </p>
        </div>

        {/* Fields */}
        <div
          style={{
            backgroundColor: '#1c1e21',
            margin: '0 20px',
            borderRadius: '14px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <NumberField
            label="Sit & Reach"
            sublabel="Distance reached past toes"
            value={sitReach}
            onChange={setSitReach}
            unit="cm"
          />
          <NumberField
            label="Knee to Wall — Left"
            sublabel="Ankle to wall distance"
            value={kneeLeft}
            onChange={setKneeLeft}
            unit="cm"
          />
          <div style={{ borderBottom: 'none' }}>
            <NumberField
              label="Knee to Wall — Right"
              sublabel="Ankle to wall distance"
              value={kneeRight}
              onChange={setKneeRight}
              unit="cm"
            />
          </div>
        </div>

        {/* Submit */}
        <div style={{ padding: '16px 20px 28px', flexShrink: 0 }}>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            style={{
              width: '100%',
              backgroundColor: canSubmit ? '#a78bfa' : '#2a2d31',
              border: 'none',
              borderRadius: '12px',
              padding: '15px',
              fontSize: '15px',
              fontWeight: 700,
              color: canSubmit ? '#fff' : '#4b5563',
              cursor: canSubmit ? 'pointer' : 'not-allowed',
              letterSpacing: '0.01em',
              transition: 'background-color 0.2s',
            }}
          >
            Submit Screening
          </button>
        </div>
      </div>
    </>
  )
}
