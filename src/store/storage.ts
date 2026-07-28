import type { AppState } from '../types'

const STORAGE_KEY = 'kids-tasks-app:v1'

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { kids: [], tasks: [], completions: [], activeKidId: null }
    const parsed = JSON.parse(raw) as AppState
    return {
      kids: parsed.kids ?? [],
      tasks: parsed.tasks ?? [],
      completions: parsed.completions ?? [],
      activeKidId: parsed.activeKidId ?? null,
    }
  } catch {
    return { kids: [], tasks: [], completions: [], activeKidId: null }
  }
}

export function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
