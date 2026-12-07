import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react'
import GetHelpLayout from '../../components/gethelp/GetHelpLayout.jsx'
import { fetchHelpProblemBySlug, fetchHelpProblems } from '../../services/resourcesService'

function ProblemDetailPage() {
  const { slug } = useParams()
  const [problem, setProblem] = useState(null)
  const [others, setOthers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    setLoading(true)

    Promise.allSettled([
      fetchHelpProblemBySlug(slug, controller.signal),
      fetchHelpProblems(controller.signal),
    ]).then(([detailRes, listRes]) => {
      if (controller.signal.aborted) return

      if (detailRes.status === 'fulfilled') {
        setProblem(detailRes.value)
      } else {
        setProblem(null)
      }

      if (listRes.status === 'fulfilled') {
        setOthers(listRes.value.filter((item) => item.slug !== slug).slice(0, 3))
      }
      setLoading(false)
    })

    return () => controller.abort()
  }, [slug])

  if (loading) {
    return (
      <GetHelpLayout
        badge="Learn About Your Problem"
        title="Loading Problem Guide..."
        description="Fetching structured guidance from SafeConnect..."
        breadcrumbLabel="Loading"
        backTo="/get-help/problems"
        backLabel="All Problem Guides"
      >
        <div className="h-56 rounded-3xl bg-white border border-lavender-200 animate-pulse" />
      </GetHelpLayout>
    )
  }

  if (!problem) {
    return (
      <GetHelpLayout
        badge="Guide Not Found"
        title="Problem Guide Not Available"
        description="The requested guide could not be found."
        breadcrumbLabel="Not Found"
        backTo="/get-help/problems"
        backLabel="All Problem Guides"
      >
        <div className="rounded-3xl bg-white border border-lavender-200 p-8 text-center">
          <Link
            to="/get-help/problems"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-700 text-white text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse All 8 Guides
          </Link>
        </div>
      </GetHelpLayout>
    )
  }

  return (
    <GetHelpLayout
      badge={`${problem.safetyDomain || 'Safety'} · ${problem.categoryTag}`}
      title={problem.title}
      description={problem.shortSummary}
      breadcrumbLabel={problem.title}
      backTo="/get-help/problems"
      backLabel="All Problem Guides"
    >
      {/* 1. What the Problem Means */}
      <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7 space-y-2.5">
        <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-purple-600" />
          What {problem.title} Means
        </h2>
        <p className="text-sm sm:text-[15px] text-navy-700 leading-relaxed">{problem.whatIsIt}</p>
      </section>

      {/* 2. Common Warning Signs */}
      {(problem.signsAndExamples || []).length > 0 && (
        <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7 space-y-3">
          <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-purple-600" />
            Common Warning Signs
          </h2>
          <ul className="space-y-2.5">
            {problem.signsAndExamples.map((sign) => (
              <li
                key={sign}
                className="flex items-start gap-2.5 rounded-xl bg-lavender-50/70 border border-lavender-200 px-4 py-3 text-xs sm:text-sm text-navy-800"
              >
                <ShieldAlert className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Real-Life Examples */}
      {(problem.realLifeExamples || []).length > 0 && (
        <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7 space-y-4">
          <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-purple-600" />
            Real-Life Examples
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problem.realLifeExamples.map((ex) => (
              <div
                key={ex.title}
                className="rounded-2xl bg-lavender-50/70 border border-lavender-200 p-5 space-y-2.5"
              >
                <h3 className="text-sm sm:text-base font-extrabold text-purple-900">
                  {ex.title}
                </h3>
                <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
                  <span className="font-bold text-navy-900">Example Situation:</span>{' '}
                  {ex.scenario}
                </p>
                <p className="text-xs sm:text-sm text-purple-900 leading-relaxed bg-white rounded-xl p-3 border border-lavender-200">
                  <span className="font-bold">Safe Response:</span> {ex.response}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Why It Is Harmful */}
      <section className="rounded-2xl bg-lavender-50/80 border border-lavender-200 shadow-card p-6 sm:p-7 space-y-2.5">
        <h2 className="text-xl font-extrabold text-purple-900">Why It Is Harmful</h2>
        <p className="text-sm sm:text-[15px] text-navy-800 leading-relaxed">{problem.whyHarmful}</p>
      </section>

      {/* 5. Practical Steps */}
      {(problem.stepsToTake || []).length > 0 && (
        <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7 space-y-3">
          <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Practical Steps You Can Take
          </h2>
          <ol className="space-y-3">
            {problem.stepsToTake.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl bg-lavender-50/50 border border-lavender-100 p-4 text-xs sm:text-sm text-navy-800"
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

      {/* 6. Where to Seek Assistance */}
      {(problem.whereToSeekHelp || []).length > 0 && (
        <section className="rounded-2xl bg-lavender-50 border border-lavender-200 shadow-card p-6 sm:p-7 space-y-4">
          <h2 className="text-xl font-extrabold text-purple-900">Where to Seek Assistance</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {problem.whereToSeekHelp.map((ch) => (
              <div
                key={ch.label}
                className="bg-white rounded-2xl border border-lavender-200 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-purple-900">{ch.label}</h3>
                  <p className="mt-1 text-xs text-navy-600">{ch.detail}</p>
                </div>

                {ch.tel && (
                  <a
                    href={`tel:${ch.tel}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Call {ch.tel}
                  </a>
                )}

                {ch.url && (
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900"
                  >
                    Visit Official Portal
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {ch.to && (
                  <Link
                    to={ch.to}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900"
                  >
                    Open Resource
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="pt-2">
          <h2 className="text-base font-extrabold text-purple-900 mb-3">
            Explore Other Problem Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/get-help/problems/${item.slug}`}
                className="bg-white rounded-2xl border border-lavender-200 p-4 hover:border-purple-400 transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-bold text-purple-900">{item.title}</span>
                <ArrowRight className="h-4 w-4 text-purple-600 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </GetHelpLayout>
  )
}

export default ProblemDetailPage
