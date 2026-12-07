import { CheckCircle2, ShieldCheck } from 'lucide-react'

function GuidelinesViewSection({ guidelines, loading }) {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-purple-700" />
          <h1 className="text-xl font-extrabold text-purple-950">SakhiCircle Community Guidelines</h1>
        </div>
        <p className="text-xs sm:text-sm text-navy-600 mt-1">
          Every member helps keep SakhiCircle safe, supportive, and respectful.
        </p>
      </section>

      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-5 space-y-3">
        {loading ? (
          <div className="space-y-2.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 rounded-xl bg-lavender-50 animate-pulse" />
            ))}
          </div>
        ) : guidelines.length === 0 ? (
          <p className="text-sm text-navy-600">No active guidelines configured.</p>
        ) : (
          guidelines.map((rule) => (
            <div
              key={rule.id}
              className="rounded-xl bg-lavender-50/50 border border-lavender-200/80 p-4 flex items-start gap-3"
            >
              <CheckCircle2 className="h-4 w-4 text-purple-700 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-extrabold text-purple-950">{rule.title}</h2>
                <p className="text-xs sm:text-sm text-navy-700 leading-relaxed mt-0.5">
                  {rule.description}
                </p>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default GuidelinesViewSection
