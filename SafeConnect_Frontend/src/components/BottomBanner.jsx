import { Link } from 'react-router-dom'
import { ArrowRight, LifeBuoy, ShieldCheck } from 'lucide-react'

function BottomBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900 via-purple-700 to-purple-500 text-white shadow-soft px-6 py-8 sm:px-10 sm:py-10">
        {/* Subtle Decorative Circles & Shield Motif */}
        <div
          aria-hidden="true"
          className="absolute -left-10 -bottom-12 h-44 w-44 rounded-full bg-lavender-300/20 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-8 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl pointer-events-none"
        />

        <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="hidden sm:flex h-14 w-14 rounded-2xl bg-white/15 border border-white/25 items-center justify-center shrink-0">
              <ShieldCheck className="h-7 w-7 text-lavender-100" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Together, We Can Build a Safer Digital World.
              </h2>
              <p className="mt-1.5 text-sm text-lavender-100 max-w-2xl">
                Facing online harassment, fake profiles, or cyber fraud? Get clear guidance,
                evidence checklists, and official reporting steps right away.
              </p>
            </div>
          </div>

          <Link
            to="/get-help"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-purple-900 font-bold text-sm sm:text-base shadow-md hover:bg-lavender-50 hover:-translate-y-0.5 transition-all shrink-0"
          >
            <LifeBuoy className="h-4 w-4 text-purple-700" />
            Get Help
            <ArrowRight className="h-4 w-4 text-purple-700" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BottomBanner
