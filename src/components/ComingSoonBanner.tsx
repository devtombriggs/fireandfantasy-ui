import { Video } from 'lucide-react'

export default function ComingSoonBanner() {
  return (
    <div className="max-w-2xl mx-auto text-center py-4">
      <div className="inline-flex items-center justify-center w-16 h-16 border border-ink/20 mb-6">
        <Video size={28} className="text-ink/40" />
      </div>
      <h2 className="font-heading text-3xl font-bold text-ink mb-4">
        Videos Coming Soon
      </h2>
      <div className="w-12 h-px bg-ink/25 mx-auto mb-5" />
      <p className="font-body italic text-ink/60 leading-relaxed mb-8">
        Until then, explore the recipes and worlds behind each dish. New videos will appear here as they are filmed.
      </p>

      {/* Newsletter CTA */}
      <div className="bg-ink/8 border border-ink/15 p-6">
        <p className="font-heading text-base font-semibold text-ink mb-4">
          Get notified when we go live
        </p>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 bg-white/60 border border-ink/20 px-4 py-2.5 font-ui text-sm text-ink placeholder-ink/40 outline-none focus:border-ember/50 transition-colors duration-200"
          />
          <button className="font-ui text-xs tracking-widest uppercase px-5 py-2.5 bg-ember text-ink font-semibold hover:bg-fire transition-colors duration-200 flex-shrink-0">
            Notify Me
          </button>
        </div>
      </div>
    </div>
  )
}
