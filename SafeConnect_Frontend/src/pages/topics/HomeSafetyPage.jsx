import { Download } from 'lucide-react'
import TopicPageLayout from '../../components/resources/TopicPageLayout.jsx'
import { getTopicBySlug } from '../../data/safetyTopicsData'

function HomeSafetyPage() {
  const topic = getTopicBySlug('home-safety')

  return (
    <TopicPageLayout topic={topic}>
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Download the Online Privacy &amp; Home Safety Checklist
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Audit home Wi-Fi security, smart camera permissions, and everyday safety habits offline.
          </p>
        </div>
        <a
          href="/downloads/online-privacy-checklist.txt"
          download="online-privacy-checklist.txt"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <Download className="h-4 w-4" />
          Download Privacy Checklist
        </a>
      </section>
    </TopicPageLayout>
  )
}

export default HomeSafetyPage
