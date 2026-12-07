import { CheckSquare, ShieldCheck } from 'lucide-react'

const CHECKLIST_ITEMS = [
  'Understand Online Risks',
  'Access Step-by-Step Help',
  'Draft Incident Reports',
  'Explore Safety Resources',
  'Connect with Support',
]

export function HowWeHelpCard({ className = '' }) {
  return (
    <div
      className={`bg-white/95 backdrop-blur-sm rounded-2xl border border-lavender-200/90 shadow-card p-4 sm:p-5 text-left ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-lavender-100">
        <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
          How We Help
        </span>
        <ShieldCheck className="h-4 w-4 text-purple-600 shrink-0" />
      </div>
      <ul className="space-y-2.5">
        {CHECKLIST_ITEMS.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-navy-900 leading-snug"
          >
            <CheckSquare className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function HeroIllustration() {
  return (
    <div className="lg:hidden mt-6 flex flex-col sm:flex-row items-center gap-4 w-full min-w-0">
      <div className="w-full sm:flex-1 min-w-0">
        <img
          src="/images/hero-girls-safety.jpg"
          alt="Three confident Indian students and young women standing together in front of a protective purple SafeConnect shield"
          className="w-full h-auto object-contain block"
        />
      </div>
      <HowWeHelpCard className="w-full max-w-[280px] sm:w-[230px] shrink-0" />
    </div>
  )
}

export default HeroIllustration
