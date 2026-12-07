import {
  BookOpen,
  Handshake,
  Heart,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { CORE_VALUES } from '../../data/aboutData'

const VALUE_ICONS = {
  ShieldCheck,
  Handshake,
  Users,
  Lock,
  BookOpen,
  Heart,
}

function CoreValuesSection() {
  return (
    <section className="h-full rounded-2xl bg-white border border-lavender-200/90 shadow-card p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-extrabold text-purple-900">
          Our Core Values
        </h2>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
          {CORE_VALUES.map((value) => {
            const Icon = VALUE_ICONS[value.iconName] || ShieldCheck
            return (
              <div key={value.id} className="group flex items-start gap-3">
                <div className="h-11 w-11 rounded-full bg-lavender-100 border border-lavender-200/70 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-purple-900 leading-snug group-hover:text-purple-700 transition-colors">
                    {value.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-navy-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CoreValuesSection
