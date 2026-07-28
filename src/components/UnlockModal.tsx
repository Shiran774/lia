import { useState } from 'react'
import type { Character, Outfit } from '../types'
import { RARITY_LABELS } from '../data/characters'

type Reveal = { kind: 'character'; character: Character } | { kind: 'outfit'; outfit: Outfit }

interface Props {
  reveal: Reveal
  onClose: () => void
}

const CONFETTI = ['🎉', '✨', '🎊', '⭐', '💫']

export default function UnlockModal({ reveal, onClose }: Props) {
  const [imgFailed, setImgFailed] = useState(false)
  const gradient = reveal.kind === 'character' ? reveal.character.gradient : 'from-violet-500 to-fuchsia-500'
  const emoji = reveal.kind === 'character' ? reveal.character.emoji : reveal.outfit.icon
  const imageUrl = reveal.kind === 'character' ? reveal.character.imageUrl : undefined
  const name = reveal.kind === 'character' ? reveal.character.name : reveal.outfit.name
  const subtitle =
    reveal.kind === 'character' ? reveal.character.title : 'תלבושת חדשה מחכה להלביש על הדמויות שלך!'
  const heading = reveal.kind === 'character' ? 'דמות חדשה נפתחה!' : 'תלבושת חדשה נפתחה!'

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center px-4 z-[100]">
      <div className="relative">
        <div className="absolute inset-0 -m-10 pointer-events-none overflow-hidden">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                animationDelay: `${(i % 5) * 0.15}s`,
              }}
            >
              {CONFETTI[i % CONFETTI.length]}
            </span>
          ))}
        </div>

        <div
          className={`relative bg-gradient-to-br ${gradient} rounded-3xl p-8 max-w-sm w-full text-center text-white shadow-2xl animate-[pop_0.4s_ease-out]`}
        >
          <p className="uppercase tracking-wide text-sm font-bold opacity-90">{heading}</p>
          {imageUrl && !imgFailed ? (
            <img
              src={imageUrl}
              alt={name}
              onError={() => setImgFailed(true)}
              className="w-48 h-48 object-contain mx-auto my-4 drop-shadow-xl"
            />
          ) : (
            <div className="text-8xl my-4">{emoji}</div>
          )}
          <h2 className="text-3xl font-extrabold">{name}</h2>
          <p className="opacity-90 mt-1">{subtitle}</p>
          {reveal.kind === 'character' && (
            <span className="inline-block mt-3 text-xs font-bold bg-black/20 rounded-full px-3 py-1">
              {RARITY_LABELS[reveal.character.rarity]}
            </span>
          )}
          <button
            onClick={onClose}
            className="block w-full mt-6 rounded-2xl py-3 font-extrabold bg-white text-slate-800 active:scale-95 transition"
          >
            יש! 🙌
          </button>
        </div>
      </div>
    </div>
  )
}
