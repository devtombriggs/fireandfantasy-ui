import { Link } from 'react-router-dom'
import { recipes } from '@/data/recipes'
import type { World } from '@/data/worlds'
import { Clock } from 'lucide-react'

interface FeaturedWorldProps {
  world: World
}

export default function FeaturedWorld({ world }: FeaturedWorldProps) {
  const { name, description, recipeCount, gradient, accent, Icon } = world

  const featuredRecipes = recipes
    .filter((r) => r.world === name)
    .slice(0, 3)

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-3">
            Featured World
          </p>
          <div className="w-16 h-px bg-ember/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-cream/10">
          {/* Cinematic image panel */}
          <div className="relative min-h-80" style={{ background: gradient }}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon size={96} style={{ color: accent, opacity: 0.12 }} />
            </div>
            <div className="absolute bottom-8 left-8">
              <span
                className="font-ui text-xs tracking-widest uppercase px-3 py-1.5 font-semibold"
                style={{ backgroundColor: accent, color: '#0F0F0F' }}
              >
                {recipeCount} Recipes
              </span>
            </div>
          </div>

          {/* Content panel */}
          <div className="bg-surface p-10 flex flex-col justify-center">
            <h2 className="font-heading text-4xl font-bold text-cream mb-4 leading-tight">
              {name}
            </h2>
            <p className="font-body italic text-cream/60 leading-relaxed mb-8 text-lg">
              {description}
            </p>

            {/* Featured recipes */}
            {featuredRecipes.length > 0 && (
              <div className="mb-8">
                <p className="font-ui text-xs tracking-[0.3em] uppercase text-cream/30 mb-4">
                  Featured Recipes
                </p>
                <ul className="space-y-3">
                  {featuredRecipes.map((r) => (
                    <li key={r.id} className="flex items-center gap-3 group/item cursor-pointer">
                      <div className="w-10 h-10 flex-shrink-0 rounded-sm" style={{ background: r.gradient }} />
                      <div className="flex-1 min-w-0">
                        <p className="font-heading text-sm text-cream group-hover/item:text-ember transition-colors duration-200 truncate">
                          {r.title}
                        </p>
                        <p className="flex items-center gap-1 font-ui text-xs text-cream/40 mt-0.5">
                          <Clock size={10} />
                          {r.cookTime}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Link
              to="/recipes"
              className="inline-flex items-center font-ui text-sm tracking-widest uppercase px-6 py-3 self-start transition-colors duration-200 font-semibold"
              style={{ backgroundColor: accent, color: '#0F0F0F' }}
            >
              Explore World
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
