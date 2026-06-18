import { Search, X } from 'lucide-react'

const worlds = ['Lord of the Rings', 'RuneScape', 'Skyrim', 'The Witcher', 'Star Wars', 'World of Warcraft']
const categories = ['Main Courses', 'Sides', 'Breads', 'Desserts', 'Drinks', 'Snacks']
const cookTimes = ['Under 30 minutes', '30-60 minutes', '1-2 hours', '2+ hours']
const difficulties = ['Easy', 'Medium', 'Hard']

export interface Filters {
  search: string
  worlds: string[]
  categories: string[]
  cookTime: string[]
  difficulty: string[]
}

interface FilterPanelProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

function toggle(arr: string[], value: string) {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
}

function CheckGroup({
  label,
  options,
  selected,
  onToggle,
  accentColour,
}: {
  label: string
  options: string[]
  selected: string[]
  onToggle: (v: string) => void
  accentColour?: string
}) {
  return (
    <div className="mb-6">
      <h3 className="font-ui text-xs tracking-[0.3em] uppercase text-cream/40 mb-3">{label}</h3>
      <ul className="space-y-2 list-none p-0 m-0">
        {options.map((opt) => {
          const checked = selected.includes(opt)
          return (
            <li key={opt}>
              <label className="flex items-center gap-2.5 cursor-pointer group/check">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(opt)}
                  className="sr-only"
                />
                <span
                  className="w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-colors duration-150"
                  style={{
                    borderColor: checked ? (accentColour ?? '#D97706') : 'rgba(245,235,215,0.2)',
                    backgroundColor: checked ? (accentColour ?? '#D97706') : 'transparent',
                  }}
                >
                  {checked && (
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3l2 2 4-4" stroke="#0F0F0F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="font-ui text-sm text-cream/60 group-hover/check:text-cream transition-colors duration-150">
                  {opt}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function FilterPanel({ filters, onChange }: FilterPanelProps) {
  const hasActiveFilters =
    filters.search ||
    filters.worlds.length ||
    filters.categories.length ||
    filters.cookTime.length ||
    filters.difficulty.length

  const clear = () =>
    onChange({ search: '', worlds: [], categories: [], cookTime: [], difficulty: [] })

  return (
    <aside className="bg-surface border border-cream/10 p-6 h-fit sticky top-20">
      {/* Search */}
      <div className="relative mb-6">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
        <input
          type="text"
          placeholder="Search recipes..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full bg-background border border-cream/15 pl-9 pr-3 py-2.5 font-ui text-sm text-cream placeholder-cream/30 outline-none focus:border-ember/50 transition-colors duration-200"
        />
      </div>

      <CheckGroup
        label="Worlds"
        options={worlds}
        selected={filters.worlds}
        onToggle={(v) => onChange({ ...filters, worlds: toggle(filters.worlds, v) })}
      />
      <CheckGroup
        label="Categories"
        options={categories}
        selected={filters.categories}
        onToggle={(v) => onChange({ ...filters, categories: toggle(filters.categories, v) })}
      />
      <CheckGroup
        label="Cook Time"
        options={cookTimes}
        selected={filters.cookTime}
        onToggle={(v) => onChange({ ...filters, cookTime: toggle(filters.cookTime, v) })}
      />
      <CheckGroup
        label="Difficulty"
        options={difficulties}
        selected={filters.difficulty}
        onToggle={(v) => onChange({ ...filters, difficulty: toggle(filters.difficulty, v) })}
        accentColour="#EA580C"
      />

      {hasActiveFilters && (
        <button
          onClick={clear}
          className="w-full flex items-center justify-center gap-2 font-ui text-xs tracking-widest uppercase py-2.5 border border-cream/20 text-cream/50 hover:border-ember/40 hover:text-ember transition-colors duration-200 mt-2"
        >
          <X size={12} />
          Clear Filters
        </button>
      )}
    </aside>
  )
}
