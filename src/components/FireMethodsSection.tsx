const methods = [
  {
    name: 'Blackstone',
    description: 'Cast iron flat-top cooking over open flame. High heat, fast sear, intense crust.',
    icon: '▬',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
    accent: '#D97706',
  },
  {
    name: 'Campfire',
    description: 'The oldest method. Direct flame, tripod pots, and the slow magic of glowing embers.',
    icon: '⬟',
    gradient: 'linear-gradient(135deg, #2e1a0a 0%, #1f0f06 100%)',
    accent: '#EA580C',
  },
  {
    name: 'Charcoal',
    description: 'Sustained, even heat with subtle smokiness. The backbone of great grilling.',
    icon: '◈',
    gradient: 'linear-gradient(135deg, #1a1a14 0%, #0f0f0a 100%)',
    accent: '#C8B186',
  },
  {
    name: 'Smoker',
    description: 'Low and slow. Hardwood smoke transforms cuts over many hours into something ancient.',
    icon: '⬡',
    gradient: 'linear-gradient(135deg, #1a1208 0%, #0f0a04 100%)',
    accent: '#D97706',
  },
]

export default function FireMethodsSection() {
  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-3">
            The Craft of Flame
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-4">
            Fire Cooking Methods
          </h2>
          <div className="w-16 h-px bg-ember/40 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((method) => (
            <div
              key={method.name}
              className="group relative border border-cream/10 p-8 hover:border-ember/40 transition-colors duration-300 overflow-hidden"
              style={{ background: method.gradient }}
            >
              <div
                className="text-3xl mb-6 transition-transform duration-300 group-hover:scale-110 inline-block"
                style={{ color: method.accent }}
              >
                {method.icon}
              </div>
              <h3 className="font-heading text-xl font-bold text-cream mb-3">{method.name}</h3>
              <p className="font-body text-sm text-cream/60 italic leading-relaxed">{method.description}</p>
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ backgroundColor: method.accent }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
