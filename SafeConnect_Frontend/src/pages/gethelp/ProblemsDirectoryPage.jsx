import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Eye,
  HeartHandshake,
  Home,
  ImageOff,
  Laptop,
  MessageSquareWarning,
  Scale,
  Search,
  Shield,
  ShieldAlert,
} from 'lucide-react'
import GetHelpLayout from '../../components/gethelp/GetHelpLayout.jsx'
import { fetchHelpProblems } from '../../services/resourcesService'

const PROBLEM_ICONS = {
  MessageSquareWarning,
  Laptop,
  ImageOff,
  ShieldAlert,
  Scale,
  Home,
  Eye,
  HeartHandshake,
}

const DOMAIN_META = {
  'Online Safety': {
    icon: Laptop,
    subtitle: 'Digital harassment, cyberbullying, non-consensual media, and extortion.',
  },
  'Personal Safety': {
    icon: Shield,
    subtitle: 'Offline and hybrid interpersonal harms, stalking, abuse, and child protection.',
  },
}

function ProblemsDirectoryPage() {
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [domainFilter, setDomainFilter] = useState('All')

  useEffect(() => {
    const controller = new AbortController()
    fetchHelpProblems(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setProblems(data)
          setError('')
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load problem guides.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  const filtered = problems.filter((item) => {
    const domain = item.safetyDomain || 'Online Safety'
    if (domainFilter !== 'All' && domain !== domainFilter) return false
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      item.title?.toLowerCase().includes(q) ||
      item.shortSummary?.toLowerCase().includes(q) ||
      item.categoryTag?.toLowerCase().includes(q)
    )
  })

  const onlineProblems = filtered.filter((p) => (p.safetyDomain || 'Online Safety') === 'Online Safety')
  const personalProblems = filtered.filter((p) => p.safetyDomain === 'Personal Safety')

  const renderSection = (domainName, items) => {
    if (items.length === 0) return null
    const meta = DOMAIN_META[domainName] || DOMAIN_META['Online Safety']
    const DomainIcon = meta.icon

    return (
      <section key={domainName} className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-lavender-200 pb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
              <DomainIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">{domainName}</h2>
              <p className="text-xs text-navy-600">{meta.subtitle}</p>
            </div>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold self-start sm:self-auto">
            {items.length} guide{items.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {items.map((item) => {
            const Icon = PROBLEM_ICONS[item.iconName] || ShieldAlert
            return (
              <Link
                key={item.slug}
                to={`/get-help/problems/${item.slug}`}
                className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-lavender-50 text-purple-800 border border-lavender-200">
                      {item.categoryTag}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-purple-900 group-hover:text-purple-700">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
                    {item.shortSummary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-lavender-100 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    )
  }

  return (
    <GetHelpLayout
      badge="Priority 05 · Online & Personal Safety"
      title="Learn About Your Problem"
      description="Organized into Online Safety and Personal Safety categories—each guide explains what the issue means, common warning signs, real-life examples, practical steps, and where to seek help."
      breadcrumbLabel="Learn About Your Problem"
    >
      {/* Search & Domain Toggle */}
      <div className="bg-white rounded-2xl border border-lavender-200 shadow-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics (e.g., stalking, blackmail, image)..."
            aria-label="Filter problem guides"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Online Safety', 'Personal Safety'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setDomainFilter(tab)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                domainFilter === tab
                  ? 'bg-purple-700 text-white border-purple-700'
                  : 'bg-lavender-50 text-navy-700 border-lavender-200 hover:bg-lavender-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-52 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No problem guides matched your search filter.
        </div>
      ) : (
        <div className="space-y-8">
          {renderSection('Online Safety', onlineProblems)}
          {renderSection('Personal Safety', personalProblems)}
        </div>
      )}
    </GetHelpLayout>
  )
}

export default ProblemsDirectoryPage
