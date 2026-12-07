import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, LifeBuoy, ShieldCheck, Sparkles } from 'lucide-react'

const COMPACT_GUIDELINES = [
  'Respect every member.',
  'No bullying or harassment.',
  'Protect personal information.',
  'Respect anonymous users.',
]

function SakhiSupportSidebar({ safetyReminder, onOpenGuidelines }) {
  return (
    <aside aria-label="Community support" className="flex flex-col gap-4">
      {/* 1. Community Guidelines */}
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-purple-700 shrink-0" />
          <h2 className="text-sm font-extrabold text-purple-950">Community Guidelines</h2>
        </div>

        <ul className="space-y-1.5">
          {COMPACT_GUIDELINES.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-navy-700">
              <CheckCircle2 className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpenGuidelines}
          className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:text-purple-900 hover:underline cursor-pointer"
        >
          View Guidelines
          <ArrowRight className="h-3 w-3" />
        </button>
      </section>

      {/* 2. Daily Safety Reminder */}
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-purple-700 shrink-0" />
          <h2 className="text-sm font-extrabold text-purple-950">Daily Safety Reminder</h2>
        </div>

        {safetyReminder ? (
          <>
            <p className="text-xs font-bold text-purple-900">{safetyReminder.title}</p>
            <p className="text-xs text-navy-600 leading-relaxed line-clamp-3">
              {safetyReminder.description}
            </p>
            <Link
              to={safetyReminder.to}
              className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:text-purple-900 hover:underline"
            >
              Read Safety Resource
              <ArrowRight className="h-3 w-3" />
            </Link>
          </>
        ) : (
          <>
            <p className="text-xs text-navy-600 leading-relaxed">
              Review practical checklists and digital privacy habits in SafeConnect Safety Resources.
            </p>
            <Link
              to="/safety-resources"
              className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:text-purple-900 hover:underline"
            >
              Explore Safety Resources
              <ArrowRight className="h-3 w-3" />
            </Link>
          </>
        )}
      </section>

      {/* 3. Need Help? */}
      <section className="rounded-2xl bg-lavender-50/75 border border-lavender-200/90 shadow-xs p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <LifeBuoy className="h-4 w-4 text-purple-700 shrink-0" />
          <h2 className="text-sm font-extrabold text-purple-950">Need Help?</h2>
        </div>
        <p className="text-xs text-navy-600 leading-relaxed">
          Explore practical guidance, official reporting portals and support resources.
        </p>
        <Link
          to="/get-help"
          className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
        >
          Open Get Help
        </Link>
      </section>
    </aside>
  )
}

export default SakhiSupportSidebar
