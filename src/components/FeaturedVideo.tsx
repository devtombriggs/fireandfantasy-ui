import { Play, Clock, Tag } from 'lucide-react'
import type { Video } from '@/data/videos'

interface FeaturedVideoProps {
  video: Video
}

export default function FeaturedVideo({ video }: FeaturedVideoProps) {
  const { title, description, runtime, category, gradient } = video

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-3">Now Playing</p>
          <div className="w-16 h-px bg-ember/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 border border-cream/10">
          {/* Thumbnail — takes 3 of 5 cols */}
          <div
            className="relative lg:col-span-3 min-h-72 cursor-pointer group/play"
            style={{ background: gradient }}
          >
            <div className="absolute inset-0 bg-ink/40 group-hover/play:bg-ink/20 transition-colors duration-300" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-cream/60 flex items-center justify-center group-hover/play:border-ember group-hover/play:scale-110 transition-all duration-300">
                <Play size={28} className="text-cream/80 group-hover/play:text-ember transition-colors duration-300 ml-1" fill="currentColor" />
              </div>
            </div>

            {/* Runtime badge */}
            <div className="absolute bottom-4 right-4 bg-ink/80 px-2 py-1 font-ui text-xs text-cream/80">
              {runtime}
            </div>
          </div>

          {/* Info — takes 2 of 5 cols */}
          <div className="lg:col-span-2 bg-surface p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Tag size={11} className="text-ember/60" />
              <span className="font-ui text-xs tracking-widest uppercase text-ember/70">{category}</span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-cream mb-4 leading-snug">{title}</h2>
            {description && (
              <p className="font-body italic text-cream/55 leading-relaxed mb-6 text-sm">{description}</p>
            )}
            <div className="flex items-center gap-2 font-ui text-xs text-cream/40 mb-8">
              <Clock size={12} />
              {runtime}
            </div>
            <button className="font-ui text-sm tracking-widest uppercase px-6 py-3 self-start bg-ember text-ink font-semibold hover:bg-fire transition-colors duration-200 flex items-center gap-2">
              <Play size={14} fill="currentColor" />
              Watch Video
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
