import { useState, useRef } from 'react'

interface WeekProgressFlyoutProps {
  onClose: () => void
}

// Mock session data: date string -> number of sessions that day
const sessionData: Record<string, number> = {
  '2026-03-03': 1,
  '2026-03-04': 1,
  '2026-03-05': 2,
  '2026-03-06': 1,
  '2026-03-10': 1,
  '2026-03-11': 1,
  '2026-03-12': 2,
  '2026-03-13': 1,
  // This week (Mon 9 - today 14), sessions done = 3
  '2026-02-02': 1,
  '2026-02-04': 1,
  '2026-02-05': 2,
  '2026-02-06': 1,
  '2026-02-10': 1,
  '2026-02-11': 2,
  '2026-02-12': 1,
  '2026-02-17': 1,
  '2026-02-18': 1,
  '2026-02-19': 2,
  '2026-02-24': 1,
  '2026-02-25': 1,
  '2026-01-06': 1,
  '2026-01-07': 1,
  '2026-01-08': 2,
  '2026-01-13': 1,
  '2026-01-14': 1,
  '2026-01-20': 2,
  '2026-01-21': 1,
  '2026-01-27': 1,
  '2026-01-28': 1,
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfWeek(year: number, month: number) {
  // 0=Sun...6=Sat → convert to Mon-based (0=Mon)
  const day = new Date(year, month, 1).getDay()
  return (day + 6) % 7
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function WeekProgressFlyout({ onClose }: WeekProgressFlyoutProps) {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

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

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
  }

  const daysInMonth = getDaysInMonth(year, month)
  const firstDow = getFirstDayOfWeek(year, month)
  const totalMonthSessions = Object.entries(sessionData)
    .filter(([d]) => d.startsWith(`${year}-${pad(month + 1)}`))
    .reduce((sum, [, v]) => sum + v, 0)

  const monthName = new Date(year, month, 1).toLocaleDateString('en-AU', { month: 'long', year: 'numeric' })
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth()
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`

  // Build calendar grid (blanks + days)
  const cells: (number | null)[] = [
    ...Array(firstDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null)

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
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Session History</h2>
          <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6b7280' }}>Your training activity</p>
        </div>

        {/* Scrollable calendar body */}
        <div style={{ overflowY: 'auto', padding: '0 20px 32px', flex: 1, scrollbarWidth: 'none' }}>

          {/* Month nav */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <button onClick={prevMonth} style={{ background: '#2a2d31', border: 'none', borderRadius: '8px', width: '34px', height: '34px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px' }}>‹</button>
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>{monthName}</p>
              <p style={{ margin: '1px 0 0', fontSize: '12px', color: '#6b7280' }}>{totalMonthSessions} session{totalMonthSessions !== 1 ? 's' : ''} this month</p>
            </div>
            <button
              onClick={nextMonth}
              disabled={isCurrentMonth}
              style={{ background: isCurrentMonth ? 'transparent' : '#2a2d31', border: 'none', borderRadius: '8px', width: '34px', height: '34px', cursor: isCurrentMonth ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isCurrentMonth ? '#3a3d42' : '#fff', fontSize: '18px' }}
            >›</button>
          </div>

          {/* Day-of-week headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '6px' }}>
            {DAYS.map(d => (
              <div key={d} style={{ textAlign: 'center', fontSize: '11px', fontWeight: 600, color: '#4b5563', padding: '4px 0', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {cells.map((day, i) => {
              if (day === null) return <div key={`blank-${i}`} />

              const dateStr = `${year}-${pad(month + 1)}-${pad(day)}`
              const sessions = sessionData[dateStr] ?? 0
              const isToday = dateStr === todayStr
              const hasSessions = sessions > 0

              return (
                <div
                  key={dateStr}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: hasSessions
                      ? sessions >= 2 ? 'rgba(52,211,153,0.25)' : 'rgba(52,211,153,0.12)'
                      : isToday ? 'rgba(255,255,255,0.06)' : 'transparent',
                    border: isToday ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent',
                    gap: '2px',
                    position: 'relative',
                  }}
                >
                  <span style={{
                    fontSize: '13px',
                    fontWeight: hasSessions ? 700 : 400,
                    color: hasSessions ? '#34d399' : isToday ? '#fff' : '#6b7280',
                  }}>
                    {day}
                  </span>
                  {/* Session dots */}
                  {hasSessions && (
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {Array.from({ length: Math.min(sessions, 3) }).map((_, j) => (
                        <div key={j} style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: sessions >= 2 ? '#34d399' : '#34d399', opacity: sessions >= 2 ? 1 : 0.7 }} />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '20px', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'rgba(52,211,153,0.12)' }} />
              <span style={{ fontSize: '11px', color: '#6b7280' }}>1 session</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'rgba(52,211,153,0.25)' }} />
              <span style={{ fontSize: '11px', color: '#6b7280' }}>2+ sessions</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
