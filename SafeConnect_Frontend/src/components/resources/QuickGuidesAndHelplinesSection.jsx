import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ExternalLink,
  Flag,
  FolderCheck,
  Lock,
  Navigation,
  PhoneCall,
  ShieldAlert,
  Siren,
  UserX,
} from 'lucide-react'
import { fetchPublishedGuides, fetchPublishedHelplines } from '../../services/resourcesService'

const GUIDE_ICONS = {
  Siren,
  Lock,
  UserX,
  Flag,
  FolderCheck,
  Navigation,
}

function QuickGuidesAndHelplinesSection() {
  const [guides, setGuides] = useState([])
  const [helplines, setHelplines] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    Promise.allSettled([
      fetchPublishedGuides(controller.signal),
      fetchPublishedHelplines(controller.signal),
    ]).then(([guidesRes, helplinesRes]) => {
      if (controller.signal.aborted) return
      setGuides(guidesRes.status === 'fulfilled' ? guidesRes.value : [])
      setHelplines(helplinesRes.status === 'fulfilled' ? helplinesRes.value : [])
      setLoading(false)
    })
    return () => controller.abort()
  }, [])

  const previewGuides = guides.slice(0, 3)
  const previewHelplines = helplines.slice(0, 3)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT PREVIEW: Quick Safety Guides */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
                  Action Checklists
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-purple-900">
                  Quick Safety Guides
                </h2>
              </div>
              <Link
                to="/safety-resources/guides"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors"
              >
                View All ({guides.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-16 rounded-2xl bg-lavender-50 animate-pulse" />
                ))}
              </div>
            ) : previewGuides.length === 0 ? (
              <p className="text-xs text-navy-600">No published quick guides available yet.</p>
            ) : (
              <div className="space-y-3">
                {previewGuides.map((guide) => {
                  const Icon = GUIDE_ICONS[guide.iconName] || Siren
                  return (
                    <Link
                      key={guide.slug}
                      to={`/safety-resources/guides/${guide.slug}`}
                      className="group rounded-2xl bg-lavender-50/70 border border-lavender-200 px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white hover:border-purple-400 hover:shadow-xs transition-all"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-xl bg-white border border-lavender-200 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors mt-0.5">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-purple-900 group-hover:text-purple-700 leading-snug">
                            {guide.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-navy-600 line-clamp-1">
                            {guide.summary}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 shrink-0">
                        Read Guide
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PREVIEW: Emergency Helplines */}
        <div className="lg:col-span-6 bg-lavender-50/80 rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-purple-700">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Verified Official Helplines
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-purple-900">
                  Emergency Helplines
                </h2>
              </div>
              <Link
                to="/safety-resources/helplines"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-lavender-300 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors"
              >
                View All ({helplines.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-16 rounded-2xl bg-white animate-pulse" />
                ))}
              </div>
            ) : previewHelplines.length === 0 ? (
              <p className="text-xs text-navy-600">No published helplines available yet.</p>
            ) : (
              <div className="space-y-3">
                {previewHelplines.map((helpline) => (
                  <div
                    key={helpline.id}
                    className="bg-white rounded-2xl border border-lavender-200 px-4 py-3.5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-extrabold text-purple-800">
                          {helpline.number}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[10px] font-bold">
                          {helpline.availability}
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-navy-900 truncate">
                        {helpline.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={helpline.telHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        Call {helpline.number}
                      </a>
                      {helpline.portalUrl && (
                        <a
                          href={helpline.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${helpline.portalLabel}`}
                          className="p-2 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuickGuidesAndHelplinesSection
