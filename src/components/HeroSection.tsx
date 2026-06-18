export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 100%, rgba(217,119,6,0.18) 0%, transparent 70%),
          radial-gradient(ellipse 40% 30% at 30% 80%, rgba(234,88,12,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 40% 30% at 70% 80%, rgba(234,88,12,0.08) 0%, transparent 60%),
          #0F0F0F
        `,
      }}
    >
      {/* Atmospheric overlay lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(220,200,159,0.3) 2px,
            rgba(220,200,159,0.3) 3px
          )`,
          backgroundSize: '100% 60px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <p className="font-ui text-ember/80 tracking-[0.4em] uppercase text-sm mb-6">
          Est. in the Age of Fire
        </p>
        <h1 className="font-heading text-4xl sm:text-6xl lg:text-8xl font-black tracking-widest text-cream mb-6 leading-none">
          Fire <span className="text-ember">&</span> Fantasy
        </h1>
        <div className="w-24 h-px bg-ember mx-auto mb-8" />
        <p className="font-body text-xl md:text-2xl text-cream/80 italic leading-relaxed mb-4">
          Fantasy Foods. Foraged Feasts. Cooked Over Flame.
        </p>
        <p className="font-body text-cream/50 text-base mb-12 max-w-xl mx-auto">
          Recipes inspired by the greatest worlds ever written — cooked over fire, foraged from British woodlands.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#recipes"
            className="font-ui text-sm tracking-widest uppercase px-8 py-4 bg-ember text-ink font-semibold hover:bg-fire transition-colors duration-200"
          >
            Explore Recipes
          </a>
          <a
            href="#worlds"
            className="font-ui text-sm tracking-widest uppercase px-8 py-4 border border-ember/60 text-cream hover:border-ember hover:text-ember transition-colors duration-200"
          >
            Explore Worlds
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/30">
        <span className="font-ui text-xs tracking-widest uppercase">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="1" width="14" height="22" rx="7" />
          <circle cx="8" cy="7" r="2" fill="currentColor" className="animate-bounce" />
        </svg>
      </div>
    </section>
  )
}
