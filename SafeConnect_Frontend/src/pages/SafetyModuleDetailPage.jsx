import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, CheckCircle2, Clock, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import InteractiveQuiz from '../components/resources/InteractiveQuiz.jsx'
import { fetchPublishedModuleBySlug } from '../services/resourcesService'

function SafetyModuleDetailPage() {
  const { slug } = useParams()
  const [moduleData, setModuleData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    setLoading(true)
    fetchPublishedModuleBySlug(slug, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setModuleData(data)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setModuleData(null)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12">
          <div className="h-52 rounded-3xl bg-white border border-lavender-200 animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  if (!moduleData) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-purple-900">Learning Module Not Found</h1>
          <Link
            to="/safety-resources/learning"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-700 text-white text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Learning Modules
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <Link
            to="/safety-resources/learning"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-lavender-200 text-xs sm:text-sm font-semibold text-purple-800 hover:bg-lavender-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Learning Modules
          </Link>
        </div>

        <section className="rounded-3xl bg-gradient-to-r from-lavender-100/90 via-lavender-50 to-white border border-lavender-200 shadow-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lavender-200 text-xs font-bold text-purple-800">
              <BookOpen className="h-3.5 w-3.5 text-purple-600" />
              {moduleData.badge}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-navy-600">
              <Clock className="h-3.5 w-3.5 text-purple-600" />
              {moduleData.duration}
            </span>
          </div>

          <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold text-purple-900">
            {moduleData.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-navy-700 leading-relaxed">
            {moduleData.shortIntro}
          </p>
        </section>

        {(moduleData.learningSections || []).length > 0 && (
          <section className="space-y-4">
            {moduleData.learningSections.map((section) => (
              <div
                key={section.heading}
                className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6"
              >
                <h2 className="text-lg font-extrabold text-purple-900">{section.heading}</h2>
                <p className="mt-2 text-sm text-navy-700 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </section>
        )}

        {(moduleData.scenarios || []).length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900">Real-Life Scenarios</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {moduleData.scenarios.map((item) => (
                <div
                  key={item.situation}
                  className="rounded-2xl bg-lavender-50/75 border border-lavender-200 p-5 space-y-2.5"
                >
                  <p className="text-xs sm:text-sm text-navy-800 leading-relaxed">
                    <span className="font-bold text-purple-900">Scenario:</span> {item.situation}
                  </p>
                  <p className="text-xs sm:text-sm text-navy-800 leading-relaxed bg-white rounded-xl p-3 border border-lavender-200">
                    <span className="font-bold text-purple-700">What to Do:</span> {item.guidance}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {(moduleData.takeaways || []).length > 0 && (
          <section className="rounded-2xl bg-lavender-50 border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Important Takeaways
            </h2>
            <ul className="mt-4 space-y-2.5">
              {moduleData.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-navy-800">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(moduleData.quiz || []).length > 0 && (
          <InteractiveQuiz questions={moduleData.quiz} moduleTitle={moduleData.title} />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default SafetyModuleDetailPage
