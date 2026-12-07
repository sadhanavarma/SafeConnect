import { Link } from 'react-router-dom'
import {
  Bell,
  Bookmark,
  Home,
  LifeBuoy,
  LogOut,
  MessageCircleHeart,
  Plus,
  ShieldCheck,
  User,
} from 'lucide-react'

const MOBILE_ITEMS = [
  { id: 'feed', label: 'Feed', icon: Home },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Alerts', icon: Bell },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'guidelines', label: 'Rules', icon: ShieldCheck },
]

export function SakhiMobileTopBar({ onOpenCreatePost, onLogout }) {
  return (
    <div className="lg:hidden flex items-center justify-between gap-2 rounded-2xl bg-white border border-lavender-200 shadow-xs px-4 py-2.5">
      <div className="flex items-center gap-2 min-w-0">
        <div className="h-8 w-8 rounded-lg bg-purple-700 text-white flex items-center justify-center shrink-0">
          <MessageCircleHeart className="h-4 w-4" />
        </div>
        <span className="text-sm font-extrabold text-purple-950 truncate">SakhiCircle</span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          to="/get-help"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-lavender-200 text-[11px] font-bold text-purple-800 hover:bg-lavender-50"
        >
          <LifeBuoy className="h-3.5 w-3.5" />
          Get Help
        </Link>
        <button
          type="button"
          onClick={onOpenCreatePost}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Create
        </button>
        <button
          type="button"
          onClick={onLogout}
          aria-label="Logout"
          className="p-1.5 rounded-lg border border-lavender-200 text-navy-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export function SakhiMobileBottomNav({ activeSection, onNavigate, notificationCount = 0 }) {
  return (
    <nav
      aria-label="SakhiCircle mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-lavender-200 px-2 py-1.5"
    >
      <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition-colors cursor-pointer ${
                active ? 'bg-purple-50 text-purple-800' : 'text-navy-600'
              }`}
            >
              <Icon className={`h-4 w-4 mb-0.5 ${active ? 'text-purple-700' : 'text-navy-500'}`} />
              <span>{item.label}</span>
              {item.id === 'notifications' && notificationCount > 0 && (
                <span className="absolute top-0.5 right-3 h-2 w-2 rounded-full bg-purple-700" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
