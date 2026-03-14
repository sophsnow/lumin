import { useState } from 'react'

// ─── Icons ─────────────────────────────────────────────────────────────────

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RulerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 7h18v10H3z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7 7v4M11 7v3M15 7v4M19 7v3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function KeyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="7.5" cy="15.5" r="5.5" stroke="#fff" strokeWidth="1.8" />
      <path d="M21 2l-9.6 9.6M15 8l2 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function PasskeyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="4" stroke="#fff" strokeWidth="1.8" />
      <path d="M3 21v-2a4 4 0 0 1 4-4h4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="17" r="2" stroke="#fff" strokeWidth="1.8" />
      <path d="M21 21l-1.5-1.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function DocIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 2v6h6M8 13h8M8 17h5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// ─── Sparkline ─────────────────────────────────────────────────────────────

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const W = 80, H = 28
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W
    const y = H - ((v - min) / range) * H
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Stats detail flyouts ──────────────────────────────────────────────────

const statsData = {
  sleep: {
    label: 'Sleep', color: '#818cf8', emoji: '🌙',
    value: '7.2 hrs', trend: '+0.4 hrs',  trendUp: true,
    sparkline: [6.5, 7, 6, 7.5, 8, 7, 7.2],
    rows: [
      { label: 'Avg bed time', value: '10:42 pm' },
      { label: 'Avg wake time', value: '6:01 am' },
      { label: 'Best night', value: '8.5 hrs' },
      { label: 'Worst night', value: '5.5 hrs' },
      { label: '7-day avg', value: '7.2 hrs' },
    ],
  },
  wellness: {
    label: 'Wellness', color: '#34d399', emoji: '💚',
    value: '7.4 / 10', trend: 'This week',  trendUp: true,
    sparkline: [6, 7, 6.5, 8, 7, 7.5, 7.4],
    rows: [
      { label: 'Avg mood', value: '7.6' },
      { label: 'Avg stress', value: '4.2' },
      { label: 'Avg fatigue', value: '4.8' },
      { label: 'Avg soreness', value: '3.5' },
      { label: 'Avg motivation', value: '7.8' },
    ],
  },
  training: {
    label: 'Training Load', color: '#f59e0b', emoji: '⚡',
    value: '4 sessions', trend: 'This week',  trendUp: true,
    sparkline: [3, 5, 4, 5, 4, 5, 4],
    rows: [
      { label: 'Sessions this week', value: '4 / 5' },
      { label: 'Total this month', value: '18 sessions' },
      { label: 'Avg session length', value: '62 min' },
      { label: 'Avg RPE', value: '7.1 / 10' },
      { label: 'Streak', value: '4 days' },
    ],
  },
  strength: {
    label: 'Strength', color: '#f87171', emoji: '🏋️',
    value: 'Week 31', trend: 'Atis Grp 3',  trendUp: true,
    sparkline: [60, 65, 70, 72, 75, 78, 80],
    rows: [
      { label: 'Back Squat 1RM', value: '110 kg' },
      { label: 'Romanian DL 1RM', value: '90 kg' },
      { label: 'Leg Press 1RM', value: '160 kg' },
      { label: 'Program PR (Squat)', value: '112 kg' },
      { label: 'Sessions logged', value: '153' },
    ],
  },
}

type StatKey = keyof typeof statsData

function StatDetailFlyout({ statKey, onClose }: { statKey: StatKey; onClose: () => void }) {
  const stat = statsData[statKey]
  const sheetRef = useState(null)[0]

  return (
    <>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 20, animation: 'fadeIn 0.2s ease' }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: '#17191c', borderRadius: '20px 20px 0 0',
        zIndex: 21, maxHeight: '75%', display: 'flex', flexDirection: 'column',
        boxShadow: '0 -8px 40px rgba(0,0,0,0.5)',
        animation: 'slideUp 0.32s cubic-bezier(0.32,0.72,0,1)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0' }}>
          <div style={{ width: '36px', height: '4px', backgroundColor: '#3a3d42', borderRadius: '2px' }} />
        </div>

        <div style={{ padding: '14px 20px 0', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span style={{ fontSize: '28px' }}>{stat.emoji}</span>
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{stat.label}</h2>
              <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6b7280' }}>{stat.trend}</p>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <p style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: stat.color }}>{stat.value}</p>
            </div>
          </div>

          {/* Sparkline card */}
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', padding: '14px 16px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid rgba(255,255,255,0.04)' }}>
            <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>Last 7 days</p>
            <Sparkline data={stat.sparkline} color={stat.color} />
          </div>
        </div>

        {/* Stats list */}
        <div style={{ overflowY: 'auto', padding: '0 20px 28px', flex: 1, scrollbarWidth: 'none' }}>
          <div style={{ backgroundColor: '#1c1e21', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.04)' }}>
            {stat.rows.map((row, i) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: i < stat.rows.length - 1 ? '1px solid #1e2124' : 'none' }}>
                <span style={{ fontSize: '14px', color: '#9ca3af' }}>{row.label}</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Shared row component ──────────────────────────────────────────────────

function SettingRow({ icon, label, onPress }: { icon: React.ReactNode; label: string; onPress?: () => void }) {
  return (
    <button
      onClick={onPress}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: '#1c1e21', border: 'none', borderRadius: '12px',
        padding: '14px 16px', cursor: 'pointer', marginBottom: '8px',
        textAlign: 'left',
      }}
    >
      <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#2a2d31', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
      <span style={{ flex: 1, fontSize: '15px', fontWeight: 500, color: '#fff' }}>{label}</span>
      <ChevronRight />
    </button>
  )
}

function SectionHeading({ label }: { label: string }) {
  return <p style={{ margin: '4px 4px 10px', fontSize: '14px', fontWeight: 700, color: '#6b7280' }}>{label}</p>
}

// ─── Stat card ─────────────────────────────────────────────────────────────

function StatCard({ statKey, onOpen }: { statKey: StatKey; onOpen: () => void }) {
  const stat = statsData[statKey]
  return (
    <button
      onClick={onOpen}
      style={{
        flex: 1, backgroundColor: '#1c1e21', border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: '14px', padding: '14px 12px', cursor: 'pointer',
        textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px',
        minWidth: 0,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '20px' }}>{stat.emoji}</span>
        <Sparkline data={stat.sparkline} color={stat.color} />
      </div>
      <div>
        <p style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: stat.color }}>{stat.value}</p>
        <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b7280' }}>{stat.label}</p>
      </div>
    </button>
  )
}

// ─── Main ProfileScreen ────────────────────────────────────────────────────

export default function ProfileScreen() {
  const [openStat, setOpenStat] = useState<StatKey | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', backgroundColor: '#111214', color: '#fff', position: 'relative' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 24px', scrollbarWidth: 'none' }}>

        <h1 style={{ margin: '0 0 16px', fontSize: '22px', fontWeight: 700 }}>Profile</h1>

        {/* Profile card */}
        <button style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
          backgroundColor: '#1c1e21', border: 'none', borderRadius: '14px',
          padding: '14px 16px', cursor: 'pointer', marginBottom: '8px', textAlign: 'left',
        }}>
          <img src="/profile.png" alt="Profile" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>Sophia Witherington</p>
            <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6b7280' }}>Edit Profile</p>
          </div>
          <ChevronRight />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <SettingRow icon={<RulerIcon />} label="Units of Measure" />
          <SettingRow icon={<LinkIcon />} label="Integrations" />
        </div>

        {/* My Stats */}
        <SectionHeading label="My Stats" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '24px' }}>
          {(Object.keys(statsData) as StatKey[]).map(key => (
            <StatCard key={key} statKey={key} onOpen={() => setOpenStat(key)} />
          ))}
        </div>

        {/* Security */}
        <SectionHeading label="Security Settings" />
        <div style={{ marginBottom: '20px' }}>
          <SettingRow icon={<KeyIcon />} label="Update Password" />
          <SettingRow icon={<ShieldIcon />} label="Two Factor Authentication" />
          <SettingRow icon={<PasskeyIcon />} label="Passkeys" />
        </div>

        {/* Legal */}
        <SectionHeading label="Legal" />
        <SettingRow icon={<DocIcon />} label="Terms of Service" />
        <SettingRow icon={<ShieldIcon />} label="Privacy Policy" />
      </div>

      {/* Stat flyout */}
      {openStat && (
        <StatDetailFlyout statKey={openStat} onClose={() => setOpenStat(null)} />
      )}
    </div>
  )
}
