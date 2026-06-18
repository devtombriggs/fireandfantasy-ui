import HeroSection from '@/components/HeroSection'
import WorldsSection from '@/components/WorldsSection'
import LatestRecipesSection from '@/components/LatestRecipesSection'
import ForagedSection from '@/components/ForagedSection'
import FireMethodsSection from '@/components/FireMethodsSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <WorldsSection />
        <LatestRecipesSection />
        <ForagedSection />
        <FireMethodsSection />
      </main>
      <Footer />
    </>
  )
}
