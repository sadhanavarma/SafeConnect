import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import HeroSection from '../components/HeroSection.jsx'
import FeatureCards from '../components/FeatureCards.jsx'
import StatsSection from '../components/StatsSection.jsx'
import LearningPreviewSection from '../components/LearningPreviewSection.jsx'
import SupportPreviewSection from '../components/SupportPreviewSection.jsx'
import AboutHowItWorksSection from '../components/AboutHowItWorksSection.jsx'
import BottomBanner from '../components/BottomBanner.jsx'
import Footer from '../components/Footer.jsx'

function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      const target = document.getElementById(targetId)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.hash])

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/60 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 w-full">
        <HeroSection />
        <FeatureCards />
        <StatsSection />

        {/* Dual Preview Grid matching reference layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 min-w-0">
            <LearningPreviewSection />
          </div>
          <div className="lg:col-span-5 min-w-0">
            <SupportPreviewSection />
          </div>
        </div>

        <AboutHowItWorksSection />
        <BottomBanner />
      </main>

      <Footer />
    </div>
  )
}

export default HomePage
