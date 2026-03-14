import { useState } from 'react'
import LuminLogo from '../components/LuminLogo'
import BottomNav from '../components/BottomNav'
import WellbeingFlyout from '../components/WellbeingFlyout'
import MonthInReviewStory from '../components/MonthInReviewStory'
import ProgramsScreen from './ProgramsScreen'
import CommunityScreen from './CommunityScreen'
import ProfileScreen from './ProfileScreen'
import ScreeningFlyout from '../components/ScreeningFlyout'
import LogSessionFlyout from '../components/LogSessionFlyout'
import WeekProgressFlyout from '../components/WeekProgressFlyout'

function BellIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M18 8A6 6 0 1 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowRight({ color = '#9ca3af' }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#00c4b0" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function ClipboardIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="9" y="3" width="6" height="4" rx="1" stroke="#a78bfa" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 12h6M9 16h4" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function PlusCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#f59e0b" strokeWidth="1.8" />
      <path d="M12 8v8M8 12h8" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function WeekProgressIcon({ done, total }: { done: number; total: number }) {
  const r = 9
  const circ = 2 * Math.PI * r
  const fill = (done / total) * circ
  return (
    <svg width="28" height="28" viewBox="0 0 28 28">
      {/* Track */}
      <circle cx="14" cy="14" r={r} fill="none" stroke="#2a2d31" strokeWidth="2.5" />
      {/* Progress */}
      <circle
        cx="14" cy="14" r={r}
        fill="none"
        stroke="#34d399"
        strokeWidth="2.5"
        strokeDasharray={`${fill} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 14 14)"
      />
      {/* Label */}
      <text x="14" y="14" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fill="#34d399">
        {done}/{total}
      </text>
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#111214">
      <path d="M5 3l14 9-14 9V3z" fill="#111214" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#9ca3af" strokeWidth="1.8" />
      <path d="M12 7v5l3 3" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DumbbellIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M6.5 6.5h11M6.5 17.5h11" stroke="#9ca3af" strokeWidth="0" />
      <rect x="2" y="9" width="3" height="6" rx="1" stroke="#9ca3af" strokeWidth="1.8" />
      <rect x="19" y="9" width="3" height="6" rx="1" stroke="#9ca3af" strokeWidth="1.8" />
      <path d="M5 12h14" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="8" y="7" width="2" height="10" rx="1" stroke="#9ca3af" strokeWidth="1.8" />
      <rect x="14" y="7" width="2" height="10" rx="1" stroke="#9ca3af" strokeWidth="1.8" />
    </svg>
  )
}

const exercises = [
  { name: 'Back Squat', sets: '4 × 6', load: '80 kg' },
  { name: 'Romanian Deadlift', sets: '3 × 8', load: '60 kg' },
  { name: 'Bulgarian Split Squat', sets: '3 × 10 ea.', load: 'BW' },
  { name: 'Leg Press', sets: '3 × 12', load: '120 kg' },
  { name: 'Calf Raise', sets: '4 × 15', load: '50 kg' },
]

function CheckCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="rgba(0,196,176,0.2)" stroke="#00c4b0" strokeWidth="1.8" />
      <path d="M8 12l3 3 5-5" stroke="#00c4b0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

interface HomeScreenProps {
  onStartWorkout: () => void
  workoutState: 'idle' | 'in_progress' | 'completed'
  weekSessionsDone: number
}

export default function HomeScreen({ onStartWorkout, workoutState, weekSessionsDone }: HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'programs' | 'community' | 'profile'>('home')
  const [wellbeingOpen, setWellbeingOpen] = useState(false)
  const [wellbeingDone, setWellbeingDone] = useState(false)
  const [screeningOpen, setScreeningOpen] = useState(false)
  const [screeningDone, setScreeningDone] = useState(false)
  const [logSessionOpen, setLogSessionOpen] = useState(false)
  const [weekProgressOpen, setWeekProgressOpen] = useState(false)
  const [reviewStoryOpen, setReviewStoryOpen] = useState(false)
  const [reviewRead, setReviewRead] = useState(false)
  const [notificationCount, setNotificationCount] = useState(1)
  const [communityTab, setCommunityTab] = useState<'feed' | 'noticeboard' | 'messages'>('feed')

  const quickActions = [
    {
      id: 'wellbeing',
      label: 'Wellbeing',
      icon: wellbeingDone ? <CheckCircleIcon /> : <HeartIcon />,
      bg: wellbeingDone ? 'rgba(0,196,176,0.15)' : 'rgba(0,196,176,0.12)',
      dot: !wellbeingDone,
      onClick: () => setWellbeingOpen(true),
      border: wellbeingDone ? '1px solid rgba(0,196,176,0.4)' : '1px solid rgba(255,255,255,0.06)',
    },
    {
      id: 'screening',
      label: 'Screening',
      icon: screeningDone ? <CheckCircleIcon /> : <ClipboardIcon />,
      bg: screeningDone ? 'rgba(167,139,250,0.15)' : 'rgba(167,139,250,0.12)',
      dot: !screeningDone,
      onClick: () => setScreeningOpen(true),
      border: screeningDone ? '1px solid rgba(167,139,250,0.4)' : '1px solid rgba(255,255,255,0.06)',
    },
    { id: 'log-session', label: 'Log Session', icon: <PlusCircleIcon />, bg: 'rgba(245,158,11,0.12)', dot: false, onClick: () => setLogSessionOpen(true), border: '1px solid rgba(255,255,255,0.06)' },
    { id: 'week', label: 'This Week', icon: <WeekProgressIcon done={weekSessionsDone} total={5} />, bg: 'rgba(52,211,153,0.12)', dot: false, onClick: () => setWeekProgressOpen(true), border: '1px solid rgba(255,255,255,0.06)' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#111214', color: '#fff', position: 'relative' }}>

      {/* Status bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px 4px', flexShrink: 0 }}>
        <span style={{ fontSize: '15px', fontWeight: 600 }}>15:11</span>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <svg width="18" height="12" viewBox="0 0 18 12">
            <rect x="0" y="8" width="3" height="4" rx="0.5" fill="#fff" />
            <rect x="5" y="5" width="3" height="7" rx="0.5" fill="#fff" />
            <rect x="10" y="2" width="3" height="10" rx="0.5" fill="#fff" opacity="0.4" />
            <rect x="15" y="0" width="3" height="12" rx="0.5" fill="#fff" opacity="0.4" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 24 18">
            <path d="M1 7C5.6 2.4 13.4 1.4 19 5.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5" />
            <path d="M4.5 10.5C7.5 7.5 12.5 7 16 9.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M8 14C9.5 12.5 11.5 12 13.5 13" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="11" cy="17" r="1.5" fill="#fff" />
          </svg>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1px' }}>
            <div style={{ width: '24px', height: '12px', border: '1.5px solid #fff', borderRadius: '3px', padding: '1.5px', position: 'relative', display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '100%', height: '100%', backgroundColor: '#ef4444', borderRadius: '1px' }} />
              <span style={{ position: 'absolute', left: '2px', fontSize: '7px', fontWeight: 700, color: '#fff' }}>15</span>
            </div>
            <div style={{ width: '2px', height: '5px', backgroundColor: '#fff', borderRadius: '0 1px 1px 0', opacity: 0.6 }} />
          </div>
        </div>
      </div>

      {/* Header — home tab only */}
      {activeTab === 'home' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 20px 14px', flexShrink: 0 }}>
          <LuminLogo />
          <h1 style={{ fontSize: '22px', fontWeight: 700, margin: 0, letterSpacing: '-0.3px', flex: 1 }}>Hello, Sophia.</h1>
          <button
            onClick={() => {
              setActiveTab('community')
              setCommunityTab('noticeboard')
            }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', position: 'relative' }}
          >
            <BellIcon />
            {notificationCount > 0 && (
              <div style={{
                position: 'absolute', top: '2px', right: '2px',
                width: '16px', height: '16px', borderRadius: '50%',
                backgroundColor: '#ef4444', border: '2px solid #111214',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: '9px', fontWeight: 800, color: '#fff' }}>{notificationCount}</span>
              </div>
            )}
          </button>
        </div>
      )}

      {/* Tab: programs */}
      {activeTab === 'programs' && <ProgramsScreen />}

      {/* Tab: community */}
      {activeTab === 'community' && (
        <CommunityScreen
          initialTab={communityTab}
          onTabChange={setCommunityTab}
          hasUnreadNotice={notificationCount > 0}
          onNoticeRead={() => setNotificationCount(0)}
        />
      )}

      {/* Tab: profile */}
      {activeTab === 'profile' && <ProfileScreen />}

      {/* Scrollable content — home tab only */}
      {activeTab === 'home' && <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none' }}>

        {/* Quick action widgets */}
        <div style={{ padding: '16px 20px 20px' }}>
        <h2 style={{ margin: '0 0 12px', fontSize: '17px', fontWeight: 700 }}>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              style={{
                background: action.bg,
                border: action.border,
                borderRadius: '14px',
                padding: '12px 6px 10px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '7px',
                position: 'relative',
              }}
            >
              {action.dot && (
                <div style={{ position: 'absolute', top: '8px', right: '8px', width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
              )}
              {action.icon}
              <span style={{ fontSize: '10.5px', fontWeight: 500, color: '#d1d5db', textAlign: 'center', lineHeight: 1.2 }}>
                {action.label}
              </span>
            </button>
          ))}
        </div>
        </div>

        {/* Today's Workout — hero card */}
        <div style={{ padding: '16px 20px 8px' }}>
          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '17px', fontWeight: 700, margin: 0 }}>Today's Workout</h2>
          </div>

          {/* Hero card */}
          <div
            style={{
              backgroundColor: '#1c1e21',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {/* Card header */}
            <div
              style={{
                background: 'linear-gradient(135deg, #0d3d36 0%, #1a2e24 100%)',
                padding: '20px 20px 16px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ margin: '0 0 4px', fontSize: '12px', color: '#00c4b0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Session 4 of 5
                  </p>
                  <h3 style={{ margin: '0 0 12px', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.3px' }}>
                    Lower Body Strength
                  </h3>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <ClockIcon />
                      <span style={{ fontSize: '13px', color: '#9ca3af' }}>55 min</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <DumbbellIcon />
                      <span style={{ fontSize: '13px', color: '#9ca3af' }}>5 exercises</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Workout CTA button */}
              <button
                onClick={onStartWorkout}
                style={{
                  marginTop: '16px',
                  width: '100%',
                  backgroundColor:
                    workoutState === 'completed' ? '#1a2e24'
                    : workoutState === 'in_progress' ? '#1a2535'
                    : '#00c4b0',
                  border:
                    workoutState === 'completed' ? '1px solid #22c55e'
                    : workoutState === 'in_progress' ? '1px solid #00c4b0'
                    : 'none',
                  borderRadius: '10px',
                  padding: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '15px',
                  color:
                    workoutState === 'completed' ? '#22c55e'
                    : workoutState === 'in_progress' ? '#00c4b0'
                    : '#111214',
                  letterSpacing: '0.01em',
                }}
              >
                {workoutState === 'completed' && (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17L4 12" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Completed
                  </>
                )}
                {workoutState === 'in_progress' && (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M5 3l14 9-14 9V3z" fill="#00c4b0" />
                    </svg>
                    Continue Workout
                  </>
                )}
                {workoutState === 'idle' && (
                  <>
                    <PlayIcon />
                    Start Workout
                  </>
                )}
              </button>
            </div>

            {/* Exercise list */}
            <div style={{ padding: '4px 0' }}>
              {exercises.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '11px 20px',
                    borderBottom: i < exercises.length - 1 ? '1px solid #1e2124' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        backgroundColor: '#2a2d31',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#6b7280',
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: 500 }}>{ex.name}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: '#9ca3af' }}>{ex.sets}</span>
                    <span
                      style={{
                        fontSize: '12px',
                        color: '#00c4b0',
                        backgroundColor: 'rgba(0,196,176,0.1)',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        fontWeight: 500,
                      }}
                    >
                      {ex.load}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* View full program link */}
            <div style={{ padding: '12px 20px', borderTop: '1px solid #1e2124' }}>
              <button
                onClick={() => setActiveTab('programs')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#00c4b0',
                  fontSize: '13px',
                  fontWeight: 500,
                  padding: 0,
                }}
              >
                View full program <ArrowRight color="#00c4b0" />
              </button>
            </div>
          </div>
        </div>

        {/* Month in Review banner — always below workout */}
        <div style={{ padding: '16px 20px 0' }}>
          {!reviewRead ? (
            <button
              onClick={() => setReviewStoryOpen(true)}
              style={{
                width: '100%', border: 'none', borderRadius: '16px', cursor: 'pointer', overflow: 'hidden',
                background: 'linear-gradient(135deg, #1e0b4a 0%, #0d2a3e 50%, #003d35 100%)',
                padding: '16px', textAlign: 'left', position: 'relative',
              }}
            >
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(129,140,248,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '16px' }}>✨</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff' }}>Your Month in Review</span>
                </div>
                <span style={{ backgroundColor: '#818cf8', borderRadius: '20px', padding: '3px 9px', fontSize: '10px', fontWeight: 800, color: '#fff', letterSpacing: '0.06em' }}>NEW</span>
              </div>
              <p style={{ margin: '0 0 10px', fontSize: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}>
                March 2026 · PBs, sleep insights & more
              </p>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['🏋️', '😌', '😴', '💪', '🔥'].map((e, i) => (
                  <span key={i} style={{ fontSize: '14px' }}>{e}</span>
                ))}
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginLeft: '4px', alignSelf: 'center' }}>7 highlights →</span>
              </div>
            </button>
          ) : (
            <button
              onClick={() => setReviewStoryOpen(true)}
              style={{
                width: '100%', border: '1px solid rgba(129,140,248,0.2)', borderRadius: '16px', cursor: 'pointer',
                background: 'linear-gradient(135deg, rgba(30,11,74,0.6) 0%, rgba(13,42,62,0.6) 50%, rgba(0,61,53,0.6) 100%)',
                padding: '14px 16px', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: '12px',
              }}
            >
              <span style={{ fontSize: '20px' }}>✨</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>Your Month in Review</p>
                <p style={{ margin: '1px 0 0', fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>March 2026 · Tap to replay</p>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l6 6-6 6" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {/* Bottom padding */}
        <div style={{ height: '24px' }} />
      </div>}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {wellbeingOpen && (
        <WellbeingFlyout
          onClose={() => setWellbeingOpen(false)}
          onComplete={() => setWellbeingDone(true)}
        />
      )}

      {screeningOpen && (
        <ScreeningFlyout
          onClose={() => setScreeningOpen(false)}
          onComplete={() => setScreeningDone(true)}
        />
      )}

      {logSessionOpen && (
        <LogSessionFlyout onClose={() => setLogSessionOpen(false)} />
      )}

      {weekProgressOpen && (
        <WeekProgressFlyout onClose={() => setWeekProgressOpen(false)} />
      )}

      {reviewStoryOpen && (
        <MonthInReviewStory
          onClose={() => setReviewStoryOpen(false)}
          onComplete={() => { setReviewRead(true); setReviewStoryOpen(false) }}
        />
      )}
    </div>
  )
}
