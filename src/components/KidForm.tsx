import { useState } from 'react'
import type { AgeGroup, CharacterSet } from '../types'

const PROFILE_EMOJIS = ['🦁', '🐱', '🐶', '🐧', '🦊', '🐰', '🐼', '🦄', '🐵', '🐸', '🐯', '🐨']

const AGE_OPTIONS: { value: AgeGroup; label: string }[] = [
  { value: 'young', label: '4–6' },
  { value: 'mid', label: '7–9' },
  { value: 'old', label: '10–12' },
]

const SET_OPTIONS: { value: CharacterSet; label: string; emoji: string }[] = [
  { value: 'boys', label: 'דמויות בנים', emoji: '🦸‍♂️' },
  { value: 'girls', label: 'דמויות בנות', emoji: '🦸‍♀️' },
  { value: 'mixed', label: 'קצת מהכל', emoji: '🌈' },
]

interface Props {
  onSubmit: (data: { name: string; ageGroup: AgeGroup; characterSet: CharacterSet; avatarEmoji: string }) => void
  onCancel?: () => void
}

export default function KidForm({ onSubmit, onCancel }: Props) {
  const [name, setName] = useState('')
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('mid')
  const [characterSet, setCharacterSet] = useState<CharacterSet>('mixed')
  const [avatarEmoji, setAvatarEmoji] = useState(PROFILE_EMOJIS[0])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit({ name: name.trim(), ageGroup, characterSet, avatarEmoji })
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto bg-white/90 rounded-3xl p-6 shadow-xl space-y-5">
      <h2 className="text-2xl font-extrabold text-center text-violet-700">פרופיל חדש 🌟</h2>

      <div>
        <label className="block mb-2 font-bold text-slate-700">מה השם שלך?</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="לדוגמה: נועה"
          className="w-full rounded-2xl border-2 border-violet-200 px-4 py-3 text-lg focus:outline-none focus:border-violet-500"
          maxLength={20}
        />
      </div>

      <div>
        <label className="block mb-2 font-bold text-slate-700">בחר/י אווטאר</label>
        <div className="grid grid-cols-6 gap-2">
          {PROFILE_EMOJIS.map((emoji) => (
            <button
              type="button"
              key={emoji}
              onClick={() => setAvatarEmoji(emoji)}
              className={`text-3xl rounded-xl py-2 border-2 transition ${
                avatarEmoji === emoji ? 'border-violet-500 bg-violet-100 scale-110' : 'border-transparent bg-slate-100'
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block mb-2 font-bold text-slate-700">בן כמה/בת כמה את/ה?</label>
        <div className="grid grid-cols-3 gap-2">
          {AGE_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => setAgeGroup(opt.value)}
              className={`rounded-2xl py-3 font-bold border-2 transition ${
                ageGroup === opt.value
                  ? 'border-emerald-500 bg-emerald-100 text-emerald-700'
                  : 'border-transparent bg-slate-100 text-slate-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block mb-2 font-bold text-slate-700">אילו דמויות תרצה/י לאסוף?</label>
        <div className="grid grid-cols-3 gap-2">
          {SET_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => setCharacterSet(opt.value)}
              className={`rounded-2xl py-3 font-bold border-2 transition flex flex-col items-center gap-1 ${
                characterSet === opt.value
                  ? 'border-pink-500 bg-pink-100 text-pink-700'
                  : 'border-transparent bg-slate-100 text-slate-600'
              }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-xs leading-tight text-center">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-2xl py-3 font-bold bg-slate-100 text-slate-600"
          >
            ביטול
          </button>
        )}
        <button
          type="submit"
          className="flex-1 rounded-2xl py-3 font-extrabold bg-gradient-to-l from-violet-500 to-fuchsia-500 text-white shadow-lg active:scale-95 transition"
        >
          יוצאים לדרך! 🚀
        </button>
      </div>
    </form>
  )
}
