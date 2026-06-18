import { Link } from 'react-router-dom'
import WorldCard from './WorldCard'
import { worlds } from '@/data/worlds'

export default function WorldsSection() {
  return (
    <section
      id="worlds"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #DCC89F 0%, #C8B186 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ink/50 mb-3">
            Choose Your Universe
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ink mb-4">
            Explore Worlds
          </h2>
          <div className="w-16 h-px bg-ink/30 mx-auto mb-6" />
          <Link
            to="/worlds"
            className="font-ui text-xs tracking-widest uppercase text-ink/60 hover:text-ember transition-colors border-b border-ink/20 pb-0.5"
          >
            View All Worlds
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {worlds.map((world) => (
            <WorldCard key={world.id} world={world} compact />
          ))}
        </div>
      </div>
    </section>
  )
}
