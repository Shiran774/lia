import type { AgeGroup, TaskCategory } from '../types'

export interface TaskTemplate {
  title: string
  emoji: string
  category: TaskCategory
  stars: number
}

// כל קבוצת גיל מסתכמת בלמעלה מ-10 כוכבים ביום מלא אחד, כך שהשלמת
// כל המשימות פעם אחת כבר פותחת דמות ראשונה ומשאירה מרווח קטן.

const DAILY_YOUNG: TaskTemplate[] = [
  { title: 'לצחצח שיניים', emoji: '🦷', category: 'daily', stars: 1 },
  { title: 'להתלבש לבד', emoji: '👕', category: 'daily', stars: 1 },
  { title: 'לסדר את המיטה', emoji: '🛏️', category: 'daily', stars: 2 },
  { title: 'לאסוף את הצעצועים', emoji: '🧸', category: 'daily', stars: 2 },
  { title: 'לשתות הרבה מים', emoji: '💧', category: 'daily', stars: 1 },
]

const CHORE_YOUNG: TaskTemplate[] = [
  { title: 'לעזור לסדר את השולחן', emoji: '🍽️', category: 'chore', stars: 2 },
  { title: 'להאכיל את חיית המחמד', emoji: '🐾', category: 'chore', stars: 2 },
  { title: 'להשקות צמח', emoji: '🌱', category: 'chore', stars: 1 },
]

const DAILY_MID: TaskTemplate[] = [
  { title: 'לצחצח שיניים', emoji: '🦷', category: 'daily', stars: 1 },
  { title: 'לסדר את המיטה', emoji: '🛏️', category: 'daily', stars: 1 },
  { title: 'להכין תיק לבית ספר', emoji: '🎒', category: 'daily', stars: 1 },
  { title: 'לעשות שיעורי בית', emoji: '📚', category: 'daily', stars: 2 },
  { title: 'לקרוא 10 דקות', emoji: '📖', category: 'daily', stars: 1 },
]

const CHORE_MID: TaskTemplate[] = [
  { title: 'לפנות את הכלים מהשולחן', emoji: '🍽️', category: 'chore', stars: 1 },
  { title: 'לקפל כביסה', emoji: '🧺', category: 'chore', stars: 2 },
  { title: 'להוציא זבל', emoji: '🗑️', category: 'chore', stars: 1 },
  { title: 'לסדר את החדר', emoji: '🧹', category: 'chore', stars: 2 },
]

const DAILY_OLD: TaskTemplate[] = [
  { title: 'לסדר את החדר', emoji: '🧹', category: 'daily', stars: 1 },
  { title: 'לעשות שיעורי בית', emoji: '📚', category: 'daily', stars: 2 },
  { title: 'לקרוא ספר 20 דקות', emoji: '📖', category: 'daily', stars: 1 },
  { title: 'להכין תיק לבית ספר', emoji: '🎒', category: 'daily', stars: 1 },
]

const CHORE_OLD: TaskTemplate[] = [
  { title: 'לשטוף כלים', emoji: '🍽️', category: 'chore', stars: 2 },
  { title: 'לקפל ולסדר כביסה', emoji: '🧺', category: 'chore', stars: 1 },
  { title: 'להוציא זבל', emoji: '🗑️', category: 'chore', stars: 1 },
  { title: 'לטאטא את החדר', emoji: '🧹', category: 'chore', stars: 1 },
  { title: 'לעזור בהכנת ארוחה', emoji: '🍳', category: 'chore', stars: 1 },
]

export const DEFAULT_TASKS_BY_AGE: Record<AgeGroup, TaskTemplate[]> = {
  young: [...DAILY_YOUNG, ...CHORE_YOUNG],
  mid: [...DAILY_MID, ...CHORE_MID],
  old: [...DAILY_OLD, ...CHORE_OLD],
}

export const EMOJI_CHOICES = [
  '🦷', '👕', '🛏️', '🧸', '🍽️', '🐾', '🎒', '📚', '🧺', '🗑️',
  '🧹', '📖', '🎨', '🚿', '🧦', '🪥', '💧', '👖', '🐶', '🌱',
  '🚲', '⚽', '🎻', '🧣', '🛁', '🧴', '🪑', '📦', '🧃', '🥗',
]
