import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  FileText,
  Handshake,
  LifeBuoy,
  ShieldAlert,
} from 'lucide-react'
import { FEATURE_CARDS } from '../data/homeData'

const ICON_MAP = {
  LifeBuoy,
  BookOpenCheck,
  FileText,
  Handshake,
  ShieldAlert,
}

function FeatureCards() {
  return (
    <section
      id="safety-resources"
      aria-label="Platform core features"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 items-stretch">
        {FEATURE_CARDS.map((card) => {
          const Icon = ICON_MAP[card.iconName] || ShieldAlert
          return (
            <Link
              key={card.id}
              to={card.to}
              className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-4 flex items-center justify-between gap-2.5 hover:-translate-y-1 hover:border-purple-400 hover:shadow-soft transition-all duration-200 min-w-0"
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="h-10 w-10 rounded-full bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-bold text-purple-900 leading-snug group-hover:text-purple-700 transition-colors">
                    {card.title}
                  </h2>
                  <p className="mt-1 text-xs text-navy-600 leading-relaxed line-clamp-3">
                    {card.description}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="h-7 w-7 rounded-full border border-lavender-300 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600 transition-colors"
              >
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default FeatureCards
