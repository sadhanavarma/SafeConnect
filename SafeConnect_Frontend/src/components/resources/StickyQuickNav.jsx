import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  BookText,
  Compass,
  Download,
  ListChecks,
  PhoneCall,
  Shield,
} from 'lucide-react'

const SUB_NAV_ITEMS = [
  { to: '/safety-resources', label: 'Overview', icon: Compass, end: true },
  { to: '/safety-resources/topics', label: 'Topics', icon: Shield },
  { to: '/safety-resources/learning', label: 'Learning', icon: BookOpen },
  { to: '/safety-resources/guides', label: 'Guides', icon: ListChecks },
  { to: '/safety-resources/helplines', label: 'Helplines', icon: PhoneCall },
  { to: '/safety-resources/articles', label: 'Articles', icon: BookText },
  { to: '/safety-resources/downloads', label: 'Downloads', icon: Download },
]

function StickyQuickNav() {
  return (
    <nav
      aria-label="Safety Resources navigation"
      className="sticky top-16 sm:top-[73px] z-30 w-full bg-white/95 backdrop-blur-md border-y border-lavender-200/80 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start lg:justify-center gap-1.5 sm:gap-2 py-2.5 overflow-x-auto no-scrollbar">
          {SUB_NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? 'bg-purple-700 text-white shadow-xs'
                      : 'text-navy-700 bg-lavender-50 hover:bg-lavender-100 hover:text-purple-800'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {item.label}
              </NavLink>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default StickyQuickNav
