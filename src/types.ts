export type AgeGroup = 'young' | 'mid' | 'old'

export type CharacterSet = 'boys' | 'girls' | 'mixed'

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'

export type TaskCategory = 'daily' | 'chore'

export interface Kid {
  id: string
  name: string
  avatarEmoji: string
  ageGroup: AgeGroup
  characterSet: CharacterSet
  totalStars: number
  celebratedUpTo: number
  createdAt: string
}

export interface TaskDef {
  id: string
  kidId: string
  title: string
  emoji: string
  category: TaskCategory
  stars: number
  createdAt: string
}

export interface Completion {
  taskId: string
  kidId: string
  date: string
}

export interface Character {
  id: string
  name: string
  title: string
  emoji: string
  gradient: string
  rarity: Rarity
  sets: CharacterSet[]
  ageGroups: AgeGroup[]
}

export interface AppState {
  kids: Kid[]
  tasks: TaskDef[]
  completions: Completion[]
  activeKidId: string | null
}
