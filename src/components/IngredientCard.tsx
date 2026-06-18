import { Leaf, MapPin, AlertTriangle } from 'lucide-react'
import type { ForagingIngredient } from '@/data/foraging'

const seasonColour: Record<string, string> = {
  Spring: '#3F5E3A',
  Summer: '#D97706',
  Autumn: '#EA580C',
  Winter: '#C8B186',
}

interface IngredientCardProps {
  ingredient: ForagingIngredient
}

export default function IngredientCard({ ingredient }: IngredientCardProps) {
  const { name, season, locationType, safetyNote, gradient, relatedRecipeCount } = ingredient
  const accent = seasonColour[season]

  return (
    <article className="group bg-surface border border-cream/10 overflow-hidden hover:border-ember/30 transition-colors duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(217,119,6,0.15)] transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '160px' }}>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ background: gradient }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <Leaf size={10} style={{ color: accent }} />
          <span className="font-ui text-xs tracking-wider uppercase" style={{ color: accent }}>
            {season}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-heading text-base font-semibold text-cream leading-snug">{name}</h3>
          <span className="font-ui text-xs text-cream/40 flex-shrink-0">{relatedRecipeCount} recipes</span>
        </div>
        <div className="flex items-center gap-1.5 font-ui text-xs text-cream/50 mb-3">
          <MapPin size={10} />
          {locationType}
        </div>
        <div className="flex items-start gap-1.5 bg-amber-950/30 border border-amber-800/20 p-2.5 rounded-sm">
          <AlertTriangle size={11} className="text-ember/60 flex-shrink-0 mt-0.5" />
          <p className="font-ui text-xs text-cream/50 leading-relaxed">{safetyNote}</p>
        </div>
      </div>
    </article>
  )
}
