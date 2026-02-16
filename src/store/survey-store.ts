import { create } from 'zustand'
import { BasicInfo, Question, TransferQuestion, VisibilityConfig, ScheduleConfig } from '@/types/survey'

interface SurveyState {
  step: number
  basicInfo: Partial<BasicInfo>

  poolQuestions: Question[]
  finalQuestions: Question[]
  isGenerating: boolean

  transferSelfQuestions: TransferQuestion[]
  transferBossQuestions: TransferQuestion[]
  transferLinkingMode: 'auto' | 'manual'
  bossVisibility: 'full' | 'average_only' | 'none'

  schedule: Partial<ScheduleConfig>
  visibility: VisibilityConfig

  setStep: (step: number) => void
  updateBasicInfo: (info: Partial<BasicInfo>) => void

  setPoolQuestions: (questions: Question[]) => void
  setFinalQuestions: (questions: Question[]) => void
  moveToFinal: (id: string) => void
  moveToPool: (id: string) => void
  addQuestion: (question: Question) => void
  updateQuestion: (id: string, updates: Partial<Question>) => void
  removeQuestion: (id: string) => void
  setGenerating: (isGenerating: boolean) => void

  setTransferSelfQuestions: (q: TransferQuestion[]) => void
  setTransferBossQuestions: (q: TransferQuestion[]) => void
  setTransferLinkingMode: (mode: 'auto' | 'manual') => void
  setBossVisibility: (v: 'full' | 'average_only' | 'none') => void

  updateSchedule: (s: Partial<ScheduleConfig>) => void
  updateVisibility: (v: Partial<VisibilityConfig>) => void
}

export const useSurveyStore = create<SurveyState>((set) => ({
  step: 1,
  basicInfo: {
    type: 'PRE_POST',
    evaluators: ['COLLABORATORS', 'MANAGERS'],
    components: ['CONTENTS', 'TRANSFER'],
    courseMethod: 'UPLOAD',
    evaluationLevel: 'course',
    selectedCourses: [],
  },

  poolQuestions: [],
  finalQuestions: [],
  isGenerating: false,

  transferSelfQuestions: [],
  transferBossQuestions: [],
  transferLinkingMode: 'auto',
  bossVisibility: 'full',

  schedule: { transferDelayWeeks: 12 },
  visibility: {
    admin: 'full',
    reports: 'averages_only',
    boss: 'direct_reports',
    participant: 'own_results',
  },

  setStep: (step) => set({ step }),
  updateBasicInfo: (info) => set((s) => ({ basicInfo: { ...s.basicInfo, ...info } })),

  setPoolQuestions: (poolQuestions) => set({ poolQuestions }),
  setFinalQuestions: (finalQuestions) => set({ finalQuestions }),
  moveToFinal: (id) => set((s) => {
    const q = s.poolQuestions.find((q) => q.id === id)
    if (!q) return s
    return {
      poolQuestions: s.poolQuestions.filter((q) => q.id !== id),
      finalQuestions: [...s.finalQuestions, q],
    }
  }),
  moveToPool: (id) => set((s) => {
    const q = s.finalQuestions.find((q) => q.id === id)
    if (!q) return s
    return {
      finalQuestions: s.finalQuestions.filter((q) => q.id !== id),
      poolQuestions: [...s.poolQuestions, q],
    }
  }),
  addQuestion: (question) => set((s) => ({ finalQuestions: [...s.finalQuestions, question] })),
  updateQuestion: (id, updates) => set((s) => ({
    finalQuestions: s.finalQuestions.map((q) => (q.id === id ? { ...q, ...updates } : q)),
    poolQuestions: s.poolQuestions.map((q) => (q.id === id ? { ...q, ...updates } : q)),
  })),
  removeQuestion: (id) => set((s) => ({
    finalQuestions: s.finalQuestions.filter((q) => q.id !== id),
    poolQuestions: s.poolQuestions.filter((q) => q.id !== id),
  })),
  setGenerating: (isGenerating) => set({ isGenerating }),

  setTransferSelfQuestions: (transferSelfQuestions) => set({ transferSelfQuestions }),
  setTransferBossQuestions: (transferBossQuestions) => set({ transferBossQuestions }),
  setTransferLinkingMode: (transferLinkingMode) => set({ transferLinkingMode }),
  setBossVisibility: (bossVisibility) => set({ bossVisibility }),

  updateSchedule: (s) => set((state) => ({ schedule: { ...state.schedule, ...s } })),
  updateVisibility: (v) => set((state) => ({ visibility: { ...state.visibility, ...v } })),
}))
