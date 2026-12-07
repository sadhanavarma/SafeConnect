import { Eye, Target } from 'lucide-react'

function MissionVisionSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Left Card: Our Mission */}
        <div className="rounded-2xl bg-gradient-to-r from-lavender-50 via-white to-lavender-50/70 border border-lavender-200/90 shadow-card px-5 py-5 sm:px-7 sm:py-6 flex items-center gap-4 sm:gap-5 hover:border-purple-300 transition-colors">
          <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-lavender-100 border border-lavender-200 text-purple-700 flex items-center justify-center shrink-0 shadow-xs">
            <Target className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">
              Our Mission
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-navy-700 leading-relaxed">
              To create safer digital experiences by helping people understand online risks,
              access practical guidance and find appropriate support.
            </p>
          </div>
        </div>

        {/* Right Card: Our Vision */}
        <div className="rounded-2xl bg-gradient-to-r from-lavender-50 via-white to-lavender-50/70 border border-lavender-200/90 shadow-card px-5 py-5 sm:px-7 sm:py-6 flex items-center gap-4 sm:gap-5 hover:border-purple-300 transition-colors">
          <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-lavender-100 border border-lavender-200 text-purple-700 flex items-center justify-center shrink-0 shadow-xs">
            <Eye className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">
              Our Vision
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-navy-700 leading-relaxed">
              A future where every student and professional can use digital platforms confidently,
              safely and responsibly.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionVisionSection
