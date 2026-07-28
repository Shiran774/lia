import { useMemo, useState } from 'react'
import { useApp } from '../store/AppContext'
import { todayKey } from '../utils/date'
import StarProgress from './StarProgress'
import TaskCard from './TaskCard'
import AddTaskForm from './AddTaskForm'
import CharacterGallery from './CharacterGallery'
import UnlockModal from './UnlockModal'
import { poolForKid } from '../data/characters'
import { OUTFITS, unlockedOutfitCount } from '../data/outfits'

type Tab = 'tasks' | 'characters'

export default function Dashboard() {
  const { state, dispatch } = useApp()
  const [tab, setTab] = useState<Tab>('tasks')
  const [showAddTask, setShowAddTask] = useState(false)

  const kid = state.kids.find((k) => k.id === state.activeKidId)
  const today = todayKey()

  const tasks = useMemo(
    () => (kid ? state.tasks.filter((t) => t.kidId === kid.id) : []),
    [state.tasks, kid]
  )
  const doneToday = useMemo(
    () =>
      new Set(
        state.completions.filter((c) => c.kidId === kid?.id && c.date === today).map((c) => c.taskId)
      ),
    [state.completions, kid, today]
  )

  const pool = kid ? poolForKid(kid.characterSet, kid.ageGroup) : []
  const unlockedCount = kid ? Math.floor(kid.totalStars / 10) : 0
  const pendingCharacter =
    kid && unlockedCount > kid.celebratedUpTo && unlockedCount <= pool.length ? pool[unlockedCount - 1] : null

  const unlockedOutfits = kid ? unlockedOutfitCount(kid.totalStars) : 0
  const pendingOutfit =
    kid && !pendingCharacter && unlockedOutfits > kid.outfitCelebratedUpTo && unlockedOutfits <= OUTFITS.length
      ? OUTFITS[unlockedOutfits - 1]
      : null

  if (!kid) return null

  const dailyTasks = tasks.filter((t) => t.category === 'daily')
  const choreTasks = tasks.filter((t) => t.category === 'chore')

  return (
    <div className="min-h-screen pb-16">
      <header className="flex items-center justify-between px-4 py-4 max-w-2xl mx-auto">
        <button
          onClick={() => dispatch({ type: 'SELECT_KID', kidId: null })}
          className="text-slate-500 font-semibold hover:text-slate-700"
        >
          ← החלף פרופיל
        </button>
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-slate-800">{kid.name}</span>
          <span className="text-3xl">{kid.avatarEmoji}</span>
        </div>
      </header>

      <div className="px-4">
        <StarProgress totalStars={kid.totalStars} />
      </div>

      <nav className="flex justify-center gap-2 mt-6 mb-4">
        <button
          onClick={() => setTab('tasks')}
          className={`px-5 py-2 rounded-full font-bold transition ${
            tab === 'tasks' ? 'bg-violet-600 text-white' : 'bg-white text-slate-500'
          }`}
        >
          📋 משימות
        </button>
        <button
          onClick={() => setTab('characters')}
          className={`px-5 py-2 rounded-full font-bold transition ${
            tab === 'characters' ? 'bg-violet-600 text-white' : 'bg-white text-slate-500'
          }`}
        >
          🧑‍🎤 דמויות
        </button>
      </nav>

      <main className="px-4 max-w-2xl mx-auto space-y-6">
        {tab === 'tasks' && (
          <>
            <section className="space-y-2">
              <h2 className="font-extrabold text-slate-600 px-1">☀️ משימות יומיות</h2>
              {dailyTasks.length === 0 && (
                <p className="text-slate-400 text-sm px-1">אין עדיין משימות יומיות. הוסיפו אחת!</p>
              )}
              {dailyTasks.map((t) => (
                <TaskCard
                  key={t.id}
                  task={t}
                  done={doneToday.has(t.id)}
                  onToggle={() => dispatch({ type: 'TOGGLE_TASK', taskId: t.id, kidId: kid.id })}
                  onDelete={() => dispatch({ type: 'REMOVE_TASK', taskId: t.id })}
                />
              ))}
            </section>

            <section className="space-y-2">
              <h2 className="font-extrabold text-slate-600 px-1">🏠 משימות בית</h2>
              {choreTasks.length === 0 && (
                <p className="text-slate-400 text-sm px-1">אין עדיין משימות בית. הוסיפו אחת!</p>
              )}
              {choreTasks.map((t) => (
                <TaskCard
                  key={t.id}
                  task={t}
                  done={doneToday.has(t.id)}
                  onToggle={() => dispatch({ type: 'TOGGLE_TASK', taskId: t.id, kidId: kid.id })}
                  onDelete={() => dispatch({ type: 'REMOVE_TASK', taskId: t.id })}
                />
              ))}
            </section>

            {showAddTask ? (
              <AddTaskForm
                onClose={() => setShowAddTask(false)}
                onSubmit={(data) => {
                  dispatch({ type: 'ADD_TASK', kidId: kid.id, ...data })
                  setShowAddTask(false)
                }}
              />
            ) : (
              <button
                onClick={() => setShowAddTask(true)}
                className="w-full rounded-2xl py-3 font-bold border-2 border-dashed border-violet-300 text-violet-500 hover:bg-violet-50 transition"
              >
                ➕ הוספת משימה
              </button>
            )}
          </>
        )}

        {tab === 'characters' && <CharacterGallery kid={kid} />}
      </main>

      {pendingCharacter && (
        <UnlockModal
          reveal={{ kind: 'character', character: pendingCharacter }}
          onClose={() => dispatch({ type: 'ACK_CELEBRATION', kidId: kid.id, upTo: unlockedCount })}
        />
      )}
      {pendingOutfit && (
        <UnlockModal
          reveal={{ kind: 'outfit', outfit: pendingOutfit }}
          onClose={() => dispatch({ type: 'ACK_OUTFIT_CELEBRATION', kidId: kid.id, upTo: unlockedOutfits })}
        />
      )}
    </div>
  )
}
