import { useEffect, useState } from 'react'
import { FileCheck2, Handshake, ShieldCheck, Users } from 'lucide-react'
import { INITIAL_PLATFORM_STATS } from '../data/homeData'
import { fetchPlatformStats } from '../services/homeService'

const STAT_ICONS = {
  Users,
  Handshake,
  FileCheck2,
  ShieldCheck,
}

function StatsSection() {
  const [stats, setStats] = useState(INITIAL_PLATFORM_STATS)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetchPlatformStats(controller.signal).then((result) => {
      if (!controller.signal.aborted) {
        setStats(result.stats)
        setUnavailable(result.unavailable)
      }
    })

    return () => controller.abort()
  }, [])

  return (
    <section
      aria-label="Platform statistics"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-lavender-100 via-lavender-50 to-lavender-100 border border-lavender-200 shadow-card px-6 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {stats.map((item) => {
            const Icon = STAT_ICONS[item.iconName] || ShieldCheck
            return (
              <div
                key={item.key}
                className="flex items-center justify-center lg:justify-start gap-3.5"
              >
                <div className="h-12 w-12 rounded-full bg-white border border-lavender-200 text-purple-700 flex items-center justify-center shadow-xs shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-purple-900 leading-none">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-navy-700">
                    {item.label}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-3 text-center lg:text-right text-[11px] text-navy-600">
          {unavailable
            ? 'Live backend metrics unavailable — displaying initial database count (0).'
            : 'Live counts synchronized from SafeConnect database.'}
        </p>
      </div>
    </section>
  )
}

export default StatsSection
