import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Handshake,
  Mail,
  MapPin,
  PhoneCall,
  Search,
  Users,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { fetchPublishedHelplines, fetchPublishedNgos } from '../services/resourcesService'

function SupportDirectoryPage() {
  const [ngos, setNgos] = useState([])
  const [helplines, setHelplines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()

    Promise.allSettled([
      fetchPublishedNgos(controller.signal),
      fetchPublishedHelplines(controller.signal),
    ]).then(([ngoRes, helplineRes]) => {
      if (controller.signal.aborted) return

      if (ngoRes.status === 'fulfilled') {
        // Strictly ensure only published NGOs from MySQL are rendered
        setNgos(ngoRes.value.filter((org) => org.published !== false))
        setError('')
      } else {
        setNgos([])
        setError(ngoRes.reason?.message || 'Unable to load NGO Support Directory.')
      }

      if (helplineRes.status === 'fulfilled') {
        setHelplines(helplineRes.value.slice(0, 3))
      }
      setLoading(false)
    })

    return () => controller.abort()
  }, [])

  const categories = [
    'All',
    ...Array.from(new Set(ngos.map((org) => org.serviceCategory).filter(Boolean))),
  ]

  const filteredNgos = ngos.filter((org) => {
    if (selectedCategory !== 'All' && org.serviceCategory !== selectedCategory) return false
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      org.name?.toLowerCase().includes(q) ||
      org.serviceCategory?.toLowerCase().includes(q) ||
      org.audienceFocus?.toLowerCase().includes(q) ||
      org.location?.toLowerCase().includes(q) ||
      org.description?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Header Hero */}
        <section className="rounded-3xl bg-gradient-to-r from-lavender-100 via-lavender-50 to-white border border-lavender-200 shadow-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lavender-200 text-xs font-bold uppercase tracking-wider text-purple-800">
              <Handshake className="h-3.5 w-3.5 text-purple-600" />
              Verified Support Directory
            </span>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold text-purple-900">
              NGO &amp; Community Support Directory
            </h1>
            <p className="mt-2 text-sm sm:text-base text-navy-600 leading-relaxed">
              Browse verified, published support organizations offering shelter, legal aid, counseling, and rehabilitation—synced live from SafeConnect&apos;s MySQL database.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/get-help/official-portals"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-lavender-300 hover:bg-lavender-50 text-xs sm:text-sm font-bold text-purple-900 transition-colors"
            >
              Official .gov.in Portals
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Search & Service Category Filters */}
        <section className="bg-white rounded-2xl border border-lavender-200 shadow-card p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search organization name, city, audience, or support type..."
                aria-label="Search NGO Support Directory"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-lavender-50/40 border border-lavender-200 text-sm text-navy-900 focus:outline-none focus:border-purple-500"
              />
            </div>

            <p className="text-xs font-medium text-navy-600">
              Showing {filteredNgos.length} of {ngos.length} published NGO(s)
            </p>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-navy-500 mr-1">
                Service Category:
              </span>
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
          )}
        </section>

        {/* Published NGOs List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-3xl bg-white border border-lavender-200 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
            {error}
          </div>
        ) : filteredNgos.length === 0 ? (
          <div className="rounded-3xl bg-white border border-lavender-200 shadow-card p-10 text-center space-y-3">
            <Building2 className="h-8 w-8 text-purple-600 mx-auto" />
            <h2 className="text-lg font-extrabold text-purple-900">
              {query || selectedCategory !== 'All'
                ? 'No Published Organizations Matched Your Filters'
                : 'No Verified NGOs Published Yet'}
            </h2>
            <p className="text-xs sm:text-sm text-navy-600 max-w-md mx-auto">
              {query || selectedCategory !== 'All'
                ? 'Try resetting the search box or service category filter.'
                : 'Published support organizations added in the Admin Console will appear here automatically.'}
            </p>
            {(query || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedCategory('All')
                }}
                className="mt-2 px-4 py-2 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {filteredNgos.map((org) => (
              <article
                key={org.id}
                className="h-full bg-white rounded-3xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between gap-5 hover:border-purple-400 hover:shadow-soft transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="h-11 w-11 rounded-2xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800 shrink-0">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified &amp; Published
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-purple-900">{org.name}</h2>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[11px] font-bold text-purple-800">
                      {org.serviceCategory}
                    </span>
                    {org.audienceFocus && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-purple-700">
                        <Users className="h-3.5 w-3.5 shrink-0" />
                        <span>Focus: {org.audienceFocus}</span>
                      </p>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">
                    {org.description}
                  </p>

                  <div className="space-y-1.5 pt-1 text-xs text-navy-700">
                    {org.location && (
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        <span>{org.location}</span>
                      </p>
                    )}
                    {org.availability && (
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        <span>{org.availability}</span>
                      </p>
                    )}
                    {org.contactEmail && (
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        <a
                          href={`mailto:${org.contactEmail}`}
                          className="hover:text-purple-800 hover:underline truncate"
                        >
                          {org.contactEmail}
                        </a>
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-lavender-100 flex flex-wrap items-center gap-2.5">
                  {org.contactPhone && (
                    <a
                      href={`tel:${String(org.contactPhone).replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Call {org.contactPhone}
                    </a>
                  )}

                  {org.officialWebsite && (
                    <a
                      href={org.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs font-bold transition-colors"
                    >
                      Official Website
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Quick Verified Helplines Strip */}
        {helplines.length > 0 && (
          <section className="rounded-3xl bg-lavender-50/80 border border-lavender-200 p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">
                  Official National Emergency Helplines
                </h2>
                <p className="text-xs sm:text-sm text-navy-600">
                  For immediate life-safety or active cyber fraud, call 24x7 government emergency numbers directly.
                </p>
              </div>
              <Link
                to="/get-help/emergency"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-lavender-300 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors"
              >
                Emergency Assistance
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {helplines.map((h) => (
                <div
                  key={h.id}
                  className="bg-white rounded-2xl border border-lavender-200 p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-lg font-extrabold text-purple-800">{h.number}</span>
                    <p className="text-xs font-bold text-navy-900 truncate">{h.name}</p>
                    <p className="text-[11px] text-navy-600">{h.availability}</p>
                  </div>
                  <a
                    href={h.telHref}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shrink-0"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Call
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default SupportDirectoryPage
