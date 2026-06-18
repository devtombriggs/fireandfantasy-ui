import { Compass } from 'lucide-react'

export default function AdventureBanner() {
  return (
    <section
      className="relative py-28 px-6 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 60% 80% at 50% 50%, rgba(217,119,6,0.08) 0%, transparent 70%),
          #0F0F0F
        `,
      }}
    >
      {/* Decorative grid lines — old map feel */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(220,200,159,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(220,200,159,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Corner ornaments */}
      <span className="absolute top-6 left-8 font-heading text-ember/20 text-2xl select-none">✦</span>
      <span className="absolute top-6 right-8 font-heading text-ember/20 text-2xl select-none">✦</span>
      <span className="absolute bottom-6 left-8 font-heading text-ember/20 text-2xl select-none">✦</span>
      <span className="absolute bottom-6 right-8 font-heading text-ember/20 text-2xl select-none">✦</span>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <Compass size={48} className="mx-auto mb-6 text-ember/50" strokeWidth={1} />

        <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/60 mb-4">
          Lost Traveller
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-5 leading-tight">
          Unsure Where To Begin?
        </h2>
        <div className="w-16 h-px bg-ember/40 mx-auto mb-6" />
        <p className="font-body italic text-cream/50 mb-10 leading-relaxed">
          Let fate decide your next culinary adventure. One click, one world, one recipe.
        </p>

        <button className="font-ui text-sm tracking-widest uppercase px-10 py-4 border border-ember/50 text-cream hover:bg-ember hover:text-ink hover:border-ember transition-all duration-300 font-medium">
          Take Me Somewhere Unexpected
        </button>
      </div>
    </section>
  )
}
