import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react'
import ModuleIllustration from './ModuleIllustration.jsx'
import { fetchPublishedModules } from '../../services/resourcesService'

function FeaturedModulesSection() {
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedModules(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setModules(data)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setModules([])
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  const previewModules = modules.slice(0, 2)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
            Interactive Learning
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-purple-900">
            Featured Learning Modules
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Scenario-based modules with takeaways and interactive self-check quizzes.
          </p>
        </div>

        <Link
          to="/safety-resources/learning"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs sm:text-sm font-bold transition-colors self-start sm:self-auto shrink-0"
        >
          View All ({modules.length})
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : previewModules.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-6 text-center text-sm text-navy-600">
          No published learning modules available right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {previewModules.map((mod) => (
            <div
              key={mod.slug}
              className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all duration-200"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden border-b border-lavender-100">
                  <ModuleIllustration slug={mod.slug} />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 border border-lavender-200 text-purple-900 text-[11px] font-bold shadow-xs">
                    {mod.badge}
                  </span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-lavender-200 text-[11px] font-semibold text-navy-700 shadow-xs">
                    <Clock className="h-3 w-3 text-purple-600" />
                    {mod.duration}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-extrabold text-purple-900 group-hover:text-purple-700 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                    {mod.shortIntro}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {(mod.takeaways || []).slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-navy-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-lavender-100">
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
    </section>
  )
}

export default FeaturedModulesSection
