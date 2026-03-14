export type StepType = 'prep' | 'exercise' | 'complete'

export interface PrepStep {
  type: 'prep'
  groupNum: number
  totalGroups: number
  groupLabel: string
  groupColor: string
  exerciseName: string
  notes: { section: string; items: string[] }[]
}

export interface ExerciseStep {
  type: 'exercise'
  groupNum: number
  totalGroups: number
  groupLabel: string
  groupColor: string
  exerciseName: string
  icon: 'lightning' | 'dumbbell'
  setNum: number
  totalSets: number
  targetReps: string
  targetWeight: string
}

export interface CompleteStep {
  type: 'complete'
}

export type WorkoutStep = PrepStep | ExerciseStep | CompleteStep

export const workoutSteps: WorkoutStep[] = [
  // ── Group 1: Prep ──────────────────────────────────────────
  {
    type: 'prep',
    groupNum: 1, totalGroups: 4,
    groupLabel: 'PREP: CHECK IN & CORRECTIVES – WARMUP',
    groupColor: '#f97316',
    exerciseName: 'Prep: Check In & Correctives',
    notes: [
      {
        section: 'Targeted',
        items: [
          'Foam Roll as needed',
          'Sciatic Nerve Floss ×10',
          'Active Straight Leg Raise ×10',
          'Bent Knee Iron Cross ×5 e/s',
          'Single Leg Glute Bridge ×10 + 10s hold at end of last rep',
          'Foam Roll Quadruped Thread the Needle ×5 each side',
          'Banded OH Squat – ROM as per comfort ×10 ×2 rounds',
        ],
      },
      {
        section: 'Technical',
        items: [
          'Walking A-March w/ Dowel 2×10m',
          'Wall Load + Lift [Slow] 2×6 e/s',
        ],
      },
    ],
  },

  // ── Group 2: Transfer ──────────────────────────────────────
  ...([1, 2, 3] as const).map((s) => ({
    type: 'exercise' as const,
    groupNum: 2, totalGroups: 4,
    groupLabel: 'TRANSFER',
    groupColor: '#ef4444',
    exerciseName: 'Banded - Pogo',
    icon: 'lightning' as const,
    setNum: s, totalSets: 3,
    targetReps: '10', targetWeight: '100% 1RM',
  })),

  // ── Group 3: Primary Strength ──────────────────────────────
  ...([1, 2, 3, 4] as const).map((s) => ({
    type: 'exercise' as const,
    groupNum: 3, totalGroups: 4,
    groupLabel: 'PRIMARY STRENGTH',
    groupColor: '#00c4b0',
    exerciseName: 'Back Squat',
    icon: 'dumbbell' as const,
    setNum: s, totalSets: 4,
    targetReps: '6', targetWeight: '80 kg',
  })),
  ...([1, 2, 3] as const).map((s) => ({
    type: 'exercise' as const,
    groupNum: 3, totalGroups: 4,
    groupLabel: 'PRIMARY STRENGTH',
    groupColor: '#00c4b0',
    exerciseName: 'Romanian Deadlift',
    icon: 'dumbbell' as const,
    setNum: s, totalSets: 3,
    targetReps: '8', targetWeight: '60 kg',
  })),

  // ── Group 4: Secondary Strength ────────────────────────────
  ...([1, 2, 3] as const).map((s) => ({
    type: 'exercise' as const,
    groupNum: 4, totalGroups: 4,
    groupLabel: 'SECONDARY STRENGTH',
    groupColor: '#818cf8',
    exerciseName: 'Bulgarian Split Squat',
    icon: 'dumbbell' as const,
    setNum: s, totalSets: 3,
    targetReps: '10 ea.', targetWeight: 'BW',
  })),
  ...([1, 2, 3] as const).map((s) => ({
    type: 'exercise' as const,
    groupNum: 4, totalGroups: 4,
    groupLabel: 'SECONDARY STRENGTH',
    groupColor: '#818cf8',
    exerciseName: 'Leg Press',
    icon: 'dumbbell' as const,
    setNum: s, totalSets: 3,
    targetReps: '12', targetWeight: '120 kg',
  })),
  ...([1, 2, 3, 4] as const).map((s) => ({
    type: 'exercise' as const,
    groupNum: 4, totalGroups: 4,
    groupLabel: 'SECONDARY STRENGTH',
    groupColor: '#818cf8',
    exerciseName: 'Calf Raise',
    icon: 'dumbbell' as const,
    setNum: s, totalSets: 4,
    targetReps: '15', targetWeight: '50 kg',
  })),

  // ── Complete ───────────────────────────────────────────────
  { type: 'complete' },
]

export function getNextUp(idx: number): { label: string; detail: string; reps?: string } | null {
  const next = workoutSteps[idx + 1]
  if (!next) return null
  if (next.type === 'complete') return { label: 'NEXT UP', detail: 'End of Session' }
  if (next.type === 'prep') return { label: 'NEXT UP', detail: next.exerciseName }
  const cur = workoutSteps[idx]
  function groupOf(s: WorkoutStep): number {
    if (s.type === 'complete') return -1
    return s.groupNum
  }
  const sameGroup = groupOf(cur) !== -1 && groupOf(next) !== -1 && groupOf(cur) === groupOf(next)
  return {
    label: sameGroup ? `NEXT UP – Continue ${next.groupLabel}` : `NEXT UP – ${next.groupLabel}`,
    detail: next.exerciseName,
    reps: `${next.targetReps} Reps`,
  }
}
