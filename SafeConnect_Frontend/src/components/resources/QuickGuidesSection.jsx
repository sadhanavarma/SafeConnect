import { Link } from 'react-router-dom'
import { ArrowRight, Flag, FolderCheck, Lock, Navigation, Siren, UserX } from 'lucide-react'
import { QUICK_SAFETY_GUIDES } from '../../data/safetyResourcesData'

const GUIDE_ICONS = {
  Siren,
  Lock,
  UserX,
  Flag,
  FolderCheck,
  Navigation,
}

function QuickGuidesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="rounded-3xl bg-white border border-lavender-200 shadow-card p-6 sm:p-8">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
            Action Checklists
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-purple-900">
            Quick Safety Guides
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-navy-600">
            Clear step-by-step answers for common safety situations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {QUICK_SAFETY_GUIDES.map((guide) => {
            const Icon = GUIDE_ICONS[guide.iconName] || Siren
            return (
              <Link
                key={guide.slug}
                to={`/safety-resources/guides/${guide.slug}`}
                className="group h-full rounded-2xl bg-lavender-50/70 border border-lavender-200 p-5 flex flex-col justify-between hover:bg-white hover:border-purple-400 hover:shadow-card transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-white border border-lavender-200 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-purple-900 leading-snug group-hover:text-purple-700">
                      {guide.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-lavender-200/70 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default QuickGuidesSection
