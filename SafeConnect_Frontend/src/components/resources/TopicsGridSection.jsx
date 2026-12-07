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
  Shield,
  Zap,
} from 'lucide-react'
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

function TopicsGridSection() {
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedTopics(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setTopics(data)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setTopics([])
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  const previewTopics = topics.slice(0, 5)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
            Essential Knowledge
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-purple-900">
            Explore Safety Topics
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Popular safety areas—open any topic or view the full directory of published topics.
          </p>
        </div>

        <Link
          to="/safety-resources/topics"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs sm:text-sm font-bold transition-colors self-start sm:self-auto shrink-0"
        >
          View All Topics ({topics.length})
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="h-52 rounded-2xl bg-white border border-lavender-200 animate-pulse p-5"
            />
          ))}
        </div>
      ) : previewTopics.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-6 text-center text-sm text-navy-600">
          No published safety topics available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-stretch">
          {previewTopics.map((topic) => {
            const Icon = TOPIC_ICONS[topic.iconName] || Shield
            return (
              <Link
                key={topic.slug}
                to={topic.route}
                className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all duration-200"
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

                  <h3 className="text-base font-bold text-purple-900 leading-snug group-hover:text-purple-700 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
                    {topic.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-lavender-100 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default TopicsGridSection
