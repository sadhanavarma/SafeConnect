import { useEffect, useState } from 'react'
import { ExternalLink, PhoneCall } from 'lucide-react'
import ResourcesSectionLayout from '../../components/resources/ResourcesSectionLayout.jsx'
import { fetchPublishedHelplines } from '../../services/resourcesService'

function HelplinesPage() {
  const [helplines, setHelplines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedHelplines(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setHelplines(data)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load helplines.')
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
      badge="Official Indian Government Sources"
      title="Emergency & Important Helplines"
      description="Verified national emergency, cybercrime, women, child protection, and mental health helplines across India."
      breadcrumbLabel="Helplines"
    >
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-52 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : helplines.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No published emergency helplines available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {helplines.map((helpline) => (
            <div
              key={helpline.id}
              className="h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between hover:border-purple-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-3xl font-extrabold text-purple-800 tracking-tight">
                    {helpline.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[10px] font-bold shrink-0">
                    {helpline.availability}
                  </span>
                </div>

                <h2 className="mt-2.5 text-base font-bold text-navy-900">{helpline.name}</h2>
                <p className="text-xs font-semibold text-purple-700 mt-0.5">
                  {helpline.authority}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-navy-600 leading-relaxed">
                  {helpline.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-lavender-100 flex flex-wrap items-center gap-2">
                <a
                  href={helpline.telHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  Call {helpline.number}
                </a>

                {helpline.portalUrl && (
                  <a
                    href={helpline.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs font-semibold transition-colors"
                  >
                    {helpline.portalLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </ResourcesSectionLayout>
  )
}

export default HelplinesPage
