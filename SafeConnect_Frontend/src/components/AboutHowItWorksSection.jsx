import { ShieldCheck, Sparkles } from 'lucide-react'
import { HOW_IT_WORKS_STEPS } from '../data/homeData'

function AboutHowItWorksSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* About Us Card */}
        <div
          id="about"
          className="lg:col-span-5 h-full scroll-mt-24 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100 text-purple-800 text-xs font-semibold">
              <ShieldCheck className="h-3.5 w-3.5" />
              About SafeConnect
            </div>
            <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-purple-900">
              Practical Digital Safety &amp; Guided Action
            </h2>
            <p className="mt-3 text-sm text-navy-700 leading-relaxed">
              SafeConnect empowers school students, college students, and working professionals to
              recognize cyber harassment, deepfakes, identity misuse, and online fraud early—and
              respond calmly with structured checklists and verified resources.
            </p>
          </div>

          <div className="mt-5 rounded-2xl bg-lavender-50 border border-lavender-200 p-4 text-xs text-navy-700">
            <span className="font-bold text-purple-900">Privacy Note:</span> SafeConnect does not
            store intimate media and clearly informs users that complaint drafts must be submitted
            to official authorities directly.
          </div>
        </div>

        {/* How It Works Card */}
        <div
          id="how-it-works"
          className="lg:col-span-7 h-full scroll-mt-24 bg-gradient-to-br from-lavender-50 via-white to-lavender-100/70 rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-lavender-200 text-purple-800 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            How It Works
          </div>
          <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-purple-900">
            Three Clear Steps When You Need Support
          </h2>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-lavender-200 p-4 shadow-xs"
              >
                <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-purple-700 text-white text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-purple-900">{item.title}</h3>
                <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutHowItWorksSection
