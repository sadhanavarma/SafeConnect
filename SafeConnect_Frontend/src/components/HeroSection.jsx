import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, LifeBuoy, Shield } from 'lucide-react'

function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#f4eeff] via-[#faf8ff] to-[#efe7ff] border-b border-lavender-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-8 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center lg:min-h-[430px] xl:min-h-[460px] gap-6 lg:gap-10">
          {/* Left Column (50%): Hero Badge, Heading, Subtitle, Description & Actions */}
          <div className="lg:col-span-6 lg:py-10 space-y-4 min-w-0 animate-fade-in-up text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-lavender-300 shadow-xs text-xs sm:text-sm font-semibold text-purple-800 max-w-full">
              <Shield className="h-4 w-4 text-purple-600 shrink-0" />
              <span className="truncate sm:whitespace-normal">
                A Safer, More Supportive Digital Space for Everyone
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-[2.7rem] font-extrabold tracking-tight text-purple-900 leading-[1.14]">
              Your Safety Matters.{' '}
              <span className="text-purple-600">Your Voice Matters.</span>
            </h1>

            <p className="text-xs sm:text-sm font-semibold tracking-wide text-purple-800/90">
              Learn &bull; Get Help &bull; Draft Reports &bull; Find Support &bull; Stay Protected
            </p>

            <p className="text-sm sm:text-[15px] text-navy-800 leading-relaxed max-w-xl">
              SafeConnect is a dedicated digital safety and student support platform built for
              school students, college students, and working professionals. Understand online risks,
              follow clear action checklists, prepare incident drafts privately, and locate trusted
              support resources.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/get-help"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 hover:from-purple-900 hover:to-purple-700 shadow-soft hover:-translate-y-0.5 transition-all"
              >
                <LifeBuoy className="h-4 w-4 shrink-0" />
                Get Help Now
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>

              <Link
                to="/learning"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm sm:text-base font-semibold text-purple-800 bg-white/95 border-2 border-purple-300 hover:border-purple-500 hover:bg-lavender-50 shadow-xs hover:-translate-y-0.5 transition-all"
              >
                <BookOpen className="h-4 w-4 text-purple-600 shrink-0" />
                Explore Safety Learning
              </Link>
            </div>
          </div>

          {/* Right Column (50%): Realistic SafeConnect Girls & Shield Image */}
          <div className="lg:col-span-6 lg:self-end flex items-end justify-center min-w-0">
            <div className="relative w-full overflow-hidden rounded-2xl lg:rounded-none flex justify-center">
              <img
                src="/images/hero-girls-safety.jpg"
                alt="Three confident Indian students and young women standing together in front of a protective purple SafeConnect shield"
                className="w-full h-auto object-contain lg:h-[420px] xl:h-[450px] lg:object-cover lg:object-right-bottom block lg:[mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_97%,transparent_100%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
