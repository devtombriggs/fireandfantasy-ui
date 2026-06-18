import { useState, useMemo, useEffect } from 'react'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import FilterPanel, { type Filters } from '@/components/FilterPanel'
import ParchmentSection from '@/components/ParchmentSection'
import RecipeCard from '@/components/RecipeCard'
import Footer from '@/components/Footer'
import { recipes } from '@/data/recipes'

type SortOption = 'Newest' | 'Most Popular' | 'Quickest' | 'Alphabetical'

const RECIPES_PER_PAGE = 8

function cookTimeMatches(minutes: number, filter: string): boolean {
  if (filter === 'Under 30 minutes') return minutes < 30
  if (filter === '30-60 minutes') return minutes >= 30 && minutes <= 60
  if (filter === '1-2 hours') return minutes > 60 && minutes <= 120
  if (filter === '2+ hours') return minutes > 120
  return true
}

export default function RecipesPage() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    worlds: [],
    categories: [],
    cookTime: [],
    difficulty: [],
  })
  useEffect(() => {
    fetch('http://localhost:8080/api/recipes')
      .then((res) => res.json())
      .then((data) => console.log('[API] /api/recipes →', data))
      .catch((err) => console.error('[API] /api/recipes failed:', err))
  }, [])

  const [sort, setSort] = useState<SortOption>('Newest')
  const [page, setPage] = useState(1)
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const activeFilterCount =
    filters.worlds.length + filters.categories.length + filters.cookTime.length + filters.difficulty.length + (filters.search ? 1 : 0)

  const filtered = useMemo(() => {
    let result = recipes.filter((r) => {
      if (filters.search && !r.title.toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.worlds.length && !filters.worlds.includes(r.world)) return false
      if (filters.categories.length && !filters.categories.includes(r.category)) return false
      if (filters.cookTime.length && !filters.cookTime.some((t) => cookTimeMatches(r.cookTimeMinutes, t))) return false
      if (filters.difficulty.length && !filters.difficulty.includes(r.difficulty)) return false
      return true
    })

    if (sort === 'Quickest') result = [...result].sort((a, b) => a.cookTimeMinutes - b.cookTimeMinutes)
    if (sort === 'Alphabetical') result = [...result].sort((a, b) => a.title.localeCompare(b.title))

    return result
  }, [filters, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / RECIPES_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * RECIPES_PER_PAGE, currentPage * RECIPES_PER_PAGE)

  function handleFiltersChange(next: Filters) {
    setFilters(next)
    setPage(1)
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pb-14 md:pb-20 pt-28 md:pt-32 px-6 md:px-8 min-h-[45vh] md:min-h-[50vh]"
        style={{
          background: `
            radial-gradient(ellipse 70% 80% at 20% 100%, rgba(217,119,6,0.15) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 80% 90%, rgba(234,88,12,0.10) 0%, transparent 60%),
            #0F0F0F
          `,
        }}
      >
        <div className="max-w-7xl mx-auto w-full">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-4">The Cookbook</p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-8xl font-black text-cream tracking-widest leading-none mb-5">
            Recipes
          </h1>
          <div className="w-16 h-px bg-ember mb-5" />
          <p className="font-body italic text-cream/60 max-w-xl text-lg leading-relaxed">
            Drawn from fantasy worlds, medieval history, seasonal foraging, and the ancient craft of open-fire cooking.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Parchment content area */}
      <ParchmentSection>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          {/* Mobile filter toggle */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setShowMobileFilters((prev) => !prev)}
              className="flex items-center gap-2 font-ui text-sm tracking-widest uppercase px-4 py-2.5 border border-ink/25 text-ink hover:border-ember/50 hover:text-ember transition-colors duration-200"
            >
              {showMobileFilters ? <X size={14} /> : <SlidersHorizontal size={14} />}
              {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
              {activeFilterCount > 0 && !showMobileFilters && (
                <span className="ml-1 w-5 h-5 rounded-full bg-ember text-ink text-xs flex items-center justify-center font-semibold">
                  {activeFilterCount}
                </span>
              )}
            </button>
            {showMobileFilters && (
              <div className="mt-4">
                <FilterPanel filters={filters} onChange={handleFiltersChange} />
              </div>
            )}
          </div>

          <div className="flex gap-8 items-start">
            {/* Filter panel — desktop only */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <FilterPanel filters={filters} onChange={handleFiltersChange} />
            </div>

            {/* Recipe area */}
            <div className="flex-1 min-w-0">
              {/* Results bar */}
              <div className="flex items-center justify-between mb-6 gap-4">
                <h2 className="font-heading text-2xl font-bold text-ink">
                  {filtered.length} Recipe{filtered.length !== 1 ? 's' : ''} Found
                </h2>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => { setSort(e.target.value as SortOption); setPage(1) }}
                    className="appearance-none bg-ink/10 border border-ink/20 text-ink font-ui text-sm pl-3 pr-8 py-2 outline-none focus:border-ember/50 cursor-pointer hover:border-ink/40 transition-colors duration-200"
                  >
                    {(['Newest', 'Most Popular', 'Quickest', 'Alphabetical'] as SortOption[]).map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink/50 pointer-events-none" />
                </div>
              </div>

              {/* Grid */}
              {paginated.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
                  {paginated.map((recipe) => (
                    <RecipeCard key={recipe.id} {...recipe} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="font-heading text-xl text-ink/50">No recipes found.</p>
                  <p className="font-body italic text-ink/40 text-sm mt-2">Try adjusting your filters.</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className="w-9 h-9 font-ui text-sm border transition-colors duration-200"
                      style={{
                        borderColor: p === currentPage ? '#D97706' : 'rgba(42,36,26,0.2)',
                        backgroundColor: p === currentPage ? '#D97706' : 'transparent',
                        color: p === currentPage ? '#2A241A' : 'rgba(42,36,26,0.6)',
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </ParchmentSection>

      <Footer />
    </>
  )
}
