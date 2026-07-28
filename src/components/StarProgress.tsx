interface Props {
  totalStars: number
}

export default function StarProgress({ totalStars }: Props) {
  const inBlock = totalStars % 10
  const pct = (inBlock / 10) * 100
  const nextAt = Math.floor(totalStars / 10) * 10 + 10

  return (
    <div className="w-full max-w-md mx-auto bg-white/80 rounded-2xl px-5 py-4 shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="font-extrabold text-amber-600 text-lg">⭐ {totalStars} כוכבים</span>
        <span className="text-sm text-slate-500 font-semibold">עוד {nextAt - totalStars} לדמות הבאה</span>
      </div>
      <div className="h-4 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-l from-amber-400 to-pink-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
