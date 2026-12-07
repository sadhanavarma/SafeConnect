import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import AboutHero from '../components/about/AboutHero.jsx'
import MissionVisionSection from '../components/about/MissionVisionSection.jsx'
import WhySafeConnectSection from '../components/about/WhySafeConnectSection.jsx'
import CoreValuesSection from '../components/about/CoreValuesSection.jsx'
import QuoteSection from '../components/about/QuoteSection.jsx'
import AboutStatsStrip from '../components/about/AboutStatsStrip.jsx'

function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/60 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 w-full pb-3">
        <AboutHero />
        <MissionVisionSection />

        {/* Three-Column Layout: Why SafeConnect | Our Core Values | Quote Card */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 min-w-0">
            <WhySafeConnectSection />
          </div>
          <div className="lg:col-span-5 min-w-0">
            <CoreValuesSection />
          </div>
          <div className="lg:col-span-3 min-w-0">
            <QuoteSection />
          </div>
        </div>

        <AboutStatsStrip />
      </main>

      <Footer />
    </div>
  )
}

export default AboutPage
