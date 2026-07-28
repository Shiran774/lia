import { useState } from 'react'
import type { TaskCategory } from '../types'
import { EMOJI_CHOICES } from '../data/tasks'

interface Props {
  onSubmit: (data: { title: string; emoji: string; category: TaskCategory; stars: number }) => void
  onClose: () => void
}

export default function AddTaskForm({ onSubmit, onClose }: Props) {
  const [title, setTitle] = useState('')
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0])
  const [category, setCategory] = useState<TaskCategory>('daily')
  const [stars, setStars] = useState(1)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), emoji, category, stars })
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 shadow-lg space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-violet-700">משימה חדשה</h3>
        <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600">
          ✕
        </button>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="לדוגמה: לסדר את החדר"
        maxLength={40}
        className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:outline-none focus:border-violet-400"
      />

      <div className="grid grid-cols-10 gap-1 max-h-24 overflow-y-auto">
        {EMOJI_CHOICES.map((e) => (
          <button
            type="button"
            key={e}
            onClick={() => setEmoji(e)}
            className={`text-xl rounded-lg py-1 border-2 ${
              emoji === e ? 'border-violet-500 bg-violet-100' : 'border-transparent bg-slate-50'
            }`}
          >
            {e}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setCategory('daily')}
          className={`flex-1 rounded-xl py-2 font-bold text-sm ${
            category === 'daily' ? 'bg-sky-100 text-sky-700 border-2 border-sky-400' : 'bg-slate-100 text-slate-500 border-2 border-transparent'
          }`}
        >
          משימה יומית
        </button>
        <button
          type="button"
          onClick={() => setCategory('chore')}
          className={`flex-1 rounded-xl py-2 font-bold text-sm ${
            category === 'chore' ? 'bg-teal-100 text-teal-700 border-2 border-teal-400' : 'bg-slate-100 text-slate-500 border-2 border-transparent'
          }`}
        >
          משימת בית
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-slate-600">כמה כוכבים שווה?</span>
        {[1, 2, 3].map((n) => (
          <button
            type="button"
            key={n}
            onClick={() => setStars(n)}
            className={`w-10 h-10 rounded-full font-bold ${
              stars === n ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <button
        type="submit"
        className="w-full rounded-2xl py-3 font-extrabold bg-gradient-to-l from-violet-500 to-fuchsia-500 text-white active:scale-95 transition"
      >
        הוספה
      </button>
    </form>
  )
}
