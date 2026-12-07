import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, FileText } from 'lucide-react'
import TopicPageLayout from '../../components/resources/TopicPageLayout.jsx'
import { getTopicBySlug } from '../../data/safetyTopicsData'

function OnlineHarassmentPage() {
  const topic = getTopicBySlug('online-harassment')

  return (
    <TopicPageLayout topic={topic}>
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Interactive Cyber Safety Quiz &amp; Draft Support
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Take the digital safety quiz or prepare a structured incident summary privately.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            to="/safety-resources/modules/online-harassment-digital-safety"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <BookOpenCheck className="h-4 w-4" />
            Take Safety Quiz
          </Link>
          <Link
            to="/complaint-draft"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-lavender-300 bg-white hover:bg-lavender-50 text-purple-800 text-xs sm:text-sm font-bold transition-colors"
          >
            <FileText className="h-4 w-4" />
            Draft Complaint
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </TopicPageLayout>
  )
}

export default OnlineHarassmentPage
