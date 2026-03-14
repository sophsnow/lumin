import { useState } from 'react'

// ─── Icons ─────────────────────────────────────────────────────────────────

function ArrowRight({ color = '#9ca3af' }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckSmall() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path d="M20 6L9 17L4 12" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Week-by-week program detail ────────────────────────────────────────────

const CURRENT_WEEK = 31
const TOTAL_WEEKS = 35

// Mock session completions per week (past weeks all complete, current partial, future 0)
function getWeekSessions(week: number): { done: number; total: number } {
  if (week < CURRENT_WEEK) return { done: 5, total: 5 }
  if (week === CURRENT_WEEK) return { done: 4, total: 5 }
  return { done: 0, total: 5 }
}

function WeekRow({ week, isCurrent }: { week: number; isCurrent: boolean }) {
  const { done, total } = getWeekSessions(week)
  const isPast = week < CURRENT_WEEK
  const isFuture = week > CURRENT_WEEK

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '13px 16px',
      backgroundColor: isCurrent ? 'rgba(0,196,176,0.07)' : 'transparent',
      borderBottom: '1px solid #1e2124',
      borderLeft: isCurrent ? '3px solid #00c4b0' : '3px solid transparent',
    }}>
      {/* Week number */}
      <div style={{ width: '52px', flexShrink: 0 }}>
        <p style={{ margin: 0, fontSize: '13px', fontWeight: isCurrent ? 700 : 500, color: isCurrent ? '#00c4b0' : isFuture ? '#4b5563' : '#9ca3af' }}>
          Week {week}
        </p>
        {isCurrent && <p style={{ margin: '1px 0 0', fontSize: '10px', color: '#00c4b0', fontWeight: 600 }}>CURRENT</p>}
      </div>

      {/* Session dots */}
      <div style={{ flex: 1, display: 'flex', gap: '5px', alignItems: 'center' }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            width: '28px', height: '28px', borderRadius: '6px',
            backgroundColor: i < done
              ? isPast ? '#1a2e24' : 'rgba(0,196,176,0.15)'
              : '#1e2124',
            border: `1px solid ${i < done ? (isPast ? '#22c55e' : '#00c4b0') : '#2a2d31'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {i < done && (
              isPast
                ? <CheckSmall />
                : <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00c4b0' }} />
            )}
          </div>
        ))}
      </div>

      {/* Done label */}
      <span style={{ fontSize: '12px', color: isFuture ? '#3a3d42' : isPast ? '#22c55e' : '#00c4b0', fontWeight: 600, flexShrink: 0, minWidth: '32px', textAlign: 'right' }}>
        {isFuture ? '' : `${done}/${total}`}
      </span>
    </div>
  )
}

function ProgramDetailView({ onBack }: { onBack: () => void }) {
  // Group weeks into blocks of ~5 for phase labels
  const phases = [
    { label: 'Foundation', weeks: [1, 2, 3, 4, 5] },
    { label: 'Build', weeks: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
    { label: 'Develop', weeks: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25] },
    { label: 'Peak', weeks: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35] },
  ]

  const completedWeeks = CURRENT_WEEK - 1
  const progressPct = (completedWeeks / TOTAL_WEEKS) * 100

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '14px 20px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }}>
            <ChevronLeft />
          </button>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Atis – Group 3</h2>
        </div>

        {/* Progress summary */}
        <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', padding: '14px 16px', border: '1px solid rgba(255,255,255,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#9ca3af' }}>Current progress</p>
              <p style={{ margin: '2px 0 0', fontSize: '16px', fontWeight: 700 }}>Week {CURRENT_WEEK} <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: 400 }}>of {TOTAL_WEEKS}</span></p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontSize: '13px', color: '#9ca3af' }}>This week</p>
              <p style={{ margin: '2px 0 0', fontSize: '16px', fontWeight: 700, color: '#00c4b0' }}>4 <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: 400 }}>/ 5 sessions</span></p>
            </div>
          </div>
          <div style={{ height: '5px', backgroundColor: '#2a2d31', borderRadius: '3px' }}>
            <div style={{ height: '100%', width: `${progressPct}%`, backgroundColor: '#00c4b0', borderRadius: '3px' }} />
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '11px', color: '#6b7280' }}>{Math.round(progressPct)}% complete</p>
        </div>
      </div>

      {/* Week list */}
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none' }}>
        {phases.map((phase) => (
          <div key={phase.label}>
            <div style={{ padding: '12px 20px 6px', backgroundColor: '#111214', position: 'sticky', top: 0, zIndex: 1 }}>
              <p style={{ margin: 0, fontSize: '11px', fontWeight: 700, color: '#4b5563', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{phase.label}</p>
            </div>
            <div style={{ backgroundColor: '#1c1e21', margin: '0 20px 12px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.04)' }}>
              {phase.weeks.map((week, i) => (
                <WeekRow key={week} week={week} isCurrent={week === CURRENT_WEEK} />
              ))}
            </div>
          </div>
        ))}
        <div style={{ height: '24px' }} />
      </div>
    </div>
  )
}

// ─── Program cards ──────────────────────────────────────────────────────────

function ActiveProgramCard({ onView }: { onView: () => void }) {
  return (
    <div style={{
      backgroundColor: '#1c1e21', borderRadius: '12px',
      padding: '16px', display: 'flex',
      alignItems: 'center', justifyContent: 'space-between',
      border: '1px solid rgba(255,255,255,0.04)',
    }}>
      <div>
        <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: '15px' }}>Atis – Group 3</p>
        <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#9ca3af' }}>Week 31 of 35</p>
        <p style={{ margin: 0, fontSize: '13px', color: '#9ca3af' }}>4 of 5 sessions completed this week</p>
      </div>
      <button onClick={onView} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '5px',
        color: '#9ca3af', fontSize: '14px', fontWeight: 500,
        flexShrink: 0, paddingLeft: '12px',
      }}>
        View <ArrowRight />
      </button>
    </div>
  )
}

function PastProgramCard({ name, weeks }: { name: string; weeks: number }) {
  return (
    <div style={{
      backgroundColor: '#1c1e21', borderRadius: '12px', padding: '16px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      border: '1px solid rgba(255,255,255,0.04)', opacity: 0.65,
    }}>
      <div>
        <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: '15px' }}>{name}</p>
        <p style={{ margin: '0 0 5px', fontSize: '13px', color: '#9ca3af' }}>{weeks} weeks · Completed</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17L4 12" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: '12px', color: '#22c55e', fontWeight: 600 }}>All sessions complete</span>
        </div>
      </div>
      <button style={{
        background: 'none', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '5px',
        color: '#6b7280', fontSize: '14px', fontWeight: 500,
        flexShrink: 0, paddingLeft: '12px',
      }}>
        View <ArrowRight color="#6b7280" />
      </button>
    </div>
  )
}

interface AvailableCardProps { title: string; subtitle: string; color: string; emoji: string }

function AvailableCard({ title, subtitle, color, emoji }: AvailableCardProps) {
  return (
    <div style={{
      flexShrink: 0, width: '148px',
      backgroundColor: '#1c1e21', borderRadius: '14px',
      overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)',
      cursor: 'pointer',
    }}>
      {/* Colour band */}
      <div style={{ height: '70px', backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>
        {emoji}
      </div>
      <div style={{ padding: '10px 12px 12px' }}>
        <p style={{ margin: '0 0 3px', fontSize: '13px', fontWeight: 700, lineHeight: 1.3 }}>{title}</p>
        <p style={{ margin: 0, fontSize: '11px', color: '#6b7280', lineHeight: 1.3 }}>{subtitle}</p>
      </div>
    </div>
  )
}

// ─── Main ProgramsScreen ────────────────────────────────────────────────────

export default function ProgramsScreen() {
  const [showDetail, setShowDetail] = useState(false)

  if (showDetail) {
    return <ProgramDetailView onBack={() => setShowDetail(false)} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', backgroundColor: '#111214', color: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px 4px', flexShrink: 0 }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>Programs</h1>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', padding: '12px 0 24px' }}>

        {/* ── Active ── */}
        <div style={{ padding: '0 20px 20px' }}>
          <p style={{ margin: '0 0 12px', fontSize: '17px', fontWeight: 700 }}>Active</p>
          <ActiveProgramCard onView={() => setShowDetail(true)} />
        </div>

        <div style={{ height: '1px', backgroundColor: '#1e2124', margin: '0 20px 20px' }} />

        {/* ── Past ── */}
        <div style={{ padding: '0 20px 20px' }}>
          <p style={{ margin: '0 0 12px', fontSize: '17px', fontWeight: 700 }}>Past</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PastProgramCard name="Atis – Group 2" weeks={35} />
            <PastProgramCard name="Atis – Group 1" weeks={35} />
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: '#1e2124', margin: '0 20px 20px' }} />

        {/* ── Available ── */}
        <div>
          <p style={{ margin: '0 0 16px', fontSize: '17px', fontWeight: 700, padding: '0 20px' }}>Available</p>

          {/* Recover Well */}
          <div style={{ marginBottom: '20px' }}>
            <p style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 600, color: '#9ca3af', padding: '0 20px' }}>Recover Well</p>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', padding: '0 20px 4px', scrollbarWidth: 'none' }}>
              <AvailableCard title="Head to Toe Stretch" subtitle="Full body mobility" color="#0d3d36" emoji="🧘" />
              <AvailableCard title="Back Recovery" subtitle="Targeted lumbar relief" color="#1a1a3e" emoji="🔄" />
              <AvailableCard title="Leg Rehab" subtitle="Lower limb recovery" color="#3d1a0d" emoji="🦵" />
            </div>
          </div>

          {/* Most Popular */}
          <div>
            <p style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 600, color: '#9ca3af', padding: '0 20px' }}>Most Popular</p>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', padding: '0 20px 4px', scrollbarWidth: 'none' }}>
              <AvailableCard title="Jordi's Personal" subtitle="Coach-designed strength" color="#1e1535" emoji="⚡" />
              <AvailableCard title="No Equipment at Home" subtitle="Bodyweight conditioning" color="#0d2035" emoji="🏠" />
              <AvailableCard title="Sprints Focus" subtitle="Speed & power development" color="#1a2d0d" emoji="🏃" />
            </div>
          </div>
        </div>

        <div style={{ height: '24px' }} />
      </div>
    </div>
  )
}
