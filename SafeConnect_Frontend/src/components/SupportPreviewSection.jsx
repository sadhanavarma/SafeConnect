import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, ExternalLink, Handshake, Info, MapPin, PhoneCall } from 'lucide-react'
import { fetchSupportPreview } from '../services/homeService'

function SupportPreviewSection() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetchSupportPreview(controller.signal).then((result) => {
      if (!controller.signal.aborted) {
        setItems(result.items)
        setUnavailable(result.unavailable)
        setLoading(false)
      }
    })

    return () => controller.abort()
  }, [])

  return (
    <section className="h-full bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
              <Handshake className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-purple-900">
                Find the Right Support
              </h2>
              <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
                Directory preview for verified NGOs, helplines, and official portals.
              </p>
            </div>
          </div>

          <Link
            to="/support"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors"
          >
            View All Support
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {[1, 2].map((n) => (
              <div key={n} className="h-36 rounded-2xl bg-lavender-50/70 border border-lavender-200 animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-lavender-50/70 border border-lavender-200 p-6 text-center space-y-2">
            <Building2 className="h-6 w-6 text-purple-600 mx-auto" />
            <p className="text-sm font-bold text-purple-900">
              {unavailable ? 'Support Directory Temporarily Unavailable' : 'No Published NGOs Listed Yet'}
            </p>
            <p className="text-xs text-navy-600">
              Explore 24x7 verified national emergency helplines in the Support Directory.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {items.map((org) => (
              <div
                key={org.id}
                className="rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4 flex flex-col justify-between hover:border-purple-400 hover:bg-white transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="h-9 w-9 rounded-xl bg-white border border-lavender-200 text-purple-700 flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-lavender-100 text-purple-800 truncate max-w-[150px]">
                      {org.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-purple-900">{org.name}</h3>
                  <p className="mt-1 text-xs font-medium text-purple-700">{org.focus}</p>
                  {org.location && (
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-navy-600">
                      <MapPin className="h-3 w-3 text-purple-600" />
                      {org.location}
                    </p>
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-lavender-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-navy-700">
                  {org.contactPhone ? (
                    <a
                      href={`tel:${String(org.contactPhone).replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 text-purple-800 hover:underline"
                    >
                      <PhoneCall className="h-3 w-3" />
                      {org.contactPhone}
                    </a>
                  ) : (
                    <span>{org.contactStatus}</span>
                  )}

                  {org.officialWebsite && (
                    <a
                      href={org.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-purple-700 hover:underline"
                    >
                      Website <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-lavender-50 border border-lavender-200 px-3.5 py-2.5 text-[11px] text-navy-700">
        <span className="flex items-center gap-2">
          <Info className="h-4 w-4 text-purple-700 shrink-0" />
          Showing live published NGO entries from the SafeConnect Support Directory.
        </span>
        <Link to="/support" className="font-bold text-purple-700 hover:underline shrink-0">
          Explore
        </Link>
      </div>
    </section>
  )
}

export default SupportPreviewSection
