import { User, Area, Role } from '@/types/organization'

export const mockUsers: User[] = [
  { id: '1', name: 'María González', email: 'maria.gonzalez@empresa.cl', area: 'Comercial', areaId: 'a1', role: 'Analista', roleId: 'r1', bossId: '5', bossName: 'Patricia Muñoz', isActive: true, joinDate: '2024-03-15' },
  { id: '2', name: 'Carlos Díaz', email: 'carlos.diaz@empresa.cl', area: 'Tecnología', areaId: 'a2', role: 'Desarrollador', roleId: 'r2', bossId: '6', bossName: 'Roberto Sánchez', isActive: true, joinDate: '2024-06-01' },
  { id: '3', name: 'Ana Rojas', email: 'ana.rojas@empresa.cl', area: 'RRHH', areaId: 'a3', role: 'Coordinadora', roleId: 'r3', isActive: true, joinDate: '2023-11-20' },
  { id: '4', name: 'Luis Torres', email: 'luis.torres@empresa.cl', area: 'Comercial', areaId: 'a1', role: 'Ejecutivo', roleId: 'r4', bossId: '5', bossName: 'Patricia Muñoz', isActive: true, joinDate: '2025-01-10' },
  { id: '5', name: 'Patricia Muñoz', email: 'patricia.munoz@empresa.cl', area: 'Comercial', areaId: 'a1', role: 'Gerente', roleId: 'r5', isActive: true, joinDate: '2022-05-01' },
  { id: '6', name: 'Roberto Sánchez', email: 'roberto.sanchez@empresa.cl', area: 'Tecnología', areaId: 'a2', role: 'Jefe TI', roleId: 'r6', isActive: true, joinDate: '2023-02-15' },
  { id: '7', name: 'Valentina Silva', email: 'valentina.silva@empresa.cl', area: 'Operaciones', areaId: 'a4', role: 'Analista', roleId: 'r1', bossId: '9', bossName: 'Jorge Pérez', isActive: false, joinDate: '2024-08-01' },
  { id: '8', name: 'Diego Fernández', email: 'diego.fernandez@empresa.cl', area: 'Tecnología', areaId: 'a2', role: 'Desarrollador', roleId: 'r2', bossId: '6', bossName: 'Roberto Sánchez', isActive: true, joinDate: '2025-03-01' },
  { id: '9', name: 'Jorge Pérez', email: 'jorge.perez@empresa.cl', area: 'Operaciones', areaId: 'a4', role: 'Gerente Ops', roleId: 'r7', isActive: true, joinDate: '2021-09-15' },
  { id: '10', name: 'Camila Herrera', email: 'camila.herrera@empresa.cl', area: 'RRHH', areaId: 'a3', role: 'Analista', roleId: 'r1', bossId: '3', bossName: 'Ana Rojas', isActive: true, joinDate: '2025-06-01' },
]

export const mockAreas: Area[] = [
  { id: 'a1', name: 'Comercial', usersCount: 3 },
  { id: 'a2', name: 'Tecnología', usersCount: 3 },
  { id: 'a3', name: 'RRHH', usersCount: 2 },
  { id: 'a4', name: 'Operaciones', usersCount: 2 },
]

export const mockRoles: Role[] = [
  { id: 'r1', name: 'Analista', usersCount: 3 },
  { id: 'r2', name: 'Desarrollador', usersCount: 2 },
  { id: 'r3', name: 'Coordinadora', usersCount: 1 },
  { id: 'r4', name: 'Ejecutivo', usersCount: 1 },
  { id: 'r5', name: 'Gerente', usersCount: 1 },
  { id: 'r6', name: 'Jefe TI', usersCount: 1 },
  { id: 'r7', name: 'Gerente Ops', usersCount: 1 },
]
