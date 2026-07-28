import type { TaskDef } from '../types'

interface Props {
  task: TaskDef
  done: boolean
  onToggle: () => void
  onDelete: () => void
}

export default function TaskCard({ task, done, onToggle, onDelete }: Props) {
  return (
    <div
      className={`group flex items-center gap-3 rounded-2xl px-4 py-3 shadow transition ${
        done ? 'bg-emerald-50' : 'bg-white'
      }`}
    >
      <button
        onClick={onToggle}
        className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-2xl border-2 transition active:scale-90 ${
          done ? 'bg-emerald-400 border-emerald-500 text-white' : 'bg-slate-100 border-slate-200'
        }`}
        aria-label={done ? 'בטל השלמה' : 'סמן כהושלם'}
      >
        {done ? '✓' : task.emoji}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`font-bold text-slate-800 truncate ${done ? 'line-through text-slate-400' : ''}`}>
          {task.title}
        </p>
        <p className="text-xs text-amber-500 font-semibold">{'⭐'.repeat(task.stars)}</p>
      </div>

      <button
        onClick={onDelete}
        className="opacity-40 hover:opacity-100 active:opacity-100 text-slate-400 hover:text-red-500 transition text-lg px-1"
        title="הסרת משימה"
      >
        🗑️
      </button>
    </div>
  )
}
