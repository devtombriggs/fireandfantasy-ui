import { Play, Clock, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Video } from '@/data/videos'

interface VideoCardProps {
  video: Video
}

export default function VideoCard({ video }: VideoCardProps) {
  const { title, category, runtime, gradient, relatedRecipeSlug } = video

  return (
    <article className="group bg-surface border border-cream/10 overflow-hidden hover:border-ember/30 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(217,119,6,0.15)] transition-all duration-300 cursor-pointer">
      {/* Thumbnail */}
      <div className="relative overflow-hidden" style={{ height: '180px' }}>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ background: gradient }}
        />
        <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/20 transition-colors duration-300" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border border-cream/50 flex items-center justify-center group-hover:border-ember group-hover:scale-110 transition-all duration-300">
            <Play size={16} className="text-cream/70 group-hover:text-ember transition-colors duration-300 ml-0.5" fill="currentColor" />
          </div>
        </div>

        {/* Runtime */}
        <div className="absolute bottom-3 right-3 bg-ink/80 px-2 py-0.5 flex items-center gap-1">
          <Clock size={10} className="text-cream/60" />
          <span className="font-ui text-xs text-cream/80">{runtime}</span>
        </div>

        {/* Category */}
        <span className="absolute top-3 left-3 font-ui text-xs tracking-wider uppercase px-2 py-1 bg-ink/70 text-cream/80">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-heading text-sm font-semibold text-cream mb-3 leading-snug group-hover:text-ember transition-colors duration-200">
          {title}
        </h3>
        {relatedRecipeSlug && (
          <Link
            to="/recipes"
            className="inline-flex items-center gap-1 font-ui text-xs text-ember/60 hover:text-ember transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={10} />
            View Recipe
          </Link>
        )}
      </div>
    </article>
  )
}
