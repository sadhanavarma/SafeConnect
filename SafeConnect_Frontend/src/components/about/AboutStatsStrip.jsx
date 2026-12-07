import { useEffect, useState } from 'react'
import { FileCheck2, Handshake, ShieldCheck, Users } from 'lucide-react'
import { INITIAL_PLATFORM_STATS } from '../../data/homeData'
import { fetchPlatformStats } from '../../services/homeService'

const STAT_ICONS = {
  Users,
  Handshake,
  FileCheck2,
  ShieldCheck,
}

function AboutStatsStrip() {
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
      aria-label="SafeConnect database statistics"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-lavender-100 via-lavender-50 to-lavender-100 border border-lavender-200 shadow-card px-5 py-4 sm:px-7 sm:py-5">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 flex-1">
            {stats.map((item) => {
              const Icon = STAT_ICONS[item.iconName] || ShieldCheck
              return (
                <div key={item.key} className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-white border border-lavender-200 text-purple-700 flex items-center justify-center shadow-xs shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xl sm:text-2xl font-extrabold text-purple-900 leading-none">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-navy-700 truncate">
                      {item.label}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="hidden xl:flex flex-col items-end text-right shrink-0 pl-4 border-l border-lavender-200/80">
            <p className="font-handwritten text-xl leading-tight text-purple-800">
              Safe Digital Spaces, Stronger Communities ♡
            </p>
            {unavailable && (
              <span className="text-[10px] text-navy-600 mt-0.5">
                Awaiting live database metrics
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutStatsStrip
