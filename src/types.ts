export type AgeGroup = 'young' | 'mid' | 'old'

export type CharacterSet = 'boys' | 'girls' | 'mixed'

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'

export type TaskCategory = 'daily' | 'chore'

export type OutfitPosition = 'head' | 'back' | 'body'

export interface Outfit {
  id: string
  name: string
  icon: string
  position: OutfitPosition
}

export interface Kid {
  id: string
  name: string
  avatarEmoji: string
  ageGroup: AgeGroup
  characterSet: CharacterSet
  totalStars: number
  celebratedUpTo: number
  outfitCelebratedUpTo: number
  equippedOutfits: Record<string, string>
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
  imageUrl?: string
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
