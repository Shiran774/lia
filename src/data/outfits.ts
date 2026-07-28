import type { Outfit } from '../types'

// תלבושות גנריות שאפשר להלביש על כל דמות שנפתחה. נפתחות עם כוכבים,
// לסירוגין עם פתיחת הדמויות: דמות נפתחת כל 10 כוכבים, תלבושת נפתחת
// באמצע כל עשירייה (5, 15, 25...).
export const OUTFITS: Outfit[] = [
  { id: 'outfit-party-hat', name: 'כובע מסיבה', icon: '🎉', position: 'head' },
  { id: 'outfit-cape', name: 'גלימת גיבור', icon: '🦸', position: 'back' },
  { id: 'outfit-sunglasses', name: 'משקפי שמש', icon: '😎', position: 'head' },
  { id: 'outfit-crown', name: 'כתר זהב', icon: '👑', position: 'head' },
  { id: 'outfit-wings', name: 'כנפי פיה', icon: '🧚', position: 'back' },
  { id: 'outfit-medal', name: 'מדליית ניצחון', icon: '🏅', position: 'body' },
  { id: 'outfit-bowtie', name: 'עניבת פרפר', icon: '🎀', position: 'body' },
  { id: 'outfit-wizard-hat', name: 'כובע קוסם', icon: '🪄', position: 'head' },
]

const FIRST_OUTFIT_STARS = 5
const OUTFIT_INTERVAL = 10

export function unlockedOutfitCount(totalStars: number): number {
  if (totalStars < FIRST_OUTFIT_STARS) return 0
  return Math.floor((totalStars - FIRST_OUTFIT_STARS) / OUTFIT_INTERVAL) + 1
}

export function starsForNextOutfit(totalStars: number): number {
  const count = unlockedOutfitCount(totalStars)
  const nextIndex = Math.min(count, OUTFITS.length - 1)
  return FIRST_OUTFIT_STARS + nextIndex * OUTFIT_INTERVAL
}
