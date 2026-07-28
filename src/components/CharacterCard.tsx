import type { Character } from '../types'
import { RARITY_LABELS } from '../data/characters'

const RARITY_RING: Record<Character['rarity'], string> = {
  common: 'ring-slate-300',
  rare: 'ring-sky-400',
  epic: 'ring-fuchsia-400',
  legendary: 'ring-amber-400',
}

interface Props {
  character: Character
  unlocked: boolean
  starsNeeded: number
  onClick?: () => void
}

export default function CharacterCard({ character, unlocked, starsNeeded, onClick }: Props) {
  if (!unlocked) {
    return (
      <div className="aspect-square rounded-2xl bg-slate-200 flex flex-col items-center justify-center gap-1 text-slate-400 shadow-inner">
        <span className="text-3xl grayscale opacity-60">🔒</span>
        <span className="text-[11px] font-bold">עוד {starsNeeded} ⭐</span>
      </div>
    )
  }

  return (
    <button
      onClick={onClick}
      className={`aspect-square rounded-2xl bg-gradient-to-br ${character.gradient} flex flex-col items-center justify-center gap-1 shadow-lg ring-4 ${RARITY_RING[character.rarity]} active:scale-95 transition text-white p-2`}
    >
      <span className="text-4xl drop-shadow">{character.emoji}</span>
      <span className="text-xs font-extrabold text-center leading-tight drop-shadow">{character.name}</span>
      <span className="text-[10px] font-semibold bg-black/20 rounded-full px-2 py-0.5">
        {RARITY_LABELS[character.rarity]}
      </span>
    </button>
  )
}
