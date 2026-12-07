import { CheckCircle2, ShieldCheck } from 'lucide-react'

function GuidelinesCard({ guidelines, loading }) {
  return (
    <aside
      id="community-guidelines"
      className="rounded-3xl bg-white border border-lavender-200 shadow-card p-5 sm:p-6 space-y-4"
    >
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-extrabold text-purple-900">Community Guidelines</h2>
          <p className="text-[11px] text-navy-600">Keeping SakhiCircle safe and respectful</p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-2.5">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-10 rounded-xl bg-lavender-50 animate-pulse" />
          ))}
        </div>
      ) : guidelines.length === 0 ? (
        <p className="text-xs text-navy-600">No active guidelines configured yet.</p>
      ) : (
        <ul className="space-y-3">
          {guidelines.map((rule) => (
            <li
              key={rule.id}
              className="rounded-2xl bg-lavender-50/60 border border-lavender-200/80 p-3 flex items-start gap-2.5"
            >
              <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-purple-900">{rule.title}</p>
                <p className="text-[11px] text-navy-700 leading-relaxed mt-0.5">{rule.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default GuidelinesCard
