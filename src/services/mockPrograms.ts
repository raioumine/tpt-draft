import { Program, Course } from '@/types/survey'

export const mockCourses: Course[] = [
  { id: 'c1', name: 'Power BI Avanzado', duration: '24hrs', instructor: 'Prof. Martínez', date: '2026-02-01', description: 'Análisis de datos avanzado con Power BI' },
  { id: 'c2', name: 'Excel Avanzado', duration: '16hrs', instructor: 'Prof. López', date: '2026-01-15', description: 'BuscarV, tablas dinámicas, macros' },
  { id: 'c3', name: 'Liderazgo Transformacional', duration: '20hrs', instructor: 'Dra. Rojas', date: '2026-02-10', description: 'Liderazgo situacional y coaching' },
  { id: 'c4', name: 'Gestión de Proyectos', duration: '32hrs', instructor: 'Prof. Sánchez', date: '2026-03-01', description: 'PMI, Scrum, metodologías ágiles' },
  { id: 'c5', name: 'Seguridad Industrial', duration: '12hrs', instructor: 'Ing. Torres', date: '2026-01-20', description: 'Protocolos de seguridad nivel 2' },
  { id: 'c6', name: 'SQL y Bases de Datos', duration: '18hrs', instructor: 'Prof. Díaz', date: '2026-03-10', description: 'Consultas SQL, joins, optimización' },
  { id: 'c7', name: 'Comunicación Efectiva', duration: '10hrs', instructor: 'Dra. Fernández', date: '2026-02-20', description: 'Presentaciones, negociación, feedback' },
  { id: 'c8', name: 'Python para Análisis', duration: '28hrs', instructor: 'Prof. Martínez', date: '2026-04-01', description: 'Pandas, NumPy, visualización de datos' },
]

export const mockPrograms: Program[] = [
  {
    id: 'p1',
    name: 'Programa de Analítica de Datos',
    description: 'Formación integral en herramientas de análisis y visualización de datos para el área comercial y tecnología.',
    courses: [
      mockCourses[0], // Power BI
      mockCourses[1], // Excel Avanzado
      mockCourses[5], // SQL
      mockCourses[7], // Python
    ],
  },
  {
    id: 'p2',
    name: 'Programa de Liderazgo y Gestión',
    description: 'Desarrollo de habilidades blandas y gestión de proyectos para jefaturas y coordinadores.',
    courses: [
      mockCourses[2], // Liderazgo
      mockCourses[3], // Gestión Proyectos
      mockCourses[6], // Comunicación
    ],
  },
  {
    id: 'p3',
    name: 'Programa de Seguridad Operacional',
    description: 'Capacitación en protocolos de seguridad industrial y operacional obligatoria.',
    courses: [
      mockCourses[4], // Seguridad Industrial
    ],
  },
]
