import {
  Bell,
  Bookmark,
  Home,
  LogOut,
  MessageCircleHeart,
  ShieldCheck,
  User,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'feed', label: 'Home / Community Feed', icon: Home },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'saved', label: 'Saved Posts', icon: Bookmark },
  { id: 'guidelines', label: 'Community Guidelines', icon: ShieldCheck },
]

function SakhiNavSidebar({
  activeSection,
  onNavigate,
  onLogout,
  notificationCount = 0,
  savedCount = 0,
}) {
  return (
    <aside
      aria-label="SakhiCircle navigation"
      className="flex flex-col py-1 pl-2 space-y-5"
    >
      {/* SakhiCircle Logo */}
      <div className="flex items-center gap-2.5 px-3">
        <div className="h-9 w-9 rounded-xl bg-purple-700 text-white flex items-center justify-center shrink-0">
          <MessageCircleHeart className="h-5 w-5" />
        </div>
        <span className="text-lg font-extrabold tracking-tight text-purple-900">
          SakhiCircle
        </span>
      </div>

      {/* Vertical Social-Media Navigation */}
      <nav className="flex flex-col space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activeSection === item.id
          const badge =
            item.id === 'notifications' && notificationCount > 0
              ? notificationCount
              : item.id === 'saved' && savedCount > 0
                ? savedCount
                : null

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer ${
                active
                  ? 'bg-lavender-100 text-purple-800 font-bold'
                  : 'text-navy-700 font-medium hover:bg-lavender-100/60 hover:text-purple-800'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`h-5 w-5 shrink-0 ${active ? 'text-purple-700' : 'text-navy-500'}`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {badge !== null && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                    active ? 'bg-purple-700 text-white' : 'bg-lavender-200/80 text-purple-900'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Subtle Divider & Logout */}
      <div className="pt-3 border-t border-lavender-200/80">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-navy-600 hover:bg-red-50/80 hover:text-red-700 transition-colors cursor-pointer"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default SakhiNavSidebar
