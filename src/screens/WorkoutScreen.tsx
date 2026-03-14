import { useState, useRef } from 'react'
import { workoutSteps, getNextUp, type ExerciseStep, type PrepStep } from '../data/workout'
import Confetti from '../components/Confetti'
import ViewSessionFlyout from '../components/ViewSessionFlyout'

interface WorkoutScreenProps {
  initialStepIdx: number
  onSaveAndExit: (stepIdx: number) => void
  onComplete: () => void
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function LightningIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M13 2L4.09 12.96A1 1 0 0 0 5 14.5h5.5L11 22l8.91-10.96A1 1 0 0 0 19 9.5H13.5L13 2z" fill="#6b7280" stroke="#6b7280" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

function DumbbellIcon2() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="9" width="3" height="6" rx="1" stroke="#6b7280" strokeWidth="1.8" />
      <rect x="19" y="9" width="3" height="6" rx="1" stroke="#6b7280" strokeWidth="1.8" />
      <path d="M5 12h14" stroke="#6b7280" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="8" y="7" width="2" height="10" rx="1" stroke="#6b7280" strokeWidth="1.8" />
      <rect x="14" y="7" width="2" height="10" rx="1" stroke="#6b7280" strokeWidth="1.8" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" stroke="#9ca3af" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckIcon2() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M20 6L9 17L4 12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Complete Screen ──────────────────────────────────────────────────────────

const durationOptions = ['Unspecified', ...Array.from({ length: 24 }, (_, i) => {
  const mins = (i + 1) * 5
  return mins < 60 ? `${mins} minutes` : mins === 60 ? '1 hour' : `${Math.floor(mins / 60)}h ${mins % 60 > 0 ? `${mins % 60}m` : ''}`.trim()
})]

function CompleteScreen({ onSubmit, onBack }: { onSubmit: () => void; onBack: () => void }) {
  const today = new Date().toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  const [durIdx, setDurIdx] = useState(0)
  const [rpe, setRpe] = useState(5)
  const [comments, setComments] = useState('')
  const [showConfetti, setShowConfetti] = useState(false)

  const handleSubmit = () => {
    setShowConfetti(true)
  }

  const ITEM_H = 44
  const dragRef = useRef<number | null>(null)
  const startValRef = useRef(0)

  const rpeColor = rpe <= 3 ? '#34d399' : rpe <= 5 ? '#facc15' : rpe <= 7 ? '#fb923c' : '#f87171'
  const rpeLabel = rpe <= 2 ? 'Rest' : rpe <= 4 ? 'Easy' : rpe <= 6 ? 'Moderate' : rpe <= 8 ? 'Hard' : rpe <= 9 ? 'Very Hard' : 'Maximal'
  const rpePct = ((rpe - 1) / 9) * 100
  const trackRef = useRef<HTMLDivElement>(null)
  const rpeDragging = useRef(false)

  const rpeFromClientX = (clientX: number) => {
    const rect = trackRef.current!.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    return Math.round(pct * 9) + 1
  }

  const handleRpeMouseDown = (e: React.MouseEvent) => {
    rpeDragging.current = true
    setRpe(rpeFromClientX(e.clientX))
  }
  const handleRpeMouseMove = (e: React.MouseEvent) => {
    if (!rpeDragging.current) return
    setRpe(rpeFromClientX(e.clientX))
  }
  const handleRpeMouseUp = () => { rpeDragging.current = false }

  const handleRpeTouchStart = (e: React.TouchEvent) => {
    setRpe(rpeFromClientX(e.touches[0].clientX))
  }
  const handleRpeTouchMove = (e: React.TouchEvent) => {
    setRpe(rpeFromClientX(e.touches[0].clientX))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#111214', color: '#fff', position: 'relative' }}>
      {showConfetti && <Confetti onDone={onSubmit} />}
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', flexShrink: 0 }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>Session 1</h1>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><MenuIcon /></button>
      </div>

      {/* Scrollable body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px 24px', scrollbarWidth: 'none' }}>

        {/* Workout Date */}
        <div style={{ marginBottom: '28px' }}>
          <p style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, textAlign: 'center', color: '#d1d5db' }}>Workout Date</p>
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', padding: '14px 16px' }}>
            <p style={{ margin: 0, fontSize: '15px', color: '#fff' }}>{today}</p>
          </div>
        </div>

        {/* Training Duration */}
        <div style={{ marginBottom: '28px' }}>
          <p style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, textAlign: 'center', color: '#d1d5db' }}>Training Duration</p>
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', padding: '8px 16px', overflow: 'hidden' }}>
            {/* Drum picker */}
            <div
              style={{ position: 'relative', height: `${ITEM_H * 3}px`, cursor: 'ns-resize', userSelect: 'none' }}
              onTouchStart={(e) => { dragRef.current = e.touches[0].clientY; startValRef.current = durIdx }}
              onTouchMove={(e) => {
                if (dragRef.current === null) return
                const delta = Math.round((dragRef.current - e.touches[0].clientY) / ITEM_H)
                setDurIdx(Math.max(0, Math.min(durationOptions.length - 1, startValRef.current + delta)))
              }}
              onTouchEnd={() => { dragRef.current = null }}
              onMouseDown={(e) => { dragRef.current = e.clientY; startValRef.current = durIdx }}
              onMouseMove={(e) => {
                if (e.buttons !== 1 || dragRef.current === null) return
                const delta = Math.round((dragRef.current - e.clientY) / ITEM_H)
                setDurIdx(Math.max(0, Math.min(durationOptions.length - 1, startValRef.current + delta)))
              }}
              onMouseUp={() => { dragRef.current = null }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: `${ITEM_H}px`, background: 'linear-gradient(to bottom, #1c1e21, transparent)', zIndex: 2, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: `${ITEM_H}px`, background: 'linear-gradient(to top, #1c1e21, transparent)', zIndex: 2, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: `${ITEM_H}px`, left: 0, right: 0, height: `${ITEM_H}px`, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '8px', pointerEvents: 'none' }} />
              <div style={{ transform: `translateY(${(1 - durIdx) * ITEM_H}px)`, transition: 'transform 0.15s ease' }}>
                {durationOptions.map((opt, i) => (
                  <div key={opt} onClick={() => setDurIdx(i)} style={{ height: `${ITEM_H}px`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: i === durIdx ? '17px' : '14px', fontWeight: i === durIdx ? 600 : 400, color: i === durIdx ? '#fff' : '#4b5563', cursor: 'pointer', transition: 'all 0.15s' }}>
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Training Intensity RPE */}
        <div style={{ marginBottom: '28px' }}>
          <p style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, textAlign: 'center', color: '#d1d5db' }}>Training Intensity (RPE)</p>
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', padding: '20px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: rpeColor }}>{rpeLabel}</span>
            </div>
            <div
              ref={trackRef}
              onMouseDown={handleRpeMouseDown}
              onMouseMove={handleRpeMouseMove}
              onMouseUp={handleRpeMouseUp}
              onMouseLeave={handleRpeMouseUp}
              onTouchStart={handleRpeTouchStart}
              onTouchMove={handleRpeTouchMove}
              style={{ position: 'relative', height: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '6px', userSelect: 'none', touchAction: 'none' }}
            >
              {/* Track bg */}
              <div style={{ position: 'absolute', left: 0, right: 0, height: '6px', backgroundColor: '#2a2d31', borderRadius: '3px' }} />
              {/* Fill */}
              <div style={{ position: 'absolute', left: 0, height: '6px', width: `${rpePct}%`, backgroundColor: rpeColor, borderRadius: '3px' }} />
              {/* Thumb */}
              <div style={{ position: 'absolute', left: `${rpePct}%`, transform: 'translateX(-50%)', width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#fff', boxShadow: `0 0 0 3px ${rpeColor}, 0 2px 8px rgba(0,0,0,0.4)` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Rest</span>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Maximal</span>
            </div>
          </div>
        </div>

        {/* Comments */}
        <div>
          <p style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, textAlign: 'center', color: '#d1d5db' }}>Workout Comments</p>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="How did it go?"
            rows={4}
            style={{ width: '100%', backgroundColor: '#1c1e21', border: '1px solid #2a2d31', borderRadius: '12px', padding: '14px 16px', fontSize: '14px', color: '#fff', outline: 'none', resize: 'none', boxSizing: 'border-box', colorScheme: 'dark', fontFamily: 'inherit' }}
          />
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px 24px', borderTop: '1px solid #1e2124', flexShrink: 0 }}>
        <button onClick={onBack} style={{ width: '48px', height: '48px', backgroundColor: '#00c4b0', border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ChevronLeft />
        </button>
        <button
          onClick={handleSubmit}
          disabled={showConfetti}
          style={{ backgroundColor: '#00c4b0', border: 'none', borderRadius: '10px', padding: '14px 32px', fontSize: '14px', fontWeight: 700, color: '#111214', cursor: showConfetti ? 'default' : 'pointer', letterSpacing: '0.05em' }}
        >
          SUBMIT
        </button>
      </div>
    </div>
  )
}

// ─── Prep Step ─────────────────────────────────────────────────────────────────

function PrepView({ step }: { step: PrepStep }) {
  const [comment, setComment] = useState('')
  const [commenting, setCommenting] = useState(false)

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none' }}>
      {/* Exercise title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px 14px' }}>
        <div style={{ width: '42px', height: '42px', backgroundColor: '#2a2d31', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '20px' }}>🔥</span>
        </div>
        <span style={{ fontSize: '16px', fontWeight: 600 }}>{step.exerciseName}</span>
      </div>

      {/* Set counter */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px 16px' }}>
        <span style={{ fontSize: '16px', fontWeight: 700 }}>Set 1 of 1</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['INFO', 'HISTORY'].map((label) => (
            <button key={label} style={{ backgroundColor: '#1c1e21', border: 'none', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', fontWeight: 700, color: '#fff', cursor: 'pointer', letterSpacing: '0.04em' }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', height: '1px', backgroundColor: '#1e2124' }} />

      {/* Notes */}
      <div style={{ padding: '16px 20px' }}>
        <p style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: 600 }}>Notes</p>
        {step.notes.map((group) => (
          <div key={group.section} style={{ marginBottom: '16px' }}>
            <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#9ca3af' }}>{group.section}</p>
            <ul style={{ margin: 0, paddingLeft: '16px' }}>
              {group.items.map((item) => (
                <li key={item} style={{ fontSize: '13px', color: '#d1d5db', marginBottom: '5px', lineHeight: 1.45 }}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ width: '100%', height: '1px', backgroundColor: '#1e2124' }} />

      {/* Comment */}
      <div style={{ padding: '14px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Comment</p>
            <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>Optional</p>
          </div>
          {!commenting && (
            <button onClick={() => setCommenting(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 600, padding: 0 }}>Add Comment</button>
          )}
        </div>
        {commenting && (
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment..."
            rows={3}
            autoFocus
            style={{ marginTop: '10px', width: '100%', backgroundColor: '#1c1e21', border: '1px solid #2a2d31', borderRadius: '10px', padding: '12px', fontSize: '14px', color: '#fff', outline: 'none', resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit', colorScheme: 'dark' }}
          />
        )}
      </div>

      <div style={{ width: '100%', height: '1px', backgroundColor: '#1e2124' }} />

      {/* Skip/Swap */}
      <div style={{ padding: '14px 20px' }}>
        <button style={{ backgroundColor: 'transparent', border: '1px solid #00c4b0', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', fontWeight: 700, color: '#00c4b0', cursor: 'pointer', letterSpacing: '0.04em' }}>SKIP/SWAP</button>
      </div>
    </div>
  )
}

// ─── Exercise Step ────────────────────────────────────────────────────────────

interface ExerciseInputs { reps: string; weight: string; comment: string; commenting: boolean }

function ExerciseView({ step, inputs, onChange }: { step: ExerciseStep; inputs: ExerciseInputs; onChange: (v: ExerciseInputs) => void }) {
  const isComplete = inputs.reps !== '' && inputs.weight !== ''

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none' }}>
      {/* Exercise title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px 14px' }}>
        <div style={{ width: '42px', height: '42px', backgroundColor: '#2a2d31', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {step.icon === 'lightning' ? <LightningIcon /> : <DumbbellIcon2 />}
        </div>
        <span style={{ fontSize: '16px', fontWeight: 600 }}>{step.exerciseName}</span>
      </div>

      {/* Set counter */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px 16px' }}>
        <span style={{ fontSize: '16px', fontWeight: 700 }}>Set {step.setNum} of {step.totalSets}</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['INFO', 'HISTORY'].map((label) => (
            <button key={label} style={{ backgroundColor: '#1c1e21', border: 'none', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', fontWeight: 700, color: '#fff', cursor: 'pointer', letterSpacing: '0.04em' }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', height: '1px', backgroundColor: '#1e2124' }} />

      {/* Reps row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #1e2124' }}>
        <div>
          <p style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>Reps</p>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>Target: {step.targetReps}</p>
        </div>
        <input
          type="number"
          inputMode="numeric"
          value={inputs.reps}
          onChange={(e) => onChange({ ...inputs, reps: e.target.value })}
          placeholder={step.targetReps}
          style={{ width: '90px', backgroundColor: '#1c1e21', border: '1px solid #2a2d31', borderRadius: '8px', padding: '10px 12px', fontSize: '20px', fontWeight: 700, color: '#fff', textAlign: 'center', outline: 'none', colorScheme: 'dark' }}
        />
      </div>

      {/* Weight row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #1e2124' }}>
        <div>
          <p style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>Weight</p>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>Target: {step.targetWeight}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 600, padding: 0, whiteSpace: 'nowrap' }}>Set 1RM</button>
          <div style={{ position: 'relative' }}>
            <input
              type="number"
              inputMode="decimal"
              value={inputs.weight}
              onChange={(e) => onChange({ ...inputs, weight: e.target.value })}
              placeholder="0"
              style={{ width: '90px', backgroundColor: '#1c1e21', border: '1px solid #2a2d31', borderRadius: '8px', padding: '10px 28px 10px 12px', fontSize: '20px', fontWeight: 700, color: '#fff', textAlign: 'center', outline: 'none', colorScheme: 'dark' }}
            />
            <span style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '12px', color: '#6b7280', pointerEvents: 'none' }}>KG</span>
          </div>
        </div>
      </div>

      {/* Comment row */}
      <div style={{ padding: '14px 20px', borderBottom: '1px solid #1e2124' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Comment</p>
            <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>Optional</p>
          </div>
          {!inputs.commenting && (
            <button onClick={() => onChange({ ...inputs, commenting: true })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 600, padding: 0 }}>Add Comment</button>
          )}
        </div>
        {inputs.commenting && (
          <textarea
            value={inputs.comment}
            onChange={(e) => onChange({ ...inputs, comment: e.target.value })}
            placeholder="Add a comment..."
            rows={3}
            autoFocus
            style={{ marginTop: '10px', width: '100%', backgroundColor: '#1c1e21', border: '1px solid #2a2d31', borderRadius: '10px', padding: '12px', fontSize: '14px', color: '#fff', outline: 'none', resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit', colorScheme: 'dark' }}
          />
        )}
      </div>

      {/* Skip/Swap + Incomplete */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' }}>
        <button style={{ backgroundColor: 'transparent', border: '1px solid #00c4b0', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', fontWeight: 700, color: '#00c4b0', cursor: 'pointer', letterSpacing: '0.04em' }}>SKIP/SWAP</button>
        <span style={{ fontSize: '13px', fontWeight: 700, color: isComplete ? '#22c55e' : '#6b7280', letterSpacing: '0.06em' }}>
          {isComplete ? 'COMPLETE' : 'INCOMPLETE'}
        </span>
      </div>
    </div>
  )
}

// ─── Main WorkoutScreen ───────────────────────────────────────────────────────

export default function WorkoutScreen({ initialStepIdx, onSaveAndExit, onComplete }: WorkoutScreenProps) {
  const [stepIdx, setStepIdx] = useState(initialStepIdx)
  const [inputs, setInputs] = useState<Record<number, ExerciseInputs>>({})
  const [sessionOverviewOpen, setSessionOverviewOpen] = useState(false)
  const totalSteps = workoutSteps.length

  const currentStep = workoutSteps[stepIdx]
  const nextUp = getNextUp(stepIdx)
  const progress = stepIdx / (totalSteps - 1)
  const isLastBeforeComplete = stepIdx === totalSteps - 2
  const isComplete = currentStep.type === 'complete'

  const getInputs = (idx: number): ExerciseInputs =>
    inputs[idx] ?? { reps: '', weight: '', comment: '', commenting: false }

  const goNext = () => { if (stepIdx < totalSteps - 1) setStepIdx(s => s + 1) }
  const goPrev = () => { if (stepIdx > 0) setStepIdx(s => s - 1) }

  if (isComplete) {
    return (
      <div style={{ height: '100%' }}>
        <CompleteScreen onSubmit={onComplete} onBack={goPrev} />
      </div>
    )
  }

  // currentStep is guaranteed non-complete here (early return above handles complete)
  const nonCompleteStep = currentStep as PrepStep | ExerciseStep
  const bannerColor = nonCompleteStep.groupColor
  const groupLabel = nonCompleteStep.groupLabel
  const groupNum = nonCompleteStep.groupNum
  const totalGroups = nonCompleteStep.totalGroups

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#111214', color: '#fff', position: 'relative' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', flexShrink: 0 }}>
        <button
          onClick={() => onSaveAndExit(stepIdx)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
        >
          <HomeIcon />
        </button>
        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>Session 1</h1>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><MenuIcon /></button>
      </div>

      {/* Section banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: bannerColor, padding: '7px 20px', flexShrink: 0 }}>
        <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.07em', color: '#fff' }}>{groupLabel}</span>
        <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.85)' }}>GROUP {groupNum} OF {totalGroups}</span>
      </div>

      {/* Scrollable content */}
      {currentStep.type === 'prep' && <PrepView step={currentStep} />}
      {currentStep.type === 'exercise' && (
        <ExerciseView
          step={currentStep}
          inputs={getInputs(stepIdx)}
          onChange={(v) => setInputs(prev => ({ ...prev, [stepIdx]: v }))}
        />
      )}

      {/* Bottom bar */}
      <div style={{ flexShrink: 0, borderTop: '1px solid #1e2124', backgroundColor: '#111214' }}>
        {/* Next up */}
        {nextUp && (
          <div style={{ padding: '10px 20px 6px' }}>
            <p style={{ margin: '0 0 1px', fontSize: '11px', fontWeight: 600, color: '#6b7280', letterSpacing: '0.05em' }}>{nextUp.label}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#d1d5db' }}>{nextUp.detail}</p>
              {nextUp.reps && <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>{nextUp.reps}</p>}
            </div>
          </div>
        )}

        {/* Progress bar */}
        <div style={{ height: '3px', backgroundColor: '#1e2124', margin: '8px 0 0' }}>
          <div style={{ height: '100%', width: `${progress * 100}%`, backgroundColor: '#00c4b0', transition: 'width 0.3s ease' }} />
        </div>

        {/* VIEW SESSION + nav buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px 16px' }}>
          <button onClick={() => setSessionOverviewOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', padding: 0 }}>VIEW SESSION</button>
          <div style={{ display: 'flex', gap: '10px' }}>
            {stepIdx > 0 && (
              <button onClick={goPrev} style={{ width: '44px', height: '44px', backgroundColor: '#00c4b0', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ChevronLeft />
              </button>
            )}
            <button onClick={goNext} style={{ width: '44px', height: '44px', backgroundColor: '#00c4b0', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {isLastBeforeComplete ? <CheckIcon2 /> : <ChevronRight />}
            </button>
          </div>
        </div>
      </div>

      {sessionOverviewOpen && (
        <ViewSessionFlyout
          onClose={() => setSessionOverviewOpen(false)}
          currentStepIdx={stepIdx}
          onNavigateTo={(idx) => { setStepIdx(idx); setSessionOverviewOpen(false) }}
        />
      )}
    </div>
  )
}
