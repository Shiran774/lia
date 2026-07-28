import { useState } from 'react'
import { useApp } from '../store/AppContext'
import KidForm from './KidForm'

const AGE_LABEL: Record<string, string> = { young: '4–6', mid: '7–9', old: '10–12' }

export default function ProfileSelect() {
  const { state, dispatch } = useApp()
  const [showForm, setShowForm] = useState(state.kids.length === 0)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  if (showForm) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 gap-6">
        <h1 className="text-3xl font-extrabold text-violet-700 text-center">כוכבי המשימות ⭐</h1>
        <KidForm
          onSubmit={(data) => {
            dispatch({ type: 'ADD_KID', ...data })
            setShowForm(false)
          }}
          onCancel={state.kids.length > 0 ? () => setShowForm(false) : undefined}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 gap-8">
      <h1 className="text-3xl font-extrabold text-violet-700 text-center">מי משחק היום? 🎉</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 w-full max-w-2xl">
        {state.kids.map((kid) => (
          <div key={kid.id} className="relative group">
            <button
              onClick={() => dispatch({ type: 'SELECT_KID', kidId: kid.id })}
              className="w-full bg-white rounded-3xl shadow-lg p-5 flex flex-col items-center gap-2 border-2 border-transparent hover:border-violet-400 transition active:scale-95"
            >
              <span className="text-5xl">{kid.avatarEmoji}</span>
              <span className="font-extrabold text-lg text-slate-800">{kid.name}</span>
              <span className="text-xs text-slate-400">גיל {AGE_LABEL[kid.ageGroup]}</span>
              <span className="flex items-center gap-1 text-amber-500 font-bold">
                {kid.totalStars} ⭐
              </span>
            </button>
            <button
              onClick={() => setConfirmDelete(kid.id)}
              className="absolute -top-2 -left-2 bg-slate-200 hover:bg-red-200 text-slate-500 hover:text-red-600 rounded-full w-7 h-7 text-sm opacity-0 group-hover:opacity-100 transition"
              title="מחיקת פרופיל"
            >
              ✕
            </button>
          </div>
        ))}

        <button
          onClick={() => setShowForm(true)}
          className="bg-violet-50 border-2 border-dashed border-violet-300 rounded-3xl p-5 flex flex-col items-center justify-center gap-2 text-violet-500 hover:bg-violet-100 transition min-h-[9.5rem]"
        >
          <span className="text-4xl">➕</span>
          <span className="font-bold">פרופיל חדש</span>
        </button>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
            <p className="font-bold text-slate-700">
              למחוק את הפרופיל של {state.kids.find((k) => k.id === confirmDelete)?.name}? כל הכוכבים והמשימות יימחקו.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 rounded-2xl py-3 font-bold bg-slate-100 text-slate-600"
              >
                ביטול
              </button>
              <button
                onClick={() => {
                  dispatch({ type: 'REMOVE_KID', kidId: confirmDelete })
                  setConfirmDelete(null)
                }}
                className="flex-1 rounded-2xl py-3 font-bold bg-red-500 text-white"
              >
                מחיקה
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
