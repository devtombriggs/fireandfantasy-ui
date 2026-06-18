import type { VideoCategoryInfo } from '@/data/videos'

interface VideoCategoryCardProps {
  category: VideoCategoryInfo
}

export default function VideoCategoryCard({ category }: VideoCategoryCardProps) {
  const { name, description, videoCount, Icon } = category

  return (
    <div className="group bg-ink/8 border border-ink/15 p-6 cursor-pointer hover:border-ember/40 hover:-translate-y-1 transition-all duration-300">
      <div className="w-10 h-10 flex items-center justify-center border border-ink/20 group-hover:border-ember/50 mb-4 transition-colors duration-300">
        <Icon size={18} className="text-ink/60 group-hover:text-ember transition-colors duration-300" />
      </div>
      <h3 className="font-heading text-base font-bold text-ink mb-2">{name}</h3>
      <p className="font-body text-sm italic text-ink/60 leading-relaxed mb-4">{description}</p>
      <span className="font-ui text-xs text-ink/40">{videoCount} videos</span>
    </div>
  )
}
