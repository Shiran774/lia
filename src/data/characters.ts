import type { Character } from '../types'

// כל דמות שייכת לקבוצת גיל אחת ולקבוצת "מגדר" אחת (בנים / בנות / משותף).
// דמויות "משותף" מופיעות אצל כולם. סדר המערך בכל שילוב קובע את סדר הפתיחה.

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_2vOuPmyZbjr4nKDMdHzASRrJGuq'

export const CHARACTERS: Character[] = [
  // ===== בנים - גיל צעיר (4-6) =====
  { id: 'b-y-1', name: 'קפטן כוכב', title: 'הגיבור הקטן מהחלל', emoji: '🚀', gradient: 'from-sky-400 to-indigo-500', imageUrl: `${CDN}/hf_20260728_160957_7c20491b-5e39-450d-b284-683a0b753c99.svg`, rarity: 'common', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-2', name: 'אבירון', title: 'האביר הקטן והאמיץ', emoji: '🛡️', gradient: 'from-zinc-400 to-zinc-600', imageUrl: `${CDN}/hf_20260728_170512_d3ab5c30-766c-4c58-adb6-a01ba149e0f2.svg`, rarity: 'rare', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-3', name: 'פרוותי הג׳ונגל', title: 'חבר החיות של היער', emoji: '🐯', gradient: 'from-amber-400 to-orange-600', imageUrl: `${CDN}/hf_20260728_170516_c84a0c88-6fc6-43f8-97b8-d93732662dc1.svg`, rarity: 'epic', sets: ['boys'], ageGroups: ['young'] },
  { id: 'b-y-4', name: 'קוסם הצבעים', title: 'הקוסם הכי שמח בעולם', emoji: '🎨', gradient: 'from-fuchsia-400 via-yellow-400 to-cyan-400', imageUrl: `${CDN}/hf_20260728_170518_265c3ce4-cdfd-493c-aa88-bc91f3b0df1a.svg`, rarity: 'legendary', sets: ['boys'], ageGroups: ['young'] },

  // ===== בנים - גיל בינוני (7-9) =====
  { id: 'b-m-1', name: 'נינג׳ה הצל', title: 'לוחם צללים זריז', emoji: '🥷', gradient: 'from-slate-500 to-gray-800', imageUrl: `${CDN}/hf_20260728_170520_1524c24d-9447-4235-92e9-f5ea02ea1909.svg`, rarity: 'common', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-2', name: 'אביר הדרקון', title: 'רוכב הדרקונים האגדי', emoji: '🐉', gradient: 'from-green-400 to-emerald-700', imageUrl: `${CDN}/hf_20260728_170523_bd1ca091-c0d7-4e44-8f54-d4fe04fae2d4.svg`, rarity: 'rare', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-3', name: 'פיראט הזהב', title: 'מחפש האוצרות הנועז', emoji: '🏴‍☠️', gradient: 'from-yellow-500 to-stone-700', imageUrl: `${CDN}/hf_20260728_170534_0555b878-72c2-4eb2-a349-7cbdbb8046e5.svg`, rarity: 'epic', sets: ['boys'], ageGroups: ['mid'] },
  { id: 'b-m-4', name: 'קוסם האש', title: 'שולט בלהבות הקסם', emoji: '🔥', gradient: 'from-orange-500 via-red-500 to-yellow-500', imageUrl: `${CDN}/hf_20260728_170536_6ea5ebd7-d966-4d74-b2b8-903b302b0c77.svg`, rarity: 'legendary', sets: ['boys'], ageGroups: ['mid'] },

  // ===== בנים - גיל גדול (10-12) =====
  { id: 'b-o-1', name: 'אלוף הכדורגל', title: 'כוכב המגרש הגדול', emoji: '⚽', gradient: 'from-lime-500 to-green-700', imageUrl: `${CDN}/hf_20260728_170539_41b12ca8-c88c-4fec-9902-83fb1b332668.svg`, rarity: 'rare', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-2', name: 'הצל האפל', title: 'נינג׳ה מדרגת עלית', emoji: '🗡️', gradient: 'from-gray-700 to-black', imageUrl: `${CDN}/hf_20260728_170541_9805414a-e6ac-443f-9305-22c25c593c09.svg`, rarity: 'rare', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-3', name: 'אדון הברזל', title: 'רובוט-קרב עוצמתי', emoji: '🦾', gradient: 'from-zinc-500 to-slate-800', imageUrl: `${CDN}/hf_20260728_170543_13eee0ea-ff41-48da-a889-dc4e165d379e.svg`, rarity: 'epic', sets: ['boys'], ageGroups: ['old'] },
  { id: 'b-o-4', name: 'הדרקון האגדי', title: 'אביר-דרקון מהאגדות', emoji: '🐲', gradient: 'from-emerald-500 via-teal-600 to-blue-700', imageUrl: `${CDN}/hf_20260728_170546_acb89b97-bc14-4579-843f-992ee073ef83.svg`, rarity: 'legendary', sets: ['boys'], ageGroups: ['old'] },

  // ===== בנות - גיל צעיר (4-6) =====
  { id: 'g-y-1', name: 'פיה נוצצת', title: 'הפיה הקטנה והטובה', emoji: '🧚', gradient: 'from-pink-300 to-fuchsia-500', imageUrl: `${CDN}/hf_20260728_170554_dae30e6f-922c-4744-b622-cbb8f8e3f52c.svg`, rarity: 'common', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-2', name: 'בלרינה קטנה', title: 'רקדנית עם חלומות גדולים', emoji: '🩰', gradient: 'from-rose-300 to-pink-500', imageUrl: `${CDN}/hf_20260728_170557_71cb7c44-5c31-48ef-b5da-f79da6a19a5d.svg`, rarity: 'rare', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-3', name: 'נסיכת השלג הקטנה', title: 'שולטת בפתיתי הקרח', emoji: '❄️', gradient: 'from-cyan-200 to-blue-500', imageUrl: `${CDN}/hf_20260728_170601_f6b998c9-dd14-4fc5-a9cf-4bf2b167a4a7.svg`, rarity: 'epic', sets: ['girls'], ageGroups: ['young'] },
  { id: 'g-y-4', name: 'פרחונת', title: 'שולטת בפרחים הצבעוניים', emoji: '🌸', gradient: 'from-pink-300 via-fuchsia-400 to-rose-500', imageUrl: `${CDN}/hf_20260728_170605_5802fca7-3dbb-4f8d-b85e-5d4d045ab16d.svg`, rarity: 'legendary', sets: ['girls'], ageGroups: ['young'] },

  // ===== בנות - גיל בינוני (7-9) =====
  { id: 'g-m-1', name: 'נסיכת הקרח', title: 'שולטת בכוחות השלג', emoji: '👑', gradient: 'from-cyan-300 to-indigo-500', imageUrl: `${CDN}/hf_20260728_170608_04a7da10-64c9-4d18-b2c1-85fe137b030a.svg`, rarity: 'common', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-2', name: 'רוכבת החד-קרן', title: 'פרשית אגדית ואמיצה', emoji: '🦄', gradient: 'from-fuchsia-400 to-violet-600', imageUrl: `${CDN}/hf_20260728_170617_1b39e0ca-8d3b-4a23-9589-eff7bb9a15a6.svg`, rarity: 'rare', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-3', name: 'רקדנית הכוכבים', title: 'רוקדת בין הכוכבים', emoji: '⭐', gradient: 'from-yellow-300 to-purple-500', imageUrl: `${CDN}/hf_20260728_170619_5530bd79-0e8f-4a09-8173-198df86af7bc.svg`, rarity: 'epic', sets: ['girls'], ageGroups: ['mid'] },
  { id: 'g-m-4', name: 'קוסמת הירח', title: 'שולטת באור הירח הקסום', emoji: '🌙', gradient: 'from-indigo-400 via-purple-500 to-pink-500', imageUrl: `${CDN}/hf_20260728_170622_d385658c-cdf2-4da4-8cb4-9859c13c8675.svg`, rarity: 'legendary', sets: ['girls'], ageGroups: ['mid'] },

  // ===== בנות - גיל גדול (10-12) =====
  { id: 'g-o-1', name: 'אלופת הטניס', title: 'כוכבת הספורט הגדולה', emoji: '🎾', gradient: 'from-lime-400 to-emerald-600', imageUrl: `${CDN}/hf_20260728_170625_604f5d6e-4ea9-4417-83a8-80e7e540a48b.svg`, rarity: 'rare', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-2', name: 'מלכת הזוהר', title: 'מלכה זוהרת ומלאת ביטחון', emoji: '✨', gradient: 'from-amber-300 to-pink-600', imageUrl: `${CDN}/hf_20260728_170628_518e5704-9b40-4e4d-b3d0-023f30d95874.svg`, rarity: 'rare', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-3', name: 'גיבורת-העל האפלה', title: 'מגנה על העיר בלילה', emoji: '🦸‍♀️', gradient: 'from-violet-600 to-gray-900', imageUrl: `${CDN}/hf_20260728_170635_66546c7f-aed8-4226-9f66-76f621a3a4d0.svg`, rarity: 'epic', sets: ['girls'], ageGroups: ['old'] },
  { id: 'g-o-4', name: 'נסיכת הגלקסיה', title: 'שולטת בכוכבים הרחוקים', emoji: '🌌', gradient: 'from-purple-500 via-indigo-600 to-blue-800', imageUrl: `${CDN}/hf_20260728_170638_c09b91ee-19f4-42a2-9765-df44c8484ccd.svg`, rarity: 'legendary', sets: ['girls'], ageGroups: ['old'] },

  // ===== משותף - כל הגילאים =====
  { id: 'x-y-1', name: 'חבר הכלבלב', title: 'הכי נאמן שיש', emoji: '🐶', gradient: 'from-amber-300 to-orange-500', imageUrl: `${CDN}/hf_20260728_170642_2259b2f8-d012-40de-99a3-38a826e42112.svg`, rarity: 'common', sets: ['mixed'], ageGroups: ['young'] },
  { id: 'x-m-1', name: 'צלם ההרפתקאות', title: 'תופס רגעים בכל מקום', emoji: '📸', gradient: 'from-teal-400 to-cyan-600', imageUrl: `${CDN}/hf_20260728_170644_e23555da-6811-4ea0-9eb2-882f4b3fa449.svg`, rarity: 'rare', sets: ['mixed'], ageGroups: ['mid'] },
  { id: 'x-o-1', name: 'גאון הממציא', title: 'הראש הכי חכם בעיר', emoji: '💡', gradient: 'from-yellow-400 to-amber-600', imageUrl: `${CDN}/hf_20260728_170651_8bfa18ad-bcea-47c0-ac34-0cbb7a91d7e8.svg`, rarity: 'epic', sets: ['mixed'], ageGroups: ['old'] },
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
