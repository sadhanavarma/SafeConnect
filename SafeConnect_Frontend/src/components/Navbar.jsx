import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  HelpCircle,
  Home,
  Info,
  LifeBuoy,
  LogIn,
  LogOut,
  Menu,
  MessageCircleHeart,
  ShieldCheck,
  UserPlus,
  Workflow,
  X,
} from 'lucide-react'
import { useAppContext } from '../context/AppContext.jsx'

const NAV_ITEMS = [
  { label: 'Home', to: '/', type: 'route', icon: Home },
  { label: 'About Us', to: '/about', type: 'route', icon: Info },
  { label: 'How It Works', to: '/how-it-works', type: 'route', icon: Workflow },
  { label: 'Safety Resources', to: '/safety-resources', type: 'route', icon: BookOpen },
  { label: 'Get Help', to: '/get-help', type: 'route', icon: LifeBuoy },
  { label: 'Support Directory', to: '/support', type: 'route', icon: HelpCircle },
  { label: 'SakhiCircle', to: '/sakhicircle', type: 'community', icon: MessageCircleHeart },
]

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { authSession, logoutSession } = useAppContext()

  const isAuthenticated = Boolean(authSession?.token)
  const isAdmin = authSession?.role === 'ADMIN'
  const displayName =
    authSession?.user?.name?.trim() ||
    authSession?.user?.email?.split('@')[0] ||
    (isAdmin ? 'Admin' : 'Member')
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || 'U'
  const accountTo = isAdmin ? '/admin' : '/sakhicircle/profile'

  const handleLogout = () => {
    setMobileOpen(false)
    logoutSession()
    navigate('/login', { replace: true })
  }

  const handleHashClick = (e, hashPath) => {
    setMobileOpen(false)
    const id = hashPath.split('#')[1]
    if (location.pathname === '/' && id) {
      e.preventDefault()
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-lavender-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-3">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-purple-700 to-purple-500 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-purple-900 whitespace-nowrap">
                Safe<span className="text-purple-600">Connect</span>
              </span>
              <span className="hidden 2xl:inline-block h-7 w-px bg-lavender-300" />
              <span className="hidden 2xl:inline-block text-[11px] leading-tight font-medium text-navy-700 max-w-[130px]">
                Digital Safety &amp; Student Support
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (>= 1280px) */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              if (item.type === 'hash') {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={(e) => handleHashClick(e, item.to)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[13px] font-medium text-navy-800 hover:text-purple-700 hover:bg-lavender-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Icon className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                )
              }

              const targetTo = item.type === 'community' && !isAuthenticated ? '/login' : item.to

              return (
                <NavLink
                  key={item.label}
                  to={targetTo}
                  end={item.to === '/'}
                  className={({ isActive }) => {
                    const active =
                      item.type === 'community' ? location.pathname.startsWith('/sakhicircle') : isActive
                    return `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-purple-800 to-purple-600 text-white shadow-sm'
                        : 'text-navy-800 hover:text-purple-700 hover:bg-lavender-50'
                    }`
                  }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          {/* Right Auth Actions & Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              {isAuthenticated ? (
                <>
                  <Link
                    to={accountTo}
                    aria-label={isAdmin ? 'Open Admin Dashboard' : 'Open My Profile'}
                    className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-lavender-300 bg-lavender-50/70 hover:bg-lavender-100 text-purple-900 transition-colors whitespace-nowrap"
                  >
                    <span className="h-6 w-6 rounded-full bg-gradient-to-br from-purple-700 to-purple-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      {initials}
                    </span>
                    <span className="text-[13px] font-semibold max-w-[120px] truncate">
                      {displayName}
                    </span>
                    {isAdmin && (
                      <span className="px-1.5 py-0.5 rounded-full bg-purple-700 text-white text-[10px] font-bold uppercase tracking-wide">
                        Admin
                      </span>
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Sign out"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold text-red-700 border border-red-200 bg-red-50/60 hover:bg-red-600 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5 shrink-0" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-purple-800 border border-lavender-300 bg-white hover:bg-lavender-50 transition-colors whitespace-nowrap"
                  >
                    <LogIn className="h-3.5 w-3.5 shrink-0" />
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-white bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-800 hover:to-purple-700 shadow-sm transition-all whitespace-nowrap"
                  >
                    <UserPlus className="h-3.5 w-3.5 shrink-0" />
                    <span>Register</span>
                  </Link>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-xl text-purple-800 bg-lavender-50 hover:bg-lavender-100 transition-colors shrink-0 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer (< 1280px) */}
        {mobileOpen && (
          <div className="xl:hidden pb-5 pt-2 border-t border-lavender-100 space-y-2 animate-fade-in-up">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                if (item.type === 'hash') {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={(e) => handleHashClick(e, item.to)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-navy-800 hover:bg-lavender-50 hover:text-purple-700"
                    >
                      <Icon className="h-4 w-4 text-purple-600 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  )
                }

                const targetTo = item.type === 'community' && !isAuthenticated ? '/login' : item.to

                return (
                  <NavLink
                    key={item.label}
                    to={targetTo}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) => {
                      const active =
                        item.type === 'community'
                          ? location.pathname.startsWith('/sakhicircle')
                          : isActive
                      return `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                        active
                          ? 'bg-purple-700 text-white'
                          : 'text-navy-800 hover:bg-lavender-50 hover:text-purple-700'
                      }`
                    }}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </div>

            <div className="sm:hidden pt-2 flex items-center gap-2.5">
              {isAuthenticated ? (
                <>
                  <Link
                    to={accountTo}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-purple-900 border border-lavender-300 bg-lavender-50/80 min-w-0"
                  >
                    <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      {initials}
                    </span>
                    <span className="truncate">{isAdmin ? 'Admin Console' : displayName}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Sign out mobile"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-700 border border-red-200 bg-red-50/70 hover:bg-red-600 hover:text-white cursor-pointer shrink-0"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-purple-800 border border-lavender-300 bg-white"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-700 to-purple-600"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>Register</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
