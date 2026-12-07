import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck } from 'lucide-react'
import TopicPageLayout from '../../components/resources/TopicPageLayout.jsx'
import { getTopicBySlug } from '../../data/safetyTopicsData'

function GoodTouchBadTouchPage() {
  const topic = getTopicBySlug('good-touch-bad-touch')

  return (
    <TopicPageLayout topic={topic}>
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Practice With the Interactive Module &amp; Quiz
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Test your understanding of safe vs. unsafe secrets and trusted-adult boundaries.
          </p>
        </div>
        <Link
          to="/safety-resources/modules/good-touch-bad-touch"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <BookOpenCheck className="h-4 w-4" />
          Start Module &amp; Quiz
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </TopicPageLayout>
  )
}

export default GoodTouchBadTouchPage
