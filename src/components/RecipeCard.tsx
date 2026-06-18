import { Clock, ChefHat, Bookmark } from 'lucide-react'
import type { Recipe } from '@/data/recipes'

const difficultyColour: Record<string, string> = {
  Easy: '#3F5E3A',
  Medium: '#D97706',
  Hard: '#EA580C',
}

export default function RecipeCard({ title, world, cookTime, difficulty, gradient }: Recipe) {
  return (
    <article className="group relative overflow-hidden rounded-lg cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(217,119,6,0.25)]">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '220px' }}>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ background: gradient }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

        {/* Bookmark */}
        <button
          className="absolute top-3 right-3 p-1.5 rounded text-cream/50 hover:text-ember transition-colors duration-200 bg-ink/40 hover:bg-ink/60"
          aria-label="Save recipe"
        >
          <Bookmark size={14} />
        </button>

        {/* World tag */}
        <span className="absolute top-3 left-3 font-ui text-xs tracking-wider uppercase px-2 py-1 bg-ink/60 text-parchment">
          {world}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 bg-surface border border-cream/10 group-hover:border-ember/30 transition-colors duration-300 rounded-b-lg">
        <h3 className="font-heading text-base font-semibold text-cream mb-3 leading-snug group-hover:text-ember transition-colors duration-200">
          {title}
        </h3>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-ui text-xs text-cream/50">
            <Clock size={11} />
            {cookTime}
          </span>
          <span className="flex items-center gap-1.5 font-ui text-xs" style={{ color: difficultyColour[difficulty] }}>
            <ChefHat size={11} />
            {difficulty}
          </span>
        </div>
      </div>
    </article>
  )
}
