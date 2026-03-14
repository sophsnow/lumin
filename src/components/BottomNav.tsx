import type React from 'react'

type Tab = 'home' | 'programs' | 'community' | 'profile'

interface BottomNavProps {
  activeTab?: Tab
  onTabChange?: (tab: Tab) => void
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
        fill={active ? '#00c4b0' : 'none'}
        stroke={active ? '#00c4b0' : '#6b7280'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ProgramsIcon({ active }: { active: boolean }) {
  const color = active ? '#00c4b0' : '#6b7280'
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="9" rx="1.5" stroke={color} strokeWidth="1.8" />
      <rect x="3" y="15" width="7" height="6" rx="1.5" stroke={color} strokeWidth="1.8" />
      <rect x="14" y="3" width="7" height="6" rx="1.5" stroke={color} strokeWidth="1.8" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" stroke={color} strokeWidth="1.8" />
    </svg>
  )
}

function CommunityIcon({ active }: { active: boolean }) {
  const color = active ? '#00c4b0' : '#6b7280'
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="3.5" stroke={color} strokeWidth="1.8" />
      <path d="M2 20C2 16.686 5.134 14 9 14" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="8" r="2.5" stroke={color} strokeWidth="1.8" />
      <path d="M13.5 20C13.5 17.515 15.015 15.5 17 15.5C18.985 15.5 20.5 17.515 20.5 20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ProfileIcon({ active }: { active: boolean }) {
  const color = active ? '#00c4b0' : '#6b7280'
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8" />
      <path d="M4 20C4 16.686 7.582 14 12 14C16.418 14 20 16.686 20 20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default function BottomNav({ activeTab = 'home', onTabChange }: BottomNavProps) {
  const tabs: { id: Tab; label: string; icon: React.ReactNode; badge?: boolean }[] = [
    { id: 'home', label: 'Home', icon: <HomeIcon active={activeTab === 'home'} /> },
    { id: 'programs', label: 'My Programs', icon: <ProgramsIcon active={activeTab === 'programs'} /> },
    { id: 'community', label: 'Community', icon: <CommunityIcon active={activeTab === 'community'} /> },
    { id: 'profile', label: 'Profile', icon: <ProfileIcon active={activeTab === 'profile'} /> },
  ]


  return (
    <div
      style={{
        display: 'flex',
        borderTop: '1px solid #1e2022',
        backgroundColor: '#111214',
        paddingBottom: '16px',
        paddingTop: '8px',
        flexShrink: 0,
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange?.(tab.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
              position: 'relative',
            }}
          >
            <div style={{ position: 'relative' }}>
              {tab.icon}
              {tab.badge && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-3px',
                    width: '9px',
                    height: '9px',
                    backgroundColor: '#ef4444',
                    borderRadius: '50%',
                    border: '1.5px solid #111214',
                  }}
                />
              )}
            </div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 500,
                color: isActive ? '#00c4b0' : '#6b7280',
              }}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
