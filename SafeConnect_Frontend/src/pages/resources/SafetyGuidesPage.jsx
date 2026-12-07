import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Flag, FolderCheck, Lock, Navigation, Siren, UserX } from 'lucide-react'
import ResourcesSectionLayout from '../../components/resources/ResourcesSectionLayout.jsx'
import { fetchPublishedGuides } from '../../services/resourcesService'

const GUIDE_ICONS = {
  Siren,
  Lock,
  UserX,
  Flag,
  FolderCheck,
  Navigation,
}

function SafetyGuidesPage() {
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedGuides(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setGuides(data)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load quick guides.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  return (
    <ResourcesSectionLayout
      badge="Step-by-Step Guides"
      title="Quick Safety Guides"
      description="Clear, practical step-by-step instructions and checklists for common digital and personal safety situations."
      breadcrumbLabel="Guides"
    >
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-48 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : guides.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No published quick safety guides available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {guides.map((guide) => {
            const Icon = GUIDE_ICONS[guide.iconName] || Siren
            return (
              <Link
                key={guide.slug}
                to={`/safety-resources/guides/${guide.slug}`}
                className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all"
              >
                <div>
                  <div className="h-11 w-11 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center mb-4 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-purple-900 group-hover:text-purple-700">
                    {guide.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-lavender-100 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span>Read Full Guide</span>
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

export default SafetyGuidesPage
