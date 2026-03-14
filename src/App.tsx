import { useState } from 'react'
import HomeScreen from './screens/HomeScreen'
import WorkoutScreen from './screens/WorkoutScreen'

function App() {
  const [screen, setScreen] = useState<'home' | 'workout'>('home')
  const [workoutState, setWorkoutState] = useState<'idle' | 'in_progress' | 'completed'>('idle')
  const [savedStepIdx, setSavedStepIdx] = useState(0)

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#0a0b0c',
      }}
    >
      <div
        style={{
          width: '390px',
          height: '844px',
          backgroundColor: 'var(--bg-primary)',
          borderRadius: '40px',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {screen === 'home'
          ? (
            <HomeScreen
              onStartWorkout={() => setScreen('workout')}
              workoutState={workoutState}
              weekSessionsDone={workoutState === 'completed' ? 4 : 3}
            />
          ) : (
            <WorkoutScreen
              initialStepIdx={savedStepIdx}
              onSaveAndExit={(idx) => { setSavedStepIdx(idx); setWorkoutState('in_progress'); setScreen('home') }}
              onComplete={() => { setSavedStepIdx(0); setWorkoutState('completed'); setScreen('home') }}
            />
          )
        }
      </div>
    </div>
  )
}

export default App
