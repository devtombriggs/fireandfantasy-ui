import { Link } from 'react-router-dom'
import ParchmentSection from '@/components/ParchmentSection'
import SeasonCard from '@/components/SeasonCard'
import IngredientCard from '@/components/IngredientCard'
import SafetyNotice from '@/components/SafetyNotice'
import FeaturedForageRecipe from '@/components/FeaturedForageRecipe'
import Footer from '@/components/Footer'
import { seasonGuides, ingredients } from '@/data/foraging'

export default function ForagingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pb-14 md:pb-20 pt-28 md:pt-32 px-6 md:px-8 min-h-[45vh] md:min-h-[55vh] overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 30% 100%, rgba(63,94,58,0.20) 0%, transparent 60%),
            radial-gradient(ellipse 50% 50% at 80% 90%, rgba(63,94,58,0.10) 0%, transparent 55%),
            radial-gradient(ellipse 40% 40% at 50% 60%, rgba(217,119,6,0.06) 0%, transparent 60%),
            #0F0F0F
          `,
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(63,94,58,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(63,94,58,1) 1px, transparent 1px)
            `,
            backgroundSize: '70px 70px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-forest mb-4">From the Woodland</p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-8xl font-black text-cream tracking-widest leading-none mb-5">
            Foraging
          </h1>
          <div className="w-16 h-px bg-forest mb-5" />
          <p className="font-body italic text-cream/60 max-w-xl text-lg leading-relaxed mb-10">
            Seasonal wild ingredients for fantasy feasts, medieval cooking and fire-side recipes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#seasonal"
              className="font-ui text-sm tracking-widest uppercase px-8 py-4 bg-forest text-cream font-semibold hover:bg-forest/80 transition-colors duration-200 text-center"
            >
              View Seasonal Guide
            </a>
            <Link
              to="/recipes"
              className="font-ui text-sm tracking-widest uppercase px-8 py-4 border border-forest/50 text-cream hover:border-forest hover:text-forest transition-colors duration-200 text-center"
            >
              Explore Recipes
            </Link>
            <a
              href="#seasonal"
              className="font-ui text-sm tracking-widest uppercase px-8 py-4 border border-cream/20 text-cream/60 hover:border-cream/40 hover:text-cream transition-colors duration-200 text-center"
            >
              Seasonal Calendar
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Seasonal calendar */}
      <ParchmentSection>
        <div id="seasonal" className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-ui text-xs tracking-[0.4em] uppercase text-ink/50 mb-3">What's in Season</p>
            <h2 className="font-heading text-4xl font-bold text-ink mb-4">Seasonal Calendar</h2>
            <div className="w-16 h-px bg-ink/25 mx-auto mb-6" />
            <SafetyNotice />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonGuides.map((guide) => (
              <SeasonCard key={guide.season} guide={guide} />
            ))}
          </div>
        </div>
      </ParchmentSection>

      {/* Ingredient grid */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-ui text-xs tracking-[0.4em] uppercase text-forest mb-3">The Field Guide</p>
              <h2 className="font-heading text-4xl font-bold text-cream">Wild Ingredients</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ingredients.map((ingredient) => (
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured foraged recipe */}
      <FeaturedForageRecipe />

      <Footer />
    </>
  )
}
