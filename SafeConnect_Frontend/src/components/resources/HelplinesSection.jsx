import { ExternalLink, PhoneCall, ShieldAlert } from 'lucide-react'
import { VERIFIED_HELPLINES } from '../../data/safetyResourcesData'

function HelplinesSection() {
  return (
    <section
      id="emergency-helplines"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-20"
    >
      <div className="rounded-3xl bg-lavender-50/80 border border-lavender-200 shadow-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-purple-700">
              <ShieldAlert className="h-3.5 w-3.5" />
              Official Indian Government Sources
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-purple-900">
              Emergency &amp; Important Helplines
            </h2>
          </div>
          <p className="text-xs text-navy-600">
            Verified national helpline numbers and official reporting portals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {VERIFIED_HELPLINES.map((helpline) => (
            <div
              key={helpline.id}
              className="h-full bg-white rounded-2xl border border-lavender-200 p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-2xl font-extrabold text-purple-800 tracking-tight">
                    {helpline.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[10px] font-bold shrink-0">
                    {helpline.availability}
                  </span>
                </div>

                <h3 className="mt-2 text-sm sm:text-base font-bold text-navy-900">
                  {helpline.name}
                </h3>
                <p className="text-[11px] font-semibold text-purple-700 mt-0.5">
                  {helpline.authority}
                </p>
                <p className="mt-2 text-xs text-navy-600 leading-relaxed">
                  {helpline.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-lavender-100 flex flex-wrap items-center gap-2">
                <a
                  href={helpline.telHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  Call {helpline.number}
                </a>

                {helpline.portalUrl && (
                  <a
                    href={helpline.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs font-semibold transition-colors"
                  >
                    {helpline.portalLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HelplinesSection
