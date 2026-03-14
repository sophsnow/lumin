import { useState, useEffect } from 'react'

// ─── Icons ─────────────────────────────────────────────────────────────────

function HighFiveIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"
        fill={filled ? '#f59e0b' : 'none'} stroke={filled ? '#f59e0b' : '#6b7280'} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
        stroke={filled ? '#f59e0b' : '#6b7280'} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function CommentIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        stroke="#6b7280" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function PencilIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
        stroke="#111214" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
        stroke="#111214" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"
        fill="#f59e0b" stroke="#f59e0b" strokeWidth="1.5" />
      <circle cx="12" cy="9" r="2.5" fill="#111214" />
    </svg>
  )
}

function Avatar({ initials, color, size = 38 }: { initials: string; color: string; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', backgroundColor: color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, fontSize: size * 0.36, fontWeight: 700, color: '#fff',
    }}>
      {initials}
    </div>
  )
}

// ─── Feed ──────────────────────────────────────────────────────────────────

interface FeedPost {
  id: number; user: string; initials: string; color: string
  timeAgo: string; workout: string; duration: string; sessions: string
  highFives: number; comments: { user: string; initials: string; color: string; text: string }[]
  sport: string; sportEmoji: string
}

const feedPosts: FeedPost[] = [
  {
    id: 1, user: 'Marcus T.', initials: 'MT', color: '#7c3aed',
    timeAgo: '12 min ago', workout: 'Lower Body Strength', duration: '58 min', sessions: 'Session 4 of 5',
    highFives: 4, sport: 'Weights', sportEmoji: '🏋️',
    comments: [
      { user: 'Coach Jordi', initials: 'CJ', color: '#00c4b0', text: 'Beast mode 💪 great work Marcus' },
    ],
  },
  {
    id: 2, user: 'Priya K.', initials: 'PK', color: '#db2777',
    timeAgo: '1 hr ago', workout: 'Transfer & Primary Strength', duration: '1h 12min', sessions: 'Session 3 of 5',
    highFives: 7, sport: 'Training', sportEmoji: '⚡',
    comments: [],
  },
  {
    id: 3, user: 'Liam O.', initials: 'LO', color: '#ea580c',
    timeAgo: '2 hr ago', workout: 'Morning Run', duration: '45 min', sessions: '8.4 km',
    highFives: 11, sport: 'Running', sportEmoji: '🏃',
    comments: [
      { user: 'Sophia W.', initials: 'SW', color: '#818cf8', text: 'Smashed it Liam! 🔥' },
      { user: 'Marcus T.', initials: 'MT', color: '#7c3aed', text: 'Solid pace bro' },
    ],
  },
  {
    id: 4, user: 'Anika R.', initials: 'AR', color: '#059669',
    timeAgo: '3 hr ago', workout: 'Yoga & Recovery', duration: '40 min', sessions: 'Active recovery',
    highFives: 5, sport: 'Training', sportEmoji: '🧘',
    comments: [],
  },
  {
    id: 5, user: 'Tom S.', initials: 'TS', color: '#0284c7',
    timeAgo: 'Yesterday', workout: 'Bike Intervals', duration: '55 min', sessions: '24 km',
    highFives: 9, sport: 'Cycling', sportEmoji: '🚴',
    comments: [
      { user: 'Coach Jordi', initials: 'CJ', color: '#00c4b0', text: 'Great effort Tom, love the consistency' },
    ],
  },
]

function FeedCard({ post }: { post: FeedPost }) {
  const [highFived, setHighFived] = useState(false)
  const [count, setCount] = useState(post.highFives)
  const [showComment, setShowComment] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [extraComments, setExtraComments] = useState<typeof post.comments>([])

  const allComments = [...post.comments, ...extraComments]

  const handleHighFive = () => {
    setHighFived(h => !h)
    setCount(c => highFived ? c - 1 : c + 1)
  }

  const submitComment = () => {
    if (!commentText.trim()) return
    setExtraComments(prev => [...prev, { user: 'Sophia W.', initials: 'SW', color: '#818cf8', text: commentText.trim() }])
    setCommentText('')
    setShowComment(false)
  }

  return (
    <div style={{ backgroundColor: '#1c1e21', borderRadius: '14px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.04)', marginBottom: '12px' }}>
      {/* Post header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px 14px 10px' }}>
        <Avatar initials={post.initials} color={post.color} />
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: '14px', fontWeight: 700 }}>{post.user}</p>
          <p style={{ margin: '1px 0 0', fontSize: '12px', color: '#6b7280' }}>{post.timeAgo}</p>
        </div>
        <span style={{ fontSize: '20px' }}>{post.sportEmoji}</span>
      </div>

      {/* Workout summary */}
      <div style={{ margin: '0 14px 12px', backgroundColor: '#17191c', borderRadius: '10px', padding: '12px' }}>
        <p style={{ margin: '0 0 6px', fontSize: '14px', fontWeight: 700 }}>{post.workout}</p>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div>
            <p style={{ margin: 0, fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Duration</p>
            <p style={{ margin: '2px 0 0', fontSize: '14px', fontWeight: 600, color: '#00c4b0' }}>{post.duration}</p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Details</p>
            <p style={{ margin: '2px 0 0', fontSize: '14px', fontWeight: 600, color: '#d1d5db' }}>{post.sessions}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0', borderTop: '1px solid #1e2124' }}>
        <button onClick={handleHighFive} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px', background: 'none', border: 'none', cursor: 'pointer', borderRight: '1px solid #1e2124' }}>
          <HighFiveIcon filled={highFived} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: highFived ? '#f59e0b' : '#6b7280' }}>{count}</span>
        </button>
        <button onClick={() => setShowComment(s => !s)} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px', background: 'none', border: 'none', cursor: 'pointer' }}>
          <CommentIcon />
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#6b7280' }}>{allComments.length}</span>
        </button>
      </div>

      {/* Comments */}
      {allComments.length > 0 && (
        <div style={{ borderTop: '1px solid #1e2124', padding: '8px 14px' }}>
          {allComments.map((c, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', paddingBottom: i < allComments.length - 1 ? '8px' : '0' }}>
              <Avatar initials={c.initials} color={c.color} size={26} />
              <div style={{ backgroundColor: '#17191c', borderRadius: '8px', padding: '6px 10px', flex: 1 }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>{c.user} </span>
                <span style={{ fontSize: '12px', color: '#d1d5db' }}>{c.text}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comment input */}
      {showComment && (
        <div style={{ borderTop: '1px solid #1e2124', padding: '10px 14px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Avatar initials="SW" color="#818cf8" size={28} />
          <input
            autoFocus
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submitComment()}
            placeholder="Add a comment..."
            style={{ flex: 1, backgroundColor: '#17191c', border: '1px solid #2a2d31', borderRadius: '20px', padding: '7px 14px', fontSize: '13px', color: '#fff', outline: 'none', colorScheme: 'dark' }}
          />
          <button onClick={submitComment} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 700 }}>Post</button>
        </div>
      )}
    </div>
  )
}

// ─── Noticeboard ───────────────────────────────────────────────────────────

interface Notice { id: number; author: string; initials: string; role: string; title: string; body: string; date: string; pinned: boolean }

const notices: Notice[] = [
  {
    id: 1, author: 'Coach Jordi', initials: 'CJ', role: 'Head Coach', pinned: true,
    date: 'Today',
    title: '🏆 Week 31 check-in reminder',
    body: 'Hey team! Don\'t forget your wellbeing check-ins this week. They\'re critical for me to monitor your load. Takes 2 mins — do it before or after training.',
  },
  {
    id: 2, author: 'Atis Performance', initials: 'AP', role: 'Gym Admin', pinned: false,
    date: 'Yesterday',
    title: 'Gym closed Saturday 22 March',
    body: 'The facility will be closed for scheduled maintenance on Saturday 22 March. All sessions for that day have been rescheduled. Check your program for updated dates.',
  },
  {
    id: 3, author: 'Coach Jordi', initials: 'CJ', role: 'Head Coach', pinned: false,
    date: '10 Mar',
    title: 'New recovery protocols live',
    body: 'I\'ve updated the Recover Well programs with new mobility flows. If you\'re feeling beat up, jump into \'Head to Toe Stretch\' — it\'s now 30 mins and fully guided.',
  },
  {
    id: 4, author: 'Atis Performance', initials: 'AP', role: 'Gym Admin', pinned: false,
    date: '3 Mar',
    title: 'Welcome to Week 31 💪',
    body: 'You\'re in the final stretch of the program. Keep showing up — the last 5 weeks are where the real adaptation happens. Let\'s go!',
  },
]

function NoticeCard({ notice, unread, onRead }: { notice: Notice; unread?: boolean; onRead?: () => void }) {
  const [expanded, setExpanded] = useState(notice.pinned)

  const handleExpand = () => {
    setExpanded(e => !e)
    if (!expanded && unread) onRead?.()
  }

  return (
    <div style={{ backgroundColor: '#1c1e21', borderRadius: '14px', padding: '14px', border: unread ? '1px solid rgba(99,102,241,0.5)' : notice.pinned ? '1px solid rgba(245,158,11,0.25)' : '1px solid rgba(255,255,255,0.04)', marginBottom: '10px', position: 'relative' }}>
      {unread && (
        <div style={{ position: 'absolute', top: '14px', right: '14px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#6366f1' }} />
      )}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
        <Avatar initials={notice.initials} color={notice.initials === 'CJ' ? '#00c4b0' : '#6b7280'} size={36} />
        <div style={{ flex: 1, paddingRight: unread ? '16px' : '0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700 }}>{notice.author}</span>
            <span style={{ fontSize: '11px', color: '#6b7280' }}>· {notice.role}</span>
            {notice.pinned && (
              <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '3px' }}>
                <PinIcon />
                <span style={{ fontSize: '10px', color: '#f59e0b', fontWeight: 600 }}>Pinned</span>
              </span>
            )}
          </div>
          <p style={{ margin: '0 0 6px', fontSize: '12px', color: '#6b7280' }}>{notice.date}</p>
          <p style={{ margin: '0 0 6px', fontSize: '14px', fontWeight: unread ? 800 : 700, color: unread ? '#fff' : '#f3f4f6' }}>{notice.title}</p>
          {expanded
            ? <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#d1d5db', lineHeight: 1.5 }}>{notice.body}</p>
            : <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#6b7280', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{notice.body}</p>
          }
          <button onClick={handleExpand} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '12px', fontWeight: 600, padding: 0 }}>
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Messages ──────────────────────────────────────────────────────────────

interface Thread { id: number; user: string; initials: string; color: string; preview: string; time: string; unread: number }

const threads: Thread[] = [
  { id: 1, user: 'Coach Jordi', initials: 'CJ', color: '#00c4b0', preview: 'Great session today Sophia, your squat depth is really improving 💪', time: '11:42', unread: 1 },
  { id: 2, user: 'Marcus T.', initials: 'MT', color: '#7c3aed', preview: 'Are you going Saturday morning?', time: 'Yesterday', unread: 0 },
  { id: 3, user: 'Priya K.', initials: 'PK', color: '#db2777', preview: 'Same! See you there 🙌', time: 'Mon', unread: 0 },
  { id: 4, user: 'Atis Performance', initials: 'AP', color: '#6b7280', preview: 'Your invoice for March is now available', time: '9 Mar', unread: 0 },
]

function MessageThread({ thread, onOpen }: { thread: Thread; onOpen: () => void }) {
  return (
    <button onClick={onOpen} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', background: 'none', border: 'none', cursor: 'pointer', borderBottom: '1px solid #1e2124', textAlign: 'left' }}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <Avatar initials={thread.initials} color={thread.color} size={44} />
        {thread.unread > 0 && (
          <div style={{ position: 'absolute', top: 0, right: 0, width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#00c4b0', border: '2px solid #111214' }} />
        )}
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
          <span style={{ fontSize: '14px', fontWeight: thread.unread ? 700 : 500, color: '#fff' }}>{thread.user}</span>
          <span style={{ fontSize: '12px', color: '#6b7280' }}>{thread.time}</span>
        </div>
        <p style={{ margin: 0, fontSize: '13px', color: thread.unread ? '#d1d5db' : '#6b7280', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', maxWidth: '220px', fontWeight: thread.unread ? 500 : 400 }}>
          {thread.preview}
        </p>
      </div>
    </button>
  )
}

function MessagesView() {
  const [openThread, setOpenThread] = useState<Thread | null>(null)
  const [newMessage, setNewMessage] = useState('')

  if (openThread) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
        {/* Thread header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 0 10px', borderBottom: '1px solid #1e2124', flexShrink: 0 }}>
          <button onClick={() => setOpenThread(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00c4b0', fontSize: '13px', fontWeight: 600, padding: '0 4px 0 0' }}>← Back</button>
          <Avatar initials={openThread.initials} color={openThread.color} size={32} />
          <span style={{ fontSize: '15px', fontWeight: 700 }}>{openThread.user}</span>
        </div>
        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 0', display: 'flex', flexDirection: 'column', gap: '10px', scrollbarWidth: 'none' }}>
          <div style={{ alignSelf: 'flex-start', maxWidth: '75%', backgroundColor: '#1c1e21', borderRadius: '14px 14px 14px 4px', padding: '10px 14px' }}>
            <p style={{ margin: 0, fontSize: '13px', color: '#d1d5db', lineHeight: 1.5 }}>{openThread.preview}</p>
          </div>
          <div style={{ alignSelf: 'flex-end', maxWidth: '75%', backgroundColor: '#00c4b0', borderRadius: '14px 14px 4px 14px', padding: '10px 14px' }}>
            <p style={{ margin: 0, fontSize: '13px', color: '#111214', lineHeight: 1.5 }}>Thanks! Really felt it today 😅</p>
          </div>
        </div>
        {/* Input */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '10px 0 4px', borderTop: '1px solid #1e2124', flexShrink: 0 }}>
          <input
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder="Message..."
            style={{ flex: 1, backgroundColor: '#1c1e21', border: '1px solid #2a2d31', borderRadius: '20px', padding: '9px 16px', fontSize: '14px', color: '#fff', outline: 'none', colorScheme: 'dark' }}
          />
          <button style={{ backgroundColor: '#00c4b0', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="#111214" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      {/* Write new */}
      <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', backgroundColor: '#00c4b0', border: 'none', borderRadius: '10px', padding: '12px', cursor: 'pointer', fontWeight: 700, fontSize: '14px', color: '#111214', marginBottom: '16px', flexShrink: 0 }}>
        <PencilIcon />
        Write New Message
      </button>
      {/* Thread list */}
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none' }}>
        {threads.map(t => <MessageThread key={t.id} thread={t} onOpen={() => setOpenThread(t)} />)}
      </div>
    </div>
  )
}

// ─── Main ──────────────────────────────────────────────────────────────────

type Tab = 'feed' | 'noticeboard' | 'messages'

interface CommunityScreenProps {
  initialTab?: Tab
  onTabChange?: (tab: Tab) => void
  hasUnreadNotice?: boolean
  onNoticeRead?: () => void
}

export default function CommunityScreen({ initialTab = 'feed', onTabChange, hasUnreadNotice = false, onNoticeRead }: CommunityScreenProps) {
  const [tab, setTab] = useState<Tab>(initialTab)

  // Sync when parent forces a different tab (e.g. from bell tap)
  useEffect(() => { setTab(initialTab) }, [initialTab])

  const switchTab = (t: Tab) => { setTab(t); onTabChange?.(t) }

  const tabs: { id: Tab; label: string; badge?: number }[] = [
    { id: 'feed', label: 'Feed' },
    { id: 'noticeboard', label: 'Noticeboard', badge: hasUnreadNotice ? 1 : undefined },
    { id: 'messages', label: 'Messages', badge: 1 },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', backgroundColor: '#111214', color: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px 0', flexShrink: 0 }}>
        <h1 style={{ margin: '0 0 14px', fontSize: '22px', fontWeight: 700 }}>Community</h1>

        {/* Tab bar */}
        <div style={{ display: 'flex', borderBottom: '1px solid #1e2124' }}>
          {tabs.map(t => {
            const isActive = tab === t.id
            return (
              <button
                key={t.id}
                onClick={() => switchTab(t.id)}
                style={{
                  flex: 1, background: 'none', border: 'none', cursor: 'pointer',
                  padding: '9px 0 12px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: '5px',
                  borderBottom: isActive ? '2px solid #00c4b0' : '2px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                <span style={{ fontSize: '13px', fontWeight: isActive ? 600 : 400, color: isActive ? '#fff' : '#6b7280' }}>{t.label}</span>
                {t.badge && (
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: '#fff' }}>{t.badge}</span>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '14px 20px 0' }}>

        {/* Feed */}
        {tab === 'feed' && (
          <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', paddingBottom: '16px' }}>
            {feedPosts.map(post => <FeedCard key={post.id} post={post} />)}
          </div>
        )}

        {/* Noticeboard */}
        {tab === 'noticeboard' && (
          <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', paddingBottom: '16px' }}>
            {notices.map((n, i) => (
              <NoticeCard
                key={n.id}
                notice={n}
                unread={i === 0 && hasUnreadNotice}
                onRead={onNoticeRead}
              />
            ))}
          </div>
        )}

        {/* Messages */}
        {tab === 'messages' && <MessagesView />}
      </div>
    </div>
  )
}
