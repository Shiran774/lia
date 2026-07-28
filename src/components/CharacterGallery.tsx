import { useState } from 'react'
import type { Kid } from '../types'
import { poolForKid, RARITY_LABELS } from '../data/characters'
import { OUTFITS, unlockedOutfitCount, starsForNextOutfit } from '../data/outfits'
import CharacterCard from './CharacterCard'
import { useApp } from '../store/AppContext'

interface Props {
  kid: Kid
}

export default function CharacterGallery({ kid }: Props) {
  const { dispatch } = useApp()
  const pool = poolForKid(kid.characterSet, kid.ageGroup)
  const unlockedCount = Math.floor(kid.totalStars / 10)
  const unlockedOutfits = unlockedOutfitCount(kid.totalStars)
  const [selected, setSelected] = useState<number | null>(null)

  const selectedCharacter = selected !== null ? pool[selected] : null
  const equippedOutfitId = selectedCharacter ? kid.equippedOutfits[selectedCharacter.id] : undefined

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <section className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-extrabold text-slate-600">👕 התלבושות שלך</h2>
          <span className="text-xs text-slate-400 font-semibold">
            {unlockedOutfits < OUTFITS.length ? `עוד ${starsForNextOutfit(kid.totalStars) - kid.totalStars} ⭐` : 'הכל נפתח!'}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {OUTFITS.map((outfit, i) => {
            const unlocked = i < unlockedOutfits
            const threshold = 5 + i * 10
            return (
              <div
                key={outfit.id}
                className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-bold ${
                  unlocked ? 'bg-white shadow text-slate-700' : 'bg-slate-200 text-slate-400'
                }`}
                title={outfit.name}
              >
                <span className={unlocked ? '' : 'grayscale opacity-60'}>{unlocked ? outfit.icon : '🔒'}</span>
                <span>{unlocked ? outfit.name : `עוד ${threshold - kid.totalStars} ⭐`}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="space-y-2">
        <p className="text-center text-slate-500 font-semibold">
          פתחת {Math.min(unlockedCount, pool.length)} מתוך {pool.length} דמויות
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
          {pool.map((character, i) => (
            <CharacterCard
              key={character.id}
              character={character}
              unlocked={i < unlockedCount}
              starsNeeded={(i + 1) * 10 - kid.totalStars}
              equippedOutfit={OUTFITS.find((o) => o.id === kid.equippedOutfits[character.id])}
              onClick={() => setSelected(i)}
            />
          ))}
        </div>
      </section>

      {selectedCharacter && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className={`bg-gradient-to-br ${selectedCharacter.gradient} rounded-3xl p-8 max-w-xs w-full text-center text-white shadow-2xl`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 relative inline-block">
              {selectedCharacter.imageUrl ? (
                <img
                  src={selectedCharacter.imageUrl}
                  alt={selectedCharacter.name}
                  className="w-40 h-40 object-contain mx-auto drop-shadow-lg"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextElementSibling?.classList.remove('hidden')
                  }}
                />
              ) : null}
              <span className={`text-7xl ${selectedCharacter.imageUrl ? 'hidden' : ''}`}>
                {selectedCharacter.emoji}
              </span>
              {equippedOutfitId && (
                <span className="absolute -top-2 -right-4 text-3xl">
                  {OUTFITS.find((o) => o.id === equippedOutfitId)?.icon}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-extrabold">{selectedCharacter.name}</h3>
            <p className="opacity-90 mt-1">{selectedCharacter.title}</p>
            <span className="inline-block mt-3 text-xs font-bold bg-black/20 rounded-full px-3 py-1">
              {RARITY_LABELS[selectedCharacter.rarity]}
            </span>

            {unlockedOutfits > 0 && (
              <div className="mt-5 text-right">
                <p className="text-xs font-bold opacity-90 mb-2">הלבש/הלבישי תלבושת:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button
                    onClick={() =>
                      dispatch({ type: 'EQUIP_OUTFIT', kidId: kid.id, characterId: selectedCharacter.id, outfitId: null })
                    }
                    className={`text-sm rounded-full px-3 py-1.5 font-bold ${
                      !equippedOutfitId ? 'bg-white text-slate-800' : 'bg-white/20'
                    }`}
                  >
                    ללא
                  </button>
                  {OUTFITS.slice(0, unlockedOutfits).map((outfit) => (
                    <button
                      key={outfit.id}
                      onClick={() =>
                        dispatch({
                          type: 'EQUIP_OUTFIT',
                          kidId: kid.id,
                          characterId: selectedCharacter.id,
                          outfitId: outfit.id,
                        })
                      }
                      className={`text-lg rounded-full px-3 py-1.5 font-bold ${
                        equippedOutfitId === outfit.id ? 'bg-white text-slate-800' : 'bg-white/20'
                      }`}
                      title={outfit.name}
                    >
                      {outfit.icon}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
