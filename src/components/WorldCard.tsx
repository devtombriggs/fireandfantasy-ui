import type { World } from '@/data/worlds'

interface WorldCardProps {
  world: World
  compact?: boolean
}

export default function WorldCard({ world, compact = false }: WorldCardProps) {
  const { name, description, recipeCount, gradient, accent, Icon } = world

  return (
    <article className="group flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(217,119,6,0.2)] rounded-sm overflow-hidden">
      {/* Image area — aspect ratio scales with card width so all cards stay proportional */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ aspectRatio: compact ? '4/3' : '3/4' }}
      >
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ background: gradient }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent transition-opacity duration-300 group-hover:opacity-70" />
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-ember/60 transition-colors duration-300" />

        <div className="absolute inset-0 flex items-center justify-center">
          <Icon
            size={compact ? 32 : 48}
            className="transition-opacity duration-300 group-hover:opacity-30"
            style={{ color: accent, opacity: 0.25 }}
          />
        </div>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span
            className="font-ui text-xs tracking-widest uppercase px-5 py-2 font-semibold"
            style={{ backgroundColor: accent, color: '#0F0F0F' }}
          >
            Enter World
          </span>
        </div>
      </div>

      {/* Text area — fixed height for compact so all cards in the grid match */}
      <div
        className={`bg-surface border-x border-b border-cream/10 group-hover:border-ember/30 transition-colors duration-300 p-4 rounded-b-sm flex flex-col justify-between ${compact ? 'h-16' : 'p-5'}`}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className={`font-heading font-bold text-cream group-hover:text-ember transition-colors duration-200 leading-tight ${compact ? 'text-sm line-clamp-2' : 'text-lg leading-snug mb-2'}`}>
            {name}
          </h3>
          <span className="font-ui text-xs text-cream/40 flex-shrink-0">{recipeCount}</span>
        </div>
        {!compact && (
          <p className="font-body text-sm italic text-cream/55 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </article>
  )
}
