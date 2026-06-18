const stats = [
  { value: '6', label: 'Worlds Available' },
  { value: '134', label: 'Recipes Available' },
  { value: '95', label: 'Fantasy Recipes' },
  { value: '39', label: 'Historical Recipes' },
]

export default function WorldStats() {
  return (
    <section className="py-24 px-6 bg-surface border-y border-cream/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-cream/10">
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-surface px-8 py-12 text-center relative">
              {/* Decorative corner marks */}
              <span className="absolute top-4 left-4 text-ember/20 font-heading text-xs">✦</span>
              <span className="absolute top-4 right-4 text-ember/20 font-heading text-xs">✦</span>

              <p className="font-heading text-6xl md:text-7xl font-black text-ember mb-3 leading-none">
                {value}
              </p>
              <div className="w-8 h-px bg-ember/40 mx-auto mb-3" />
              <p className="font-ui text-xs tracking-[0.25em] uppercase text-cream/50">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
