import { Link } from 'react-router-dom'
import WorldCard from '@/components/WorldCard'
import FeaturedWorld from '@/components/FeaturedWorld'
import WorldStats from '@/components/WorldStats'
import ParchmentSection from '@/components/ParchmentSection'
import RecipeCard from '@/components/RecipeCard'
import AdventureBanner from '@/components/AdventureBanner'
import Footer from '@/components/Footer'
import { worlds, featuredWorld } from '@/data/worlds'
import { recipes } from '@/data/recipes'

const popularRecipes = recipes.filter((r) =>
  ['Lembas Bread', 'RuneScape Lobster', 'Skyrim Beef Stew', 'Honey Cakes', 'Butterbeer', 'Blue Milk Pie'].includes(r.title)
)

export default function WorldsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pb-14 md:pb-20 pt-28 md:pt-32 px-6 md:px-8 min-h-[45vh] md:min-h-[55vh] overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 100%, rgba(217,119,6,0.12) 0%, transparent 65%),
            radial-gradient(ellipse 30% 40% at 15% 80%, rgba(63,94,58,0.15) 0%, transparent 60%),
            radial-gradient(ellipse 30% 40% at 85% 80%, rgba(63,94,58,0.10) 0%, transparent 60%),
            #0F0F0F
          `,
        }}
      >
        {/* Map grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(220,200,159,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(220,200,159,1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-4">
            Choose Your Realm
          </p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-8xl font-black text-cream tracking-widest leading-none mb-5">
            Explore the Worlds
          </h1>
          <div className="w-16 h-px bg-ember mb-5" />
          <p className="font-body italic text-cream/60 max-w-xl text-lg leading-relaxed mb-10">
            Discover recipes inspired by legendary realms, forgotten kingdoms and distant galaxies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/recipes"
              className="font-ui text-sm tracking-widest uppercase px-8 py-4 bg-ember text-ink font-semibold hover:bg-fire transition-colors duration-200 inline-block text-center"
            >
              View All Recipes
            </Link>
            <button className="font-ui text-sm tracking-widest uppercase px-8 py-4 border border-ember/60 text-cream hover:border-ember hover:text-ember transition-colors duration-200">
              Random Adventure
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* World grid */}
      <ParchmentSection>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-ui text-xs tracking-[0.4em] uppercase text-ink/50 mb-3">
              Six Worlds Await
            </p>
            <h2 className="font-heading text-4xl font-bold text-ink mb-4">
              Choose Your Adventure
            </h2>
            <div className="w-16 h-px bg-ink/25 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {worlds.map((world) => (
              <WorldCard key={world.id} world={world} />
            ))}
          </div>
        </div>
      </ParchmentSection>

      {/* Featured world */}
      <FeaturedWorld world={featuredWorld} />

      {/* Stats */}
      <WorldStats />

      {/* Popular recipes */}
      <ParchmentSection>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-ui text-xs tracking-[0.4em] uppercase text-ink/50 mb-3">
              Across All Realms
            </p>
            <h2 className="font-heading text-4xl font-bold text-ink mb-4">
              Popular Recipes
            </h2>
            <div className="w-16 h-px bg-ink/25 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {popularRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} {...recipe} />
            ))}
          </div>
        </div>
      </ParchmentSection>

      {/* Adventure banner */}
      <AdventureBanner />

      <Footer />
    </>
  )
}
