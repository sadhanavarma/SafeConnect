import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  BookText,
  Building2,
  Download,
  ExternalLink,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  MessageCircleHeart,
  PhoneCall,
  Shield,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { useAppContext } from '../../context/AppContext.jsx'
import OverviewSection from '../../components/admin/OverviewSection.jsx'
import TopicsManager from '../../components/admin/TopicsManager.jsx'
import ModulesManager from '../../components/admin/ModulesManager.jsx'
import GuidesManager from '../../components/admin/GuidesManager.jsx'
import ArticlesManager from '../../components/admin/ArticlesManager.jsx'
import DownloadsManager from '../../components/admin/DownloadsManager.jsx'
import HelplinesManager from '../../components/admin/HelplinesManager.jsx'
import NgoManager from '../../components/admin/NgoManager.jsx'
import UsersManager from '../../components/admin/UsersManager.jsx'
import ModerationManager from '../../components/admin/ModerationManager.jsx'

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'topics', label: 'Safety Resources', icon: Shield },
  { id: 'modules', label: 'Learning Modules', icon: BookOpen },
  { id: 'guides', label: 'Quick Safety Guides', icon: ListChecks },
  { id: 'articles', label: 'Awareness Articles', icon: BookText },
  { id: 'downloads', label: 'Downloadable Resources', icon: Download },
  { id: 'helplines', label: 'Helplines', icon: PhoneCall },
  { id: 'ngos', label: 'NGO Management', icon: Building2 },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'moderation', label: 'SakhiCircle Moderation', icon: MessageCircleHeart },
]

function AdminDashboardPage() {
  const navigate = useNavigate()
  const { authSession, logoutSession } = useAppContext()
  const [activeTab, setActiveTab] = useState('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const token = authSession?.token
  const adminUser = authSession?.user

  const handleLogout = () => {
    logoutSession()
    navigate('/login', { replace: true })
  }

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId)
    setMobileMenuOpen(false)
  }

  const activeLabel = SIDEBAR_ITEMS.find((item) => item.id === activeTab)?.label || 'Admin Dashboard'

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection token={token} onSelectTab={handleSelectTab} />
      case 'topics':
        return <TopicsManager token={token} />
      case 'modules':
        return <ModulesManager token={token} />
      case 'guides':
        return <GuidesManager token={token} />
      case 'articles':
        return <ArticlesManager token={token} />
      case 'downloads':
        return <DownloadsManager token={token} />
      case 'helplines':
        return <HelplinesManager token={token} />
      case 'ngos':
        return <NgoManager token={token} />
      case 'users':
        return <UsersManager token={token} />
      case 'moderation':
        return <ModerationManager token={token} />
      default:
        return <OverviewSection token={token} onSelectTab={handleSelectTab} />
    }
  }

  const SidebarNav = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-lavender-200 flex items-center gap-2.5">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-700 to-purple-500 text-white flex items-center justify-center shadow-sm shrink-0">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <span className="text-lg font-extrabold text-purple-900 block leading-tight">
            Safe<span className="text-purple-600">Connect</span>
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
            Admin Console
          </span>
        </div>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto p-3 space-y-1">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-purple-700 to-purple-600 text-white shadow-xs'
                  : 'text-navy-700 hover:bg-lavender-100/70 hover:text-purple-900'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-purple-600'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-3 border-t border-lavender-200 space-y-2">
        <Link
          to="/safety-resources"
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-lavender-50 hover:bg-lavender-100 text-xs font-semibold text-purple-800 transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-red-700 bg-red-50/70 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-lavender-50 via-white to-lavender-50/70 text-navy-900 flex">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 bg-white border-r border-lavender-200 sticky top-0 h-screen">
        <SidebarNav />
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full border-r border-lavender-200 shadow-soft z-10">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-3 p-1.5 rounded-xl text-navy-600 hover:bg-lavender-100 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarNav />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-lavender-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-lavender-50 text-purple-800 hover:bg-lavender-100 cursor-pointer"
              aria-label="Open admin navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-purple-900 truncate">
                {activeLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-purple-900">
                {adminUser?.name || 'SafeConnect Admin'}
              </p>
              <p className="text-[11px] text-navy-600">{adminUser?.email}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-purple-700 text-white text-[11px] font-bold">
              ADMIN
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActiveSection()}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboardPage
