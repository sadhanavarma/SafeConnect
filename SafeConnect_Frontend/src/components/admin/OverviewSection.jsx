import { useCallback, useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  BookText,
  Building2,
  Download,
  Flag,
  ListChecks,
  MessageCircleHeart,
  PhoneCall,
  RefreshCw,
  Shield,
  Users,
} from 'lucide-react'
import { fetchAdminOverview } from '../../services/adminService'
import { AdminAlert, AdminLoadingState } from './AdminCommon.jsx'

function StatCard({ icon: Icon, label, value, sublabel, onOpen, accent = 'purple' }) {
  const accentStyles =
    accent === 'amber'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-lavender-100 text-purple-700 border-lavender-200'

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group text-left bg-white rounded-2xl border border-lavender-200 shadow-card p-5 hover:border-purple-400 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${accentStyles}`}>
          <Icon className="h-5 w-5" />
        </div>
        <ArrowRight className="h-4 w-4 text-purple-400 group-hover:text-purple-700 group-hover:translate-x-0.5 transition-all" />
      </div>

      <div>
        <p className="text-2xl sm:text-3xl font-extrabold text-purple-900">{value ?? 0}</p>
        <h3 className="mt-0.5 text-sm font-bold text-navy-900">{label}</h3>
        <p className="mt-1 text-xs text-navy-600">{sublabel}</p>
      </div>
    </button>
  )
}

function OverviewSection({ token, onSelectTab }) {
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadOverview = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchAdminOverview(token)
      setOverview(data)
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadOverview()
  }, [loadOverview])

  if (loading) {
    return <AdminLoadingState label="Loading live MySQL database metrics..." />
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-lavender-100 via-lavender-50 to-white border border-lavender-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-purple-700">
            Live MySQL Statistics
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-purple-900">
            Platform Content &amp; Community Overview
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            All numbers below reflect live records stored in SafeConnect&apos;s MySQL database.
          </p>
        </div>
        <button
          type="button"
          onClick={loadOverview}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-lavender-300 hover:bg-lavender-50 text-xs sm:text-sm font-semibold text-purple-800 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh Counts
        </button>
      </div>

      <AdminAlert message={error} onClose={() => setError('')} />

      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <StatCard
            icon={Shield}
            label="Safety Topics"
            value={overview.totalTopics}
            sublabel={`${overview.publishedTopics} published on public portal`}
            onOpen={() => onSelectTab('topics')}
          />
          <StatCard
            icon={BookOpen}
            label="Learning Modules"
            value={overview.totalModules}
            sublabel={`${overview.publishedModules} published modules & quizzes`}
            onOpen={() => onSelectTab('modules')}
          />
          <StatCard
            icon={ListChecks}
            label="Quick Safety Guides"
            value={overview.totalGuides}
            sublabel={`${overview.publishedGuides} published action checklists`}
            onOpen={() => onSelectTab('guides')}
          />
          <StatCard
            icon={BookText}
            label="Awareness Articles"
            value={overview.totalArticles}
            sublabel={`${overview.publishedArticles} published educational reads`}
            onOpen={() => onSelectTab('articles')}
          />
          <StatCard
            icon={Download}
            label="Downloadable Files"
            value={overview.totalDownloads}
            sublabel={`${overview.publishedDownloads} published files available`}
            onOpen={() => onSelectTab('downloads')}
          />
          <StatCard
            icon={PhoneCall}
            label="Verified Helplines"
            value={overview.totalHelplines}
            sublabel={`${overview.publishedHelplines} active public helplines`}
            onOpen={() => onSelectTab('helplines')}
          />
          <StatCard
            icon={Building2}
            label="NGO Directory"
            value={overview.totalNgos}
            sublabel={`${overview.publishedNgos} published support partners`}
            onOpen={() => onSelectTab('ngos')}
          />
          <StatCard
            icon={Users}
            label="Registered Users"
            value={overview.totalUsers}
            sublabel={`${overview.blockedUsers} blocked user account(s)`}
            onOpen={() => onSelectTab('users')}
          />
          <StatCard
            icon={Flag}
            label="Reported Messages"
            value={overview.reportedMessages}
            sublabel={`${overview.totalCommunityMessages} total SakhiCircle posts`}
            accent={overview.reportedMessages > 0 ? 'amber' : 'purple'}
            onOpen={() => onSelectTab('moderation')}
          />
          <StatCard
            icon={MessageCircleHeart}
            label="SakhiCircle Posts"
            value={overview.totalCommunityMessages}
            sublabel="Moderate & review community feed"
            onOpen={() => onSelectTab('moderation')}
          />
        </div>
      )}
    </div>
  )
}

export default OverviewSection
