import { Link } from 'react-router-dom'
import { ArrowRight, Laptop, PhoneCall, Scale, Shield } from 'lucide-react'

const QUICK_ACCESS_ITEMS = [
  {
    id: 'personal-safety',
    title: 'Personal Safety',
    description: 'Situational awareness and everyday boundary habits.',
    icon: Shield,
    to: '/safety-resources/personal-safety',
  },
  {
    id: 'digital-safety',
    title: 'Digital Safety',
    description: 'Stop cyber harassment, scams, and account hijacking.',
    icon: Laptop,
    to: '/safety-resources/online-harassment',
  },
  {
    id: 'legal-rights',
    title: 'Legal Rights',
    description: 'Know reporting channels, POSH ICC, and Zero FIR rights.',
    icon: Scale,
    to: '/safety-resources/legal-rights',
  },
  {
    id: 'emergency-help',
    title: 'Emergency Help',
    description: 'Access verified 24x7 Indian government helplines.',
    icon: PhoneCall,
    to: '/safety-resources/helplines',
  },
]

function QuickAccessBar() {
  return (
    <section
      aria-label="Quick safety access"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-10 pb-2"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
        {QUICK_ACCESS_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.id} to={item.to} className="block h-full">
              <div className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all duration-200">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-purple-900 group-hover:text-purple-700 transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-navy-600 leading-snug">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-purple-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default QuickAccessBar
