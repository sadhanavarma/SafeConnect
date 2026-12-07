import { Link } from 'react-router-dom'
import { ArrowRight, LifeBuoy } from 'lucide-react'
import TopicPageLayout from '../../components/resources/TopicPageLayout.jsx'
import { getTopicBySlug } from '../../data/safetyTopicsData'

function PersonalSafetyPage() {
  const topic = getTopicBySlug('personal-safety')

  return (
    <TopicPageLayout topic={topic}>
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Need Immediate Step-by-Step Guidance?
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Review our emergency response guide or jump to the Get Help workflow.
          </p>
        </div>
        <Link
          to="/safety-resources/guides/emergency-response"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <LifeBuoy className="h-4 w-4" />
          Emergency Response Guide
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </TopicPageLayout>
  )
}

export default PersonalSafetyPage
