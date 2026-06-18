import { Leaf } from 'lucide-react'

interface ForageCardProps {
  name: string
  season: string
  description: string
  uses: string[]
  gradient: string
}

export default function ForageCard({ name, season, description, uses, gradient }: ForageCardProps) {
  return (
    <div className="group bg-ink/10 border border-ink/20 overflow-hidden hover:border-forest/50 transition-colors duration-300">
      <div className="relative overflow-hidden" style={{ height: '160px' }}>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ background: gradient }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <span className="absolute top-3 right-3 flex items-center gap-1 font-ui text-xs tracking-wider text-cream/90 bg-forest/80 px-2 py-1">
          <Leaf size={10} />
          {season}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-semibold text-ink mb-2">{name}</h3>
        <p className="font-body text-sm text-ink/70 italic mb-3 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-1.5">
          {uses.map((use) => (
            <span key={use} className="font-ui text-xs px-2 py-0.5 bg-forest/20 text-forest border border-forest/30">
              {use}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
