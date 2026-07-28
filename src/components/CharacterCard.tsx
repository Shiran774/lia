import { useState } from 'react'
import type { Character, Outfit } from '../types'
import { RARITY_LABELS } from '../data/characters'
import { seededFraction } from '../utils/hash'

const RARITY_RING: Record<Character['rarity'], string> = {
  common: 'ring-slate-300',
  rare: 'ring-sky-400',
  epic: 'ring-fuchsia-400',
  legendary: 'ring-amber-400',
}

const RARITY_GLOW: Record<Character['rarity'], string> = {
  common: '',
  rare: '',
  epic: 'conic-gradient(from 0deg, #e879f9, #c084fc, #e879f9)',
  legendary: 'conic-gradient(from 0deg, #fbbf24, #f472b6, #fbbf24)',
}

interface Props {
  character: Character
  unlocked: boolean
  starsNeeded: number
  equippedOutfit?: Outfit
  onClick?: () => void
}

export default function CharacterCard({ character, unlocked, starsNeeded, equippedOutfit, onClick }: Props) {
  const [imgFailed, setImgFailed] = useState(false)

  if (!unlocked) {
    return (
      <div className="aspect-square rounded-2xl bg-slate-200 flex flex-col items-center justify-center gap-1 text-slate-400 shadow-inner">
        <span className="text-3xl grayscale opacity-60">🔒</span>
        <span className="text-[11px] font-bold">עוד {starsNeeded} ⭐</span>
      </div>
    )
  }

  const seed = seededFraction(character.id)
  const isFlashy = character.rarity === 'epic' || character.rarity === 'legendary'
  const showImage = !!character.imageUrl && !imgFailed
  const sparkles = isFlashy
    ? Array.from({ length: 4 }).map((_, i) => {
        const s = seededFraction(character.id + i)
        return { left: `${10 + s * 80}%`, top: `${10 + ((s * 7) % 1) * 80}%`, delay: `${s * 2}s` }
      })
    : []

  return (
    <button
      onClick={onClick}
      className="char3d-stage relative aspect-square active:scale-95 transition"
    >
      {isFlashy && (
        <div
          className="char3d-glow absolute -inset-1 rounded-full opacity-70 blur-sm"
          style={{ background: RARITY_GLOW[character.rarity] }}
        />
      )}

      <div
        className={`char3d-orb relative w-full h-full rounded-2xl bg-gradient-to-br ${character.gradient} shadow-xl ring-4 ${RARITY_RING[character.rarity]} flex flex-col items-center justify-center text-white overflow-hidden`}
        style={{ animationDelay: `${-seed * 3.2}s` }}
      >
        <div className="absolute top-1 inset-x-4 h-1/3 rounded-full bg-white/30 blur-md pointer-events-none" />

        {showImage ? (
          <img
            src={character.imageUrl}
            alt={character.name}
            onError={() => setImgFailed(true)}
            className="relative z-10 w-4/5 h-4/5 object-contain drop-shadow-lg"
          />
        ) : (
          <span className="text-4xl drop-shadow relative z-10 mb-1">{character.emoji}</span>
        )}

        <span className="text-xs font-extrabold text-center leading-tight drop-shadow relative z-10 px-1">
          {character.name}
        </span>
        <span className="text-[10px] font-semibold bg-black/20 rounded-full px-2 py-0.5 relative z-10 mt-0.5">
          {RARITY_LABELS[character.rarity]}
        </span>
      </div>

      {sparkles.map((s, i) => (
        <span
          key={i}
          className="char3d-sparkle absolute text-sm pointer-events-none"
          style={{ left: s.left, top: s.top, animationDelay: s.delay, animationDuration: '1.8s' }}
        >
          ✨
        </span>
      ))}

      {equippedOutfit && (
        <span className="char3d-badge absolute -top-2 -right-2 text-xl bg-white rounded-full p-1 shadow">
          {equippedOutfit.icon}
        </span>
      )}
    </button>
  )
}
