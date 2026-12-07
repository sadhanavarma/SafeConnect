import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck } from 'lucide-react'
import TopicPageLayout from '../../components/resources/TopicPageLayout.jsx'
import { getTopicBySlug } from '../../data/safetyTopicsData'

function SelfDefensePage() {
  const topic = getTopicBySlug('self-defense')

  return (
    <TopicPageLayout topic={topic}>
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Complete the Self-Defense Basics Module
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Review boundary assertion scenarios and check your awareness with a 3-question quiz.
          </p>
        </div>
        <Link
          to="/safety-resources/modules/self-defense-basics"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <BookOpenCheck className="h-4 w-4" />
          Start Self-Defense Quiz
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </TopicPageLayout>
  )
}

export default SelfDefensePage
