import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react'
import ResourcesSectionLayout from '../../components/resources/ResourcesSectionLayout.jsx'
import ModuleIllustration from '../../components/resources/ModuleIllustration.jsx'
import { fetchPublishedModules } from '../../services/resourcesService'

function LearningModulesPage() {
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedModules(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setModules(data)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load learning modules.')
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
      badge="Interactive Modules"
      title="Safety Learning Modules"
      description="Complete scenario-based lessons with practical takeaways and short self-check quizzes. No login required."
      breadcrumbLabel="Learning"
    >
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : modules.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No published learning modules available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {modules.map((mod) => (
            <div
              key={mod.slug}
              className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden border-b border-lavender-100">
                  <ModuleIllustration slug={mod.slug} />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 border border-lavender-200 text-purple-900 text-[11px] font-bold shadow-xs">
                    {mod.badge}
                  </span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-lavender-200 text-[11px] font-semibold text-navy-700 shadow-xs">
                    <Clock className="h-3 w-3 text-purple-600" />
                    {mod.duration}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-lg font-extrabold text-purple-900 group-hover:text-purple-700">
                    {mod.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                    {mod.shortIntro}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {(mod.takeaways || []).map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-navy-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-lavender-100">
                <Link
                  to={`/safety-resources/modules/${mod.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-800 hover:to-purple-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-all"
                >
                  <BookOpen className="h-4 w-4" />
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </ResourcesSectionLayout>
  )
}

export default LearningModulesPage
