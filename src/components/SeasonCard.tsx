import type { SeasonGuide } from '@/data/foraging'

interface SeasonCardProps {
  guide: SeasonGuide
}

export default function SeasonCard({ guide }: SeasonCardProps) {
  const { season, description, ingredients, gradient, accent } = guide

  return (
    <div className="group overflow-hidden border border-ink/15 hover:border-ink/30 transition-colors duration-300">
      {/* Header band */}
      <div className="relative px-6 py-8" style={{ background: gradient }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink/60" />
        <div className="relative z-10">
          <p className="font-ui text-xs tracking-[0.4em] uppercase mb-1" style={{ color: accent }}>
            Season
          </p>
          <h3 className="font-heading text-3xl font-bold text-cream">{season}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="bg-ink/5 px-6 py-5">
        <p className="font-body text-sm italic text-ink/70 leading-relaxed mb-5">
          {description}
        </p>
        <ul className="space-y-2 mb-6">
          {ingredients.map((ing) => (
            <li key={ing} className="flex items-center gap-2 font-ui text-sm text-ink/80">
              <span style={{ color: accent }} className="text-xs">✦</span>
              {ing}
            </li>
          ))}
        </ul>
        <button
          className="font-ui text-xs tracking-widest uppercase px-4 py-2 border transition-colors duration-200"
          style={{ borderColor: accent, color: accent }}
        >
          Explore {season}
        </button>
      </div>
    </div>
  )
}
