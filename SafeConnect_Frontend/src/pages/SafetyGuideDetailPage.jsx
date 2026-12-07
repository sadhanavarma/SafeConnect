import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ListChecks } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { fetchPublishedGuideBySlug } from '../services/resourcesService'

function SafetyGuideDetailPage() {
  const { slug } = useParams()
  const [guide, setGuide] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    setLoading(true)
    fetchPublishedGuideBySlug(slug, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setGuide(data)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setGuide(null)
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

  if (!guide) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-purple-900">Safety Guide Not Found</h1>
          <Link
            to="/safety-resources/guides"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-700 text-white text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Safety Guides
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
            to="/safety-resources/guides"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-lavender-200 text-xs sm:text-sm font-semibold text-purple-800 hover:bg-lavender-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Safety Guides
          </Link>
        </div>

        <section className="rounded-3xl bg-gradient-to-r from-lavender-100/90 via-lavender-50 to-white border border-lavender-200 shadow-card p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lavender-200 text-xs font-bold uppercase tracking-wider text-purple-800">
            <ListChecks className="h-3.5 w-3.5 text-purple-600" />
            Quick Safety Guide
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-purple-900">
            {guide.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-navy-700 leading-relaxed">
            {guide.summary}
          </p>
        </section>

        {(guide.steps || []).length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900">Step-by-Step Guidance</h2>
            <ol className="mt-4 space-y-3">
              {guide.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl bg-lavender-50/50 border border-lavender-100 p-4 text-sm text-navy-800"
                >
                  <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {(guide.checklist || []).length > 0 && (
          <section className="rounded-2xl bg-lavender-50 border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-purple-900">Quick Action Checklist</h2>
            <ul className="mt-3 space-y-2.5">
              {guide.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-navy-800">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-lavender-200 flex flex-wrap gap-3">
              <Link
                to="/safety-resources/helplines"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
              >
                View Emergency Helplines
              </Link>
              <Link
                to="/complaint-draft"
                className="px-4 py-2 rounded-xl bg-white border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs font-bold transition-colors"
              >
                Open Complaint Draft Generator
              </Link>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default SafetyGuideDetailPage
