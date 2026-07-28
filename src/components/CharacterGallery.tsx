import { useState } from 'react'
import type { Kid } from '../types'
import { poolForKid, RARITY_LABELS } from '../data/characters'
import CharacterCard from './CharacterCard'

interface Props {
  kid: Kid
}

export default function CharacterGallery({ kid }: Props) {
  const pool = poolForKid(kid.characterSet, kid.ageGroup)
  const unlockedCount = Math.floor(kid.totalStars / 10)
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <p className="text-center text-slate-500 font-semibold">
        פתחת {Math.min(unlockedCount, pool.length)} מתוך {pool.length} דמויות
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {pool.map((character, i) => (
          <CharacterCard
            key={character.id}
            character={character}
            unlocked={i < unlockedCount}
            starsNeeded={(i + 1) * 10 - kid.totalStars}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className={`bg-gradient-to-br ${pool[selected].gradient} rounded-3xl p-8 max-w-xs w-full text-center text-white shadow-2xl`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-7xl mb-3">{pool[selected].emoji}</div>
            <h3 className="text-2xl font-extrabold">{pool[selected].name}</h3>
            <p className="opacity-90 mt-1">{pool[selected].title}</p>
            <span className="inline-block mt-3 text-xs font-bold bg-black/20 rounded-full px-3 py-1">
              {RARITY_LABELS[pool[selected].rarity]}
            </span>
            <button
              onClick={() => setSelected(null)}
              className="block w-full mt-5 rounded-2xl py-2 font-bold bg-white/20 hover:bg-white/30"
            >
              סגירה
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
