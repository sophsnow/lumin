import { useState, useRef } from 'react'

interface Exercise {
  name: string
  sets: number
  icon: 'flame' | 'lightning' | 'dumbbell'
  stepIndices: number[] // flat step indices this exercise covers
}

interface Group {
  letter: string
  name: string
  color: string
  exercises: Exercise[]
}

const groups: Group[] = [
  {
    letter: 'A', name: 'Prep: Check In & Correctives', color: '#f97316',
    exercises: [
      { name: 'Prep: Check In & Correctives', sets: 1, icon: 'flame', stepIndices: [0] },
    ],
  },
  {
    letter: 'B', name: 'Transfer', color: '#ef4444',
    exercises: [
      { name: 'Banded - Pogo', sets: 3, icon: 'lightning', stepIndices: [1, 2, 3] },
    ],
  },
  {
    letter: 'C', name: 'Primary Strength', color: '#00c4b0',
    exercises: [
      { name: 'Back Squat', sets: 4, icon: 'dumbbell', stepIndices: [4, 5, 6, 7] },
      { name: 'Romanian Deadlift', sets: 3, icon: 'dumbbell', stepIndices: [8, 9, 10] },
    ],
  },
  {
    letter: 'D', name: 'Secondary Strength', color: '#818cf8',
    exercises: [
      { name: 'Bulgarian Split Squat', sets: 3, icon: 'dumbbell', stepIndices: [11, 12, 13] },
      { name: 'Leg Press', sets: 3, icon: 'dumbbell', stepIndices: [14, 15, 16] },
      { name: 'Calf Raise', sets: 4, icon: 'dumbbell', stepIndices: [17, 18, 19, 20] },
    ],
  },
]

function ExerciseIcon({ icon, color }: { icon: Exercise['icon']; color: string }) {
  return (
    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      {icon === 'flame' && <span style={{ fontSize: '16px' }}>🔥</span>}
      {icon === 'lightning' && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
          <path d="M13 2L4.09 12.96A1 1 0 0 0 5 14.5h5.5L11 22l8.91-10.96A1 1 0 0 0 19 9.5H13.5L13 2z" />
        </svg>
      )}
      {icon === 'dumbbell' && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="9" width="3" height="6" rx="1" fill="#fff" />
          <rect x="19" y="9" width="3" height="6" rx="1" fill="#fff" />
          <rect x="8" y="7" width="2" height="10" rx="1" fill="#fff" />
          <rect x="14" y="7" width="2" height="10" rx="1" fill="#fff" />
          <rect x="5" y="11" width="14" height="2" rx="1" fill="#fff" />
        </svg>
      )}
    </div>
  )
}

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M20 6L9 17L4 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ShuffleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" stroke="#6b7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

interface ViewSessionFlyoutProps {
  onClose: () => void
  currentStepIdx: number
  onNavigateTo: (stepIdx: number) => void
}

export default function ViewSessionFlyout({ onClose, currentStepIdx, onNavigateTo }: ViewSessionFlyoutProps) {
  // Start with first group expanded
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ A: true })

  const sheetRef = useRef<HTMLDivElement>(null)
  const dragStartY = useRef<number | null>(null)

  const toggle = (letter: string) =>
    setExpanded(prev => ({ ...prev, [letter]: !prev[letter] }))

  const isExerciseComplete = (ex: Exercise) =>
    ex.stepIndices[ex.stepIndices.length - 1] < currentStepIdx

  const isExerciseCurrent = (ex: Exercise) =>
    ex.stepIndices.includes(currentStepIdx)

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

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.55)', zIndex: 20, animation: 'fadeIn 0.2s ease' }} />

      {/* Sheet */}
      <div
        ref={sheetRef}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          backgroundColor: '#17191c', borderRadius: '20px 20px 0 0',
          zIndex: 21, display: 'flex', flexDirection: 'column',
          maxHeight: '88%', boxShadow: '0 -8px 40px rgba(0,0,0,0.6)',
          animation: 'slideUp 0.32s cubic-bezier(0.32,0.72,0,1)',
        }}
      >
        {/* Drag handle area */}
        <div
          onTouchStart={onDragStart} onTouchMove={onDragMove} onTouchEnd={onDragEnd}
          onMouseDown={onDragStart} onMouseMove={(e) => e.buttons === 1 && onDragMove(e)} onMouseUp={onDragEnd}
          style={{ padding: '12px 20px 0', cursor: 'grab', flexShrink: 0 }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <div style={{ width: '36px', height: '4px', backgroundColor: '#3a3d42', borderRadius: '2px' }} />
          </div>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Session Overview</h2>
              <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#6b7280' }}>Approximately 60 mins</p>
            </div>
            <button
              onClick={onClose}
              style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2a2d31', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', fontSize: '20px', lineHeight: 1 }}
            >
              ×
            </button>
          </div>
        </div>

        {/* Scrollable group list */}
        <div style={{ overflowY: 'auto', padding: '12px 20px 32px', flex: 1, scrollbarWidth: 'none' }}>
          {groups.map((group) => {
            const isOpen = !!expanded[group.letter]
            const allDone = group.exercises.every(isExerciseComplete)
            return (
              <div key={group.letter} style={{ marginBottom: '14px' }}>
                {/* Group header row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: isOpen ? '8px' : '0' }}>
                  {/* Letter badge */}
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: group.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#fff' }}>{group.letter}</span>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 700, flex: 1, color: allDone ? '#6b7280' : '#fff' }}>
                    {group.name.toUpperCase()}
                  </span>
                  <ShuffleIcon />
                  <button
                    onClick={() => toggle(group.letter)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 600, padding: '0 0 0 8px' }}
                  >
                    {isOpen ? 'Collapse' : 'Expand'}
                  </button>
                </div>

                {/* Exercise list */}
                {isOpen && (
                  <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {group.exercises.map((ex, i) => {
                      const done = isExerciseComplete(ex)
                      const current = isExerciseCurrent(ex)
                      return (
                        <button
                          key={ex.name}
                          onClick={() => { onNavigateTo(ex.stepIndices[0]); onClose() }}
                          style={{
                            width: '100%',
                            display: 'flex', alignItems: 'center', gap: '12px',
                            padding: '12px 14px',
                            borderBottom: i < group.exercises.length - 1 ? '1px solid #1e2124' : 'none',
                            backgroundColor: current ? 'rgba(0,196,176,0.08)' : 'transparent',
                            border: 'none',
                            borderBottomColor: '#1e2124',
                            borderBottomStyle: i < group.exercises.length - 1 ? 'solid' : undefined,
                            borderBottomWidth: i < group.exercises.length - 1 ? '1px' : undefined,
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          {/* Number badge with group color */}
                          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: group.color + '33', border: `1.5px solid ${group.color}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <ExerciseIcon icon={ex.icon} color={group.color} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: done ? '#6b7280' : '#fff' }}>{ex.name}</p>
                            <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>{ex.sets} set{ex.sets !== 1 ? 's' : ''}</p>
                          </div>
                          {done && <CheckIcon color="#00c4b0" />}
                          {current && !done && (
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00c4b0' }} />
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
