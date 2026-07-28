import type { Character } from '../types'

// כל דמות שייכת לקבוצת גיל אחת ולקבוצת "מגדר" אחת (בנים / בנות / משותף).
// דמויות "משותף" מופיעות אצל כולם. סדר המערך בכל שילוב קובע את סדר הפתיחה.

export const CHARACTERS: Character[] = [
  // ===== בנים - גיל צעיר (4-6) =====
  { id: 'b-y-1', name: 'קפטן כוכב', title: 'הגיבור הקטן מהחלל', emoji: '🚀', gradient: 'from-sky-400 to-indigo-500', rarity: 'common', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-2', name: 'דינו-רץ', title: 'חבר הדינוזאורים המהיר', emoji: '🦖', gradient: 'from-emerald-400 to-green-600', rarity: 'common', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-3', name: 'רובי הרובוט', title: 'החבר הרובוטי המצחיק', emoji: '🤖', gradient: 'from-slate-400 to-slate-600', rarity: 'common', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-4', name: 'קפטן ים', title: 'הקברניט האמיץ', emoji: '⚓', gradient: 'from-cyan-400 to-blue-600', rarity: 'rare', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-5', name: 'גיבור הכבאים', title: 'מציל הבזק של העיר', emoji: '🚒', gradient: 'from-red-400 to-orange-600', rarity: 'rare', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-6', name: 'אבירון', title: 'האביר הקטן והאמיץ', emoji: '🛡️', gradient: 'from-zinc-400 to-zinc-600', rarity: 'rare', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-7', name: 'פרוותי הג׳ונגל', title: 'חבר החיות של היער', emoji: '🐯', gradient: 'from-amber-400 to-orange-600', rarity: 'epic', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-8', name: 'קוסם הצבעים', title: 'הקוסם הכי שמח בעולם', emoji: '🎨', gradient: 'from-fuchsia-400 via-yellow-400 to-cyan-400', rarity: 'legendary', sets: ['boys'], ageGroups: ['young'] },

  // ===== בנים - גיל בינוני (7-9) =====
  { id: 'b-m-1', name: 'נינג׳ה הצל', title: 'לוחם צללים זריז', emoji: '🥷', gradient: 'from-slate-500 to-gray-800', rarity: 'common', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-2', name: 'קפטן ברק', title: 'גיבור-על חשמלי', emoji: '⚡', gradient: 'from-yellow-400 to-amber-600', rarity: 'common', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-3', name: 'אביר הדרקון', title: 'רוכב הדרקונים האגדי', emoji: '🐉', gradient: 'from-green-400 to-emerald-700', rarity: 'rare', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-4', name: 'טייס-על', title: 'טס מהר יותר מהקול', emoji: '✈️', gradient: 'from-blue-400 to-sky-700', rarity: 'rare', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-5', name: 'שומר הקרח', title: 'שולט בכוחות הקור', emoji: '❄️', gradient: 'from-cyan-300 to-blue-600', rarity: 'epic', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-6', name: 'פיראט הזהב', title: 'מחפש האוצרות הנועז', emoji: '🏴‍☠️', gradient: 'from-yellow-500 to-stone-700', rarity: 'epic', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-7', name: 'אלוף המסלול', title: 'נהג המירוצים הכי מהיר', emoji: '🏎️', gradient: 'from-red-500 to-rose-700', rarity: 'epic', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-8', name: 'קוסם האש', title: 'שולט בלהבות הקסם', emoji: '🔥', gradient: 'from-orange-500 via-red-500 to-yellow-500', rarity: 'legendary', sets: ['boys'], ageGroups: ['mid'] },

  // ===== בנים - גיל גדול (10-12) =====
  { id: 'b-o-1', name: 'הצל האפל', title: 'נינג׳ה מדרגת עלית', emoji: '🗡️', gradient: 'from-gray-700 to-black', rarity: 'rare', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-2', name: 'אלוף הזירה', title: 'לוחם אומנויות הלחימה', emoji: '🥋', gradient: 'from-red-600 to-stone-800', rarity: 'rare', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-3', name: 'טייס החלל', title: 'גיבור גלקטי אמיתי', emoji: '👨‍🚀', gradient: 'from-indigo-500 to-violet-800', rarity: 'epic', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-4', name: 'אדון הברזל', title: 'רובוט-קרב עוצמתי', emoji: '🦾', gradient: 'from-zinc-500 to-slate-800', rarity: 'epic', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-5', name: 'שודד הסופה', title: 'שולט ברוחות הסערה', emoji: '🌪️', gradient: 'from-teal-500 to-slate-700', rarity: 'epic', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-6', name: 'אלוף הכדורגל', title: 'כוכב המגרש הגדול', emoji: '⚽', gradient: 'from-lime-500 to-green-700', rarity: 'rare', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-7', name: 'הדרקון האגדי', title: 'אביר-דרקון מהאגדות', emoji: '🐲', gradient: 'from-emerald-500 via-teal-600 to-blue-700', rarity: 'legendary', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-8', name: 'קוסם האופל', title: 'שולט בקסמים העוצמתיים', emoji: '🔮', gradient: 'from-purple-600 via-indigo-700 to-black', rarity: 'legendary', sets: ['boys'], ageGroups: ['old'] },

  // ===== בנות - גיל צעיר (4-6) =====
  { id: 'g-y-1', name: 'פיה נוצצת', title: 'הפיה הקטנה והטובה', emoji: '🧚', gradient: 'from-pink-300 to-fuchsia-500', rarity: 'common', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-2', name: 'חד-קרן קסום', title: 'חד-קרן צבעוני וזוהר', emoji: '🦄', gradient: 'from-purple-300 to-pink-500', rarity: 'common', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-3', name: 'נסיכת הפרפרים', title: 'אוהבת את הטבע והגנים', emoji: '🦋', gradient: 'from-violet-300 to-purple-500', rarity: 'common', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-4', name: 'בלרינה קטנה', title: 'רקדנית עם חלומות גדולים', emoji: '🩰', gradient: 'from-rose-300 to-pink-500', rarity: 'rare', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-5', name: 'חתלתולה קסומה', title: 'חברה פרוותית ומתוקה', emoji: '🐱', gradient: 'from-amber-200 to-pink-400', rarity: 'rare', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-6', name: 'ציפור השיר', title: 'שרה בקול הכי מתוק', emoji: '🐦', gradient: 'from-sky-300 to-cyan-500', rarity: 'rare', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-7', name: 'נסיכת השלג הקטנה', title: 'שולטת בפתיתי הקרח', emoji: '❄️', gradient: 'from-cyan-200 to-blue-500', rarity: 'epic', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-8', name: 'פרחונת', title: 'שולטת בפרחים הצבעוניים', emoji: '🌸', gradient: 'from-pink-300 via-fuchsia-400 to-rose-500', rarity: 'legendary', sets: ['girls'], ageGroups: ['young'] },

  // ===== בנות - גיל בינוני (7-9) =====
  { id: 'g-m-1', name: 'נסיכת הקרח', title: 'שולטת בכוחות השלג', emoji: '👑', gradient: 'from-cyan-300 to-indigo-500', rarity: 'common', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-2', name: 'כוכבת פופ', title: 'זמרת-על עולמית', emoji: '🎤', gradient: 'from-pink-400 to-purple-600', rarity: 'common', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-3', name: 'רוכבת החד-קרן', title: 'פרשית אגדית ואמיצה', emoji: '🦄', gradient: 'from-fuchsia-400 to-violet-600', rarity: 'rare', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-4', name: 'גיבורת-העל הוורודה', title: 'מצילה את היום בסטייל', emoji: '💖', gradient: 'from-rose-400 to-pink-600', rarity: 'rare', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-5', name: 'רקדנית הכוכבים', title: 'רוקדת בין הכוכבים', emoji: '⭐', gradient: 'from-yellow-300 to-purple-500', rarity: 'epic', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-6', name: 'אמנית הקסם', title: 'ציירת עולמות קסומים', emoji: '🎨', gradient: 'from-teal-400 to-fuchsia-500', rarity: 'epic', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-7', name: 'צוללנית האלמוגים', title: 'חוקרת עולם הים הצבעוני', emoji: '🐬', gradient: 'from-blue-400 to-teal-600', rarity: 'epic', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-8', name: 'קוסמת הירח', title: 'שולטת באור הירח הקסום', emoji: '🌙', gradient: 'from-indigo-400 via-purple-500 to-pink-500', rarity: 'legendary', sets: ['girls'], ageGroups: ['mid'] },

  // ===== בנות - גיל גדול (10-12) =====
  { id: 'g-o-1', name: 'מלכת הזוהר', title: 'מלכה זוהרת ומלאת ביטחון', emoji: '✨', gradient: 'from-amber-300 to-pink-600', rarity: 'rare', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-2', name: 'לוחמת הירח', title: 'לוחמת-על גלקטית', emoji: '⚔️', gradient: 'from-indigo-500 to-slate-800', rarity: 'rare', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-3', name: 'כוכבת הבמה', title: 'זמרת המופע העולמי', emoji: '🎶', gradient: 'from-fuchsia-500 to-purple-700', rarity: 'epic', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-4', name: 'גיבורת-העל האפלה', title: 'מגנה על העיר בלילה', emoji: '🦸‍♀️', gradient: 'from-violet-600 to-gray-900', rarity: 'epic', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-5', name: 'אלופת האופנה', title: 'מעצבת-על עם סטייל', emoji: '👗', gradient: 'from-rose-500 to-fuchsia-700', rarity: 'epic', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-6', name: 'אלופת הטניס', title: 'כוכבת הספורט הגדולה', emoji: '🎾', gradient: 'from-lime-400 to-emerald-600', rarity: 'rare', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-7', name: 'נסיכת הגלקסיה', title: 'שולטת בכוכבים הרחוקים', emoji: '🌌', gradient: 'from-purple-500 via-indigo-600 to-blue-800', rarity: 'legendary', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-8', name: 'קוסמת האש הכחולה', title: 'שולטת בלהבות הקסם הכחולות', emoji: '💠', gradient: 'from-blue-400 via-cyan-500 to-indigo-700', rarity: 'legendary', sets: ['girls'], ageGroups: ['old'] },

  // ===== משותף - כל הגילאים =====
  { id: 'x-y-1', name: 'חבר הכלבלב', title: 'הכי נאמן שיש', emoji: '🐶', gradient: 'from-amber-300 to-orange-500', rarity: 'common', sets: ['mixed'], ageGroups: ['young'] },
  { id: 'x-y-2', name: 'פנדה חמודה', title: 'רכה ומשעשעת', emoji: '🐼', gradient: 'from-slate-300 to-slate-500', rarity: 'common', sets: ['mixed'], ageGroups: ['young'] },
  { id: 'x-m-1', name: 'צלם ההרפתקאות', title: 'תופס רגעים בכל מקום', emoji: '📸', gradient: 'from-teal-400 to-cyan-600', rarity: 'rare', sets: ['mixed'], ageGroups: ['mid'] },
  { id: 'x-m-2', name: 'חוקר המערות', title: 'אמיץ וסקרן', emoji: '⛏️', gradient: 'from-yellow-600 to-stone-700', rarity: 'rare', sets: ['mixed'], ageGroups: ['mid'] },
  { id: 'x-o-1', name: 'גאון הממציא', title: 'הראש הכי חכם בעיר', emoji: '💡', gradient: 'from-yellow-400 to-amber-600', rarity: 'epic', sets: ['mixed'], ageGroups: ['old'] },
  { id: 'x-o-2', name: 'אלוף השחמט', title: 'חושב שלושה צעדים קדימה', emoji: '♟️', gradient: 'from-gray-500 to-gray-800', rarity: 'rare', sets: ['mixed'], ageGroups: ['old'] },
]

export function poolForKid(characterSet: Character['sets'][number], ageGroup: Character['ageGroups'][number]): Character[] {
  return CHARACTERS.filter(
    (c) => c.ageGroups.includes(ageGroup) && (c.sets.includes(characterSet) || c.sets.includes('mixed'))
  )
}

export const RARITY_LABELS: Record<Character['rarity'], string> = {
  common: 'רגילה',
  rare: 'נדירה',
  epic: 'אפית',
  legendary: 'אגדית',
}
