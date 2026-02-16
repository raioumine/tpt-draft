export interface User {
  id: string
  name: string
  email: string
  area: string
  areaId: string
  role: string
  roleId: string
  bossId?: string
  bossName?: string
  isActive: boolean
  joinDate: string
}

export interface Area {
  id: string
  name: string
  usersCount: number
}

export interface Role {
  id: string
  name: string
  usersCount: number
}
