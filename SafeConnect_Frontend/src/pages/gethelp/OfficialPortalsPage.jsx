import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ExternalLink,
  Globe,
  Info,
  Landmark,
  Search,
  ShieldCheck,
} from 'lucide-react'
import GetHelpLayout from '../../components/gethelp/GetHelpLayout.jsx'
import { fetchOfficialPortals } from '../../services/resourcesService'

function OfficialPortalsPage() {
  const [portals, setPortals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    const controller = new AbortController()
    fetchOfficialPortals(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setPortals(data)
          setError('')
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load official government portals.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  const categories = ['All', ...Array.from(new Set(portals.map((p) => p.category).filter(Boolean)))]

  const filtered = portals.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      item.name?.toLowerCase().includes(q) ||
      item.description?.toLowerCase().includes(q) ||
      item.whenToUse?.toLowerCase().includes(q) ||
      item.authority?.toLowerCase().includes(q) ||
      (item.problemCategories || []).some((cat) => cat.toLowerCase().includes(q))
    )
  })

  // Group portals by category cleanly
  const groupedPortals = filtered.reduce((acc, portal) => {
    const key = portal.category || 'Official Portals'
    if (!acc[key]) acc[key] = []
    acc[key].push(portal)
    return acc
  }, {})

  return (
    <GetHelpLayout
      badge="Priority 02 · Verified .gov.in Portals"
      title="Official Government Portals Directory"
      description="Organized by problem area, showing each statutory portal's purpose, when to use it, and a direct link to its official .gov.in website."
      breadcrumbLabel="Official Government Portals"
    >
      {/* Clear Distinction: Official Statutory Portals vs. General Support */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-purple-300 shadow-card p-5 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-700 text-white text-[11px] font-bold">
            <ShieldCheck className="h-3.5 w-3.5" />
            Official Government Portals (.gov.in)
          </span>
          <p className="text-xs sm:text-sm text-navy-700 leading-relaxed pt-1">
            Statutory websites operated by Indian Ministries and Commissions for filing formal cybercrime reports, workplace POSH complaints, police/child protection grievances, and free legal aid requests.
          </p>
        </div>

        <div className="rounded-2xl bg-lavender-50/90 border border-lavender-200 shadow-card p-5 flex flex-col justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-lavender-300 text-purple-900 text-[11px] font-bold">
              <Info className="h-3.5 w-3.5 text-purple-600" />
              General Support &amp; Counseling (Non-Statutory)
            </span>
            <p className="text-xs sm:text-sm text-navy-700 leading-relaxed pt-1.5">
              Need emotional support, rehabilitation, or community guidance instead of formal filing? Visit our verified NGO Support Directory.
            </p>
          </div>
          <Link
            to="/support"
            className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline self-start"
          >
            Go to NGO &amp; Support Directory
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Search & Category Filter */}
      <div className="bg-white rounded-2xl border border-lavender-200 shadow-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search portal, issue (e.g. blackmail, POSH, legal aid)..."
              aria-label="Filter official portals"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:border-purple-500"
            />
          </div>
          <p className="text-xs font-medium text-navy-600">
            Showing {filtered.length} of {portals.length} verified portals
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-purple-700 text-white border-purple-700'
                  : 'bg-lavender-50 text-navy-700 border-lavender-200 hover:bg-lavender-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-56 rounded-3xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No official portals matched your search filter.
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedPortals).map(([categoryName, groupItems]) => (
            <section key={categoryName} className="space-y-4">
              <div className="flex items-center justify-between border-b border-lavender-200 pb-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-purple-900 flex items-center gap-2">
                  <Landmark className="h-5 w-5 text-purple-600" />
                  {categoryName}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold">
                  {groupItems.length} portal{groupItems.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                {groupItems.map((portal) => (
                  <article
                    key={portal.id}
                    className="h-full bg-white rounded-3xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between gap-4 hover:border-purple-400 hover:shadow-soft transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-extrabold text-purple-900">
                            {portal.name}
                          </h3>
                          <p className="text-xs font-semibold text-purple-700 mt-0.5">
                            {portal.authority}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800 shrink-0">
                          <ShieldCheck className="h-3 w-3" />
                          Verified .gov.in
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
                        {portal.description}
                      </p>

                      {portal.whenToUse && (
                        <div className="rounded-xl bg-lavender-50/80 border border-lavender-200 p-3 text-xs text-navy-800 leading-relaxed">
                          <span className="font-bold text-purple-900">When to Use: </span>
                          {portal.whenToUse}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        {(portal.problemCategories || []).map((prob) => (
                          <span
                            key={prob}
                            className="px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[11px] font-medium text-purple-900"
                          >
                            {prob}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-lavender-100 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy-500 truncate">
                        <Globe className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        {portal.officialUrl}
                      </span>

                      <a
                        href={portal.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shrink-0 transition-colors"
                      >
                        Visit Official Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </GetHelpLayout>
  )
}

export default OfficialPortalsPage
