// ─── Evaluation Level ───
export type EvaluationLevel = 'program' | 'course'

// ─── Survey Config ───
export type SurveyType = 'PRE' | 'POST' | 'PRE_POST'
export type AudienceType = 'COLLABORATORS' | 'MANAGERS' | 'PEERS' | 'ALL'
export type EvaluatorType = 'COLLABORATORS' | 'MANAGERS'
export type ComponentType = 'CONTENTS' | 'TRANSFER'
export type CourseMethod = 'UPLOAD' | 'SELECT' | 'CREATE'

// ─── Program & Course ───
export interface Course {
  id: string
  name: string
  duration: string
  instructor: string
  date: string
  description: string
}

export interface Program {
  id: string
  name: string
  description: string
  courses: Course[]
}

// ─── Basic Info ───
export interface BasicInfo {
  name: string
  program: string
  audience: AudienceType
  type: SurveyType
  evaluators: EvaluatorType[]
  components: ComponentType[]
  courseMethod?: CourseMethod
  selectedCourse?: string
  evaluationLevel: EvaluationLevel
  selectedProgram?: string
  selectedCourses: string[]
}

// ─── Questions ───
export type QuestionType = 'multiple_choice' | 'scale_5' | 'scale_10' | 'open'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Question {
  id: string
  text: string
  type: QuestionType
  difficulty: Difficulty
  options?: { id: string; text: string; isCorrect?: boolean }[]
  isSelected: boolean
  generatedBy: 'ai' | 'user'
}

// ─── Transfer Survey ───
export interface TransferQuestion {
  id: string
  text: string
  scale: 5 | 10
  actor: 'self' | 'boss'
  generatedBy: 'ai' | 'user'
}

export interface TransferConfig {
  selfQuestions: TransferQuestion[]
  bossQuestions: TransferQuestion[]
  linkingMode: 'auto' | 'manual'
  bossVisibility: 'full' | 'average_only' | 'none'
}

// ─── Visibility Model ───
export type VisibilityLayer = 'admin' | 'reports' | 'boss' | 'participant'

export interface VisibilityConfig {
  admin: 'full'
  reports: 'averages_only'
  boss: 'direct_reports' | 'averages_only' | 'none'
  participant: 'own_results'
}

// ─── Scheduling ───
export interface ScheduleConfig {
  preStart: string
  preEnd: string
  postStart: string
  postEnd: string
  transferDelayWeeks: number
}

// ─── Survey List & Detail ───
export type SurveyStatus = 'draft' | 'active_pre' | 'waiting' | 'active_post' | 'completed'

export interface SurveyListItem {
  id: string
  name: string
  type: SurveyType
  status: SurveyStatus
  createdAt: string
  participantsTotal: number
  participantsCompleted: number
  coursesCount: number
}

export interface Participant {
  id: string
  name: string
  email: string
  area: string
  preCompleted: boolean
  postCompleted: boolean
  preDate?: string
  postDate?: string
}

export interface SurveyDetail extends SurveyListItem {
  components: ComponentType[]
  evaluators: EvaluatorType[]
  schedule: ScheduleConfig
  visibility: VisibilityConfig
  participants: Participant[]
  courses: Course[]
  preAverage?: number
  postAverage?: number
  transferDelta?: number
}
