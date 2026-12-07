import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, LifeBuoy } from 'lucide-react'

function ResourcesHero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#f3edff] via-[#faf8ff] to-[#ebe3ff] border-b border-lavender-200/80">
      <div
        aria-hidden="true"
        className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-purple-200/35 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-8 -top-16 h-64 w-64 rounded-full bg-lavender-200/50 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-11 sm:pt-9 sm:pb-12 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* Left Side */}
          <div className="lg:col-span-6 space-y-4 min-w-0 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 border border-lavender-300 text-xs font-bold uppercase tracking-widest text-purple-800 shadow-xs">
              <BookOpenCheck className="h-3.5 w-3.5 text-purple-600" />
              SAFETY RESOURCES
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-purple-900 leading-[1.15]">
              Learn. Be Aware.{' '}
              <span className="text-purple-600">Stay Safe.</span>
            </h1>

            <p className="text-sm sm:text-base text-navy-700 leading-relaxed max-w-xl">
              Your trusted space for personal safety, digital awareness and practical guidance.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/safety-resources/topics"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 hover:from-purple-900 hover:to-purple-700 shadow-soft hover:-translate-y-0.5 transition-all"
              >
                Explore Safety Topics
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/get-help"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm sm:text-base font-semibold text-purple-800 bg-white border-2 border-purple-300 hover:border-purple-500 hover:bg-lavender-50 shadow-xs hover:-translate-y-0.5 transition-all"
              >
                <LifeBuoy className="h-4 w-4 text-purple-600" />
                Get Safety Help
                <ArrowRight className="h-4 w-4 text-purple-600" />
              </Link>
            </div>
          </div>

          {/* Right Side Illustration */}
          <div className="lg:col-span-6 min-w-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[470px] rounded-3xl overflow-hidden shadow-card border border-lavender-200/80 bg-[#f4eeff]">
              <img
                src="/images/hero-safety-illustration.jpg"
                alt="Confident young Indian woman standing in front of a protective purple safety shield with a checkmark and soft lavender city skyline"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ResourcesHero
