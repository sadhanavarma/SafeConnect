import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ResourcesHero from '../components/resources/ResourcesHero.jsx'
import QuickAccessBar from '../components/resources/QuickAccessBar.jsx'
import StickyQuickNav from '../components/resources/StickyQuickNav.jsx'
import TopicsGridSection from '../components/resources/TopicsGridSection.jsx'
import FeaturedModulesSection from '../components/resources/FeaturedModulesSection.jsx'
import QuickGuidesAndHelplinesSection from '../components/resources/QuickGuidesAndHelplinesSection.jsx'
import ArticlesAndDownloadsSection from '../components/resources/ArticlesAndDownloadsSection.jsx'

function SafetyResourcesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 w-full pb-6">
        <ResourcesHero />
        <QuickAccessBar />
        <StickyQuickNav />
        <TopicsGridSection />
        <FeaturedModulesSection />
        <QuickGuidesAndHelplinesSection />
        <ArticlesAndDownloadsSection />
      </main>

      <Footer />
    </div>
  )
}

export default SafetyResourcesPage
