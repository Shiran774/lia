import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import type { AppState, AgeGroup, CharacterSet, TaskCategory } from '../types'
import { loadState, saveState } from './storage'
import { DEFAULT_TASKS_BY_AGE } from '../data/tasks'
import { todayKey } from '../utils/date'

type Action =
  | { type: 'ADD_KID'; name: string; ageGroup: AgeGroup; characterSet: CharacterSet; avatarEmoji: string }
  | { type: 'REMOVE_KID'; kidId: string }
  | { type: 'SELECT_KID'; kidId: string | null }
  | { type: 'ADD_TASK'; kidId: string; title: string; emoji: string; category: TaskCategory; stars: number }
  | { type: 'REMOVE_TASK'; taskId: string }
  | { type: 'TOGGLE_TASK'; taskId: string; kidId: string }
  | { type: 'ACK_CELEBRATION'; kidId: string; upTo: number }
  | { type: 'ACK_OUTFIT_CELEBRATION'; kidId: string; upTo: number }
  | { type: 'EQUIP_OUTFIT'; kidId: string; characterId: string; outfitId: string | null }

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_KID': {
      const kidId = uid()
      const now = new Date().toISOString()
      const newKid = {
        id: kidId,
        name: action.name,
        avatarEmoji: action.avatarEmoji,
        ageGroup: action.ageGroup,
        characterSet: action.characterSet,
        totalStars: 0,
        celebratedUpTo: 0,
        outfitCelebratedUpTo: 0,
        equippedOutfits: {},
        createdAt: now,
      }
      const seededTasks = DEFAULT_TASKS_BY_AGE[action.ageGroup].map((t) => ({
        id: uid(),
        kidId,
        title: t.title,
        emoji: t.emoji,
        category: t.category,
        stars: t.stars,
        createdAt: now,
      }))
      return {
        ...state,
        kids: [...state.kids, newKid],
        tasks: [...state.tasks, ...seededTasks],
        activeKidId: kidId,
      }
    }
    case 'REMOVE_KID': {
      return {
        ...state,
        kids: state.kids.filter((k) => k.id !== action.kidId),
        tasks: state.tasks.filter((t) => t.kidId !== action.kidId),
        completions: state.completions.filter((c) => c.kidId !== action.kidId),
        activeKidId: state.activeKidId === action.kidId ? null : state.activeKidId,
      }
    }
    case 'SELECT_KID':
      return { ...state, activeKidId: action.kidId }
    case 'ADD_TASK': {
      const newTask = {
        id: uid(),
        kidId: action.kidId,
        title: action.title,
        emoji: action.emoji,
        category: action.category,
        stars: action.stars,
        createdAt: new Date().toISOString(),
      }
      return { ...state, tasks: [...state.tasks, newTask] }
    }
    case 'REMOVE_TASK': {
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.taskId),
        completions: state.completions.filter((c) => c.taskId !== action.taskId),
      }
    }
    case 'TOGGLE_TASK': {
      const task = state.tasks.find((t) => t.id === action.taskId)
      if (!task) return state
      const today = todayKey()
      const already = state.completions.some(
        (c) => c.taskId === action.taskId && c.kidId === action.kidId && c.date === today
      )
      const kids = state.kids.map((k) =>
        k.id === action.kidId
          ? { ...k, totalStars: Math.max(0, k.totalStars + (already ? -task.stars : task.stars)) }
          : k
      )
      const completions = already
        ? state.completions.filter(
            (c) => !(c.taskId === action.taskId && c.kidId === action.kidId && c.date === today)
          )
        : [...state.completions, { taskId: action.taskId, kidId: action.kidId, date: today }]
      return { ...state, kids, completions }
    }
    case 'ACK_CELEBRATION': {
      return {
        ...state,
        kids: state.kids.map((k) => (k.id === action.kidId ? { ...k, celebratedUpTo: action.upTo } : k)),
      }
    }
    case 'ACK_OUTFIT_CELEBRATION': {
      return {
        ...state,
        kids: state.kids.map((k) => (k.id === action.kidId ? { ...k, outfitCelebratedUpTo: action.upTo } : k)),
      }
    }
    case 'EQUIP_OUTFIT': {
      return {
        ...state,
        kids: state.kids.map((k) => {
          if (k.id !== action.kidId) return k
          const equippedOutfits = { ...k.equippedOutfits }
          if (action.outfitId === null) {
            delete equippedOutfits[action.characterId]
          } else {
            equippedOutfits[action.characterId] = action.outfitId
          }
          return { ...k, equippedOutfits }
        }),
      }
    }
    default:
      return state
  }
}

interface Ctx {
  state: AppState
  dispatch: React.Dispatch<Action>
}

const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useApp() {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
