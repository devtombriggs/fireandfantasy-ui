import { Link } from 'react-router-dom'
import RecipeCard from './RecipeCard'
import { recipes } from '@/data/recipes'

export default function LatestRecipesSection() {
  const latest = recipes.slice(0, 6)

  return (
    <section id="recipes" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-3">
              From the Cookbook
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream">
              Latest Recipes
            </h2>
          </div>
          <Link
            to="/recipes"
            className="hidden md:block font-ui text-xs tracking-widest uppercase text-ember hover:text-fire transition-colors border-b border-ember/40 pb-0.5"
          >
            View All Recipes
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latest.map((recipe) => (
            <RecipeCard key={recipe.id} {...recipe} />
          ))}
        </div>
      </div>
    </section>
  )
}
