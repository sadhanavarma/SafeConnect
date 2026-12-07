import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  Home,
  Laptop,
  MapPin,
  Scale,
  Search,
  Shield,
  Zap,
} from 'lucide-react'
import ResourcesSectionLayout from '../../components/resources/ResourcesSectionLayout.jsx'
import { fetchPublishedTopics } from '../../services/resourcesService'

const TOPIC_ICONS = {
  Shield,
  HeartHandshake,
  Laptop,
  Scale,
  Zap,
  Brain,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  Home,
}

function TopicsDirectoryPage() {
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedTopics(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setTopics(data)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load safety topics.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  const filteredTopics = topics.filter((topic) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      (topic?.title || '').toLowerCase().includes(q) ||
      (topic?.shortDescription || '').toLowerCase().includes(q) ||
      (topic?.audienceTag || '').toLowerCase().includes(q)
    )
  })

  return (
    <ResourcesSectionLayout
      badge={`${topics.length} Safety Topics`}
      title="Explore All Safety Topics"
      description="Browse all published personal, campus, workplace, travel, home, legal, and digital safety topics. Each topic opens a dedicated guide with scenarios, warning signs, and practical steps."
      breadcrumbLabel="Topics"
    >
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-sm">
          <Search className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics (e.g., legal, travel, student)..."
            aria-label="Filter safety topics"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-lavender-200 text-sm text-navy-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>
        <p className="text-xs sm:text-sm font-medium text-navy-600">
          Showing {filteredTopics.length} of {topics.length} topics
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-52 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : filteredTopics.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center">
          <p className="text-sm text-navy-700">
            {query ? `No topics matched "${query}".` : 'No published safety topics available yet.'}
          </p>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 px-4 py-2 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold cursor-pointer"
            >
              Show All Topics
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
          {filteredTopics.map((topic) => {
            const Icon = TOPIC_ICONS[topic.iconName] || Shield
            return (
              <Link
                key={topic.slug}
                to={topic.route}
                className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-lavender-50 text-purple-800 border border-lavender-200">
                      {topic.audienceTag}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-purple-900 group-hover:text-purple-700">
                    {topic.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
                    {topic.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-lavender-100 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span>Explore Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </ResourcesSectionLayout>
  )
}

export default TopicsDirectoryPage
