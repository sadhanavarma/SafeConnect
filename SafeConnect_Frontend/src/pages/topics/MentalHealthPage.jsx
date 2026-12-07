import { PhoneCall } from 'lucide-react'
import TopicPageLayout from '../../components/resources/TopicPageLayout.jsx'
import { getTopicBySlug } from '../../data/safetyTopicsData'

function MentalHealthPage() {
  const topic = getTopicBySlug('mental-health')

  return (
    <TopicPageLayout topic={topic}>
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Free 24x7 National Mental Health Support (Tele-MANAS)
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Speak confidentially with a trained counselor in your preferred language anytime.
          </p>
        </div>
        <a
          href="tel:14416"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <PhoneCall className="h-4 w-4" />
          Call 14416
        </a>
      </section>
    </TopicPageLayout>
  )
}

export default MentalHealthPage
