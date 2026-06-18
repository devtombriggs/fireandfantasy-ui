import { Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredForageRecipe } from '@/data/foraging'

export default function FeaturedForageRecipe() {
  const { title, description, ingredients, cookTime, gradient } = featuredForageRecipe

  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-forest mb-3">Featured Recipe</p>
          <div className="w-16 h-px bg-forest/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-cream/10">
          {/* Image */}
          <div className="relative min-h-80" style={{ background: gradient }}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface/50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-heading text-9xl font-black opacity-5 text-cream select-none">✦</span>
            </div>
            <div className="absolute bottom-6 left-6">
              <span className="font-ui text-xs tracking-widest uppercase px-3 py-1.5 bg-forest text-cream">
                Foraged Ingredient
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="bg-background p-10 flex flex-col justify-center">
            <h2 className="font-heading text-3xl font-bold text-cream mb-4 leading-tight">{title}</h2>
            <p className="font-body italic text-cream/60 leading-relaxed mb-6">{description}</p>

            <div className="mb-6">
              <p className="font-ui text-xs tracking-[0.3em] uppercase text-cream/30 mb-3">
                Key Ingredients
              </p>
              <div className="flex flex-wrap gap-2">
                {ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="font-ui text-xs px-3 py-1 border border-forest/30 text-forest"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 font-ui text-sm text-cream/50 mb-8">
              <Clock size={14} />
              {cookTime}
            </div>

            <Link
              to="/recipes"
              className="font-ui text-sm tracking-widest uppercase px-6 py-3 self-start bg-forest text-cream hover:bg-forest/80 transition-colors duration-200 font-medium"
            >
              View Recipe
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
