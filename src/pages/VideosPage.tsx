import { Link } from 'react-router-dom'
import ParchmentSection from '@/components/ParchmentSection'
import FeaturedVideo from '@/components/FeaturedVideo'
import VideoCategoryCard from '@/components/VideoCategoryCard'
import VideoCard from '@/components/VideoCard'
import ComingSoonBanner from '@/components/ComingSoonBanner'
import Footer from '@/components/Footer'
import { featuredVideo, videoCategories, videos } from '@/data/videos'

export default function VideosPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pb-14 md:pb-20 pt-28 md:pt-32 px-6 md:px-8 min-h-[45vh] md:min-h-[55vh] overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 50% 100%, rgba(217,119,6,0.14) 0%, transparent 65%),
            radial-gradient(ellipse 30% 40% at 10% 80%, rgba(234,88,12,0.08) 0%, transparent 55%),
            #0F0F0F
          `,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-4">On Camera</p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-8xl font-black text-cream tracking-widest leading-none mb-5">
            Videos
          </h1>
          <div className="w-16 h-px bg-ember mb-5" />
          <p className="font-body italic text-cream/60 max-w-xl text-lg leading-relaxed mb-10">
            Watch fantasy recipes, foraged feasts and fire-cooked adventures come to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#featured"
              className="font-ui text-sm tracking-widest uppercase px-8 py-4 bg-ember text-ink font-semibold hover:bg-fire transition-colors duration-200 text-center"
            >
              Watch Latest
            </a>
            <Link
              to="/recipes"
              className="font-ui text-sm tracking-widest uppercase px-8 py-4 border border-ember/50 text-cream hover:border-ember hover:text-ember transition-colors duration-200 text-center"
            >
              Browse Recipes
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Featured video */}
      <div id="featured">
        <FeaturedVideo video={featuredVideo} />
      </div>

      {/* Video categories */}
      <ParchmentSection>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-ui text-xs tracking-[0.4em] uppercase text-ink/50 mb-3">Browse by Type</p>
            <h2 className="font-heading text-4xl font-bold text-ink mb-4">Video Categories</h2>
            <div className="w-16 h-px bg-ink/25 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {videoCategories.map((cat) => (
              <VideoCategoryCard key={cat.name} category={cat} />
            ))}
          </div>
        </div>
      </ParchmentSection>

      {/* Video grid */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-3">All Videos</p>
              <h2 className="font-heading text-4xl font-bold text-cream">
                {videos.length} Videos
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* Coming soon */}
      <ParchmentSection>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <ComingSoonBanner />
        </div>
      </ParchmentSection>

      <Footer />
    </>
  )
}
