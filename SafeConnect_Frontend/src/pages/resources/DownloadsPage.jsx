import { useEffect, useState } from 'react'
import { Download, FileText } from 'lucide-react'
import ResourcesSectionLayout from '../../components/resources/ResourcesSectionLayout.jsx'
import { fetchPublishedDownloads } from '../../services/resourcesService'

function DownloadsPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedDownloads(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setItems(data)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load downloadable resources.')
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
      badge="Offline Checklists"
      title="Downloadable Safety Resources"
      description="Download practical checklists and quick reference guides directly to your phone or computer for offline access anytime."
      breadcrumbLabel="Downloads"
    >
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-48 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No published downloadable resources available right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {items.map((item) => (
            <div
              key={item.id}
              className="h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center">
                    <FileText className="h-5 w-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[10px] font-bold uppercase tracking-wider text-purple-800">
                    {item.formatLabel}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-purple-900">{item.title}</h2>
                <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <a
                href={item.filePath}
                download={item.fileName}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Download className="h-4 w-4" />
                Download {item.fileName}
              </a>
            </div>
          ))}
        </div>
      )}
    </ResourcesSectionLayout>
  )
}

export default DownloadsPage
