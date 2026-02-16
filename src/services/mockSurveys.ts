import { SurveyListItem } from '@/types/survey'

export const mockSurveys: SurveyListItem[] = [
  {
    id: '1',
    name: 'Evaluación Power BI — Feb 2026',
    type: 'PRE_POST',
    status: 'completed',
    createdAt: '2026-01-15',
    participantsTotal: 24,
    participantsCompleted: 22,
    coursesCount: 2,
  },
  {
    id: '2',
    name: 'Liderazgo Transformacional Q1',
    type: 'PRE_POST',
    status: 'active_post',
    createdAt: '2026-01-28',
    participantsTotal: 18,
    participantsCompleted: 12,
    coursesCount: 3,
  },
  {
    id: '3',
    name: 'Excel Avanzado — Análisis Datos',
    type: 'PRE',
    status: 'active_pre',
    createdAt: '2026-02-05',
    participantsTotal: 30,
    participantsCompleted: 8,
    coursesCount: 1,
  },
  {
    id: '4',
    name: 'Seguridad Industrial — Nivel 2',
    type: 'PRE_POST',
    status: 'draft',
    createdAt: '2026-02-12',
    participantsTotal: 45,
    participantsCompleted: 0,
    coursesCount: 4,
  },
]

export const mockDashboardStats = {
  activeSurveys: 3,
  totalParticipants: 117,
  completionRate: 72,
  pendingUsers: 30,
  preAverageSelf: 42,
  postAverageSelf: 78,
  preAverageBoss: 38,
  postAverageBoss: 71,
  satisfactionAvg: 85,
}
