import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  Flag,
  GraduationCap,
  HeartHandshake,
  Home,
  Laptop,
  MapPin,
  PhoneCall,
  Scale,
  Shield,
  ShieldAlert,
  XCircle,
  Zap,
} from 'lucide-react'
import Navbar from '../Navbar.jsx'
import Footer from '../Footer.jsx'
import { fetchPublishedTopicBySlug, fetchPublishedTopics } from '../../services/resourcesService'

const TOPIC_ICONS = {
  Shield,
  HeartHandshake,
  Laptop,
  Scale,
  Zap,
  Brain,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  Home,
}

function TopicPageLayout({ topic: initialTopic, slug: propSlug, children }) {
  const targetSlug = propSlug || initialTopic?.slug
  const [topic, setTopic] = useState(initialTopic || null)
  const [relatedTopics, setRelatedTopics] = useState([])
  const [loading, setLoading] = useState(Boolean(targetSlug))
  const [notAvailable, setNotAvailable] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [targetSlug])

  useEffect(() => {
    if (!targetSlug) return undefined
    const controller = new AbortController()
    setLoading(true)
    setNotAvailable(false)

    Promise.allSettled([
      fetchPublishedTopicBySlug(targetSlug, controller.signal),
      fetchPublishedTopics(controller.signal),
    ]).then(([topicRes, listRes]) => {
      if (controller.signal.aborted) return

      if (topicRes.status === 'fulfilled') {
        setTopic(topicRes.value)
        setNotAvailable(false)
      } else {
        setTopic(null)
        setNotAvailable(true)
      }

      if (listRes.status === 'fulfilled') {
        setRelatedTopics(
          listRes.value.filter((item) => item.slug !== targetSlug).slice(0, 3)
        )
      }
      setLoading(false)
    })

    return () => controller.abort()
  }, [targetSlug])

  if (loading && !topic) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12">
          <div className="h-56 rounded-3xl bg-white border border-lavender-200 animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  if (notAvailable || !topic) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-purple-900">
            Safety Topic Currently Unavailable
          </h1>
          <p className="mt-2 text-sm text-navy-600">
            This topic may have been unpublished or removed by an administrator.
          </p>
          <Link
            to="/safety-resources/topics"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-700 text-white text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse Available Safety Topics
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const TopicIcon = TOPIC_ICONS[topic.iconName] || Shield

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 space-y-6">
        {/* Breadcrumb & Back Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-navy-600"
          >
            <Link to="/" className="hover:text-purple-700 font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            <Link
              to="/safety-resources"
              className="hover:text-purple-700 font-medium transition-colors"
            >
              Safety Resources
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            <span className="font-bold text-purple-900" aria-current="page">
              {topic.title}
            </span>
          </nav>

          <Link
            to="/safety-resources"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-lavender-200 text-xs sm:text-sm font-semibold text-purple-800 hover:bg-lavender-50 transition-colors self-start sm:self-auto shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Safety Resources
          </Link>
        </div>

        {/* Introduction Header */}
        <section className="rounded-3xl bg-gradient-to-r from-lavender-100/90 via-lavender-50 to-white border border-lavender-200 shadow-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-purple-700 text-white flex items-center justify-center shadow-xs shrink-0">
              <TopicIcon className="h-5 w-5" />
            </div>
            <span className="px-3 py-1 rounded-full bg-white border border-lavender-200 text-[11px] font-bold uppercase tracking-wider text-purple-800">
              {topic.audienceTag}
            </span>
          </div>

          <h1 className="mt-4 text-2xl sm:text-4xl font-extrabold text-purple-900">
            {topic.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-navy-700 leading-relaxed max-w-3xl">
            {topic.introduction}
          </p>
        </section>

        {/* Types of Risks or Problems */}
        {topic.riskTypes?.length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-purple-600" />
              Common Risks &amp; Challenges
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {topic.riskTypes.map((risk) => (
                <div
                  key={risk.title}
                  className="rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4"
                >
                  <h3 className="text-sm font-bold text-purple-900">{risk.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-navy-700 leading-relaxed">
                    {risk.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Warning Signs */}
        {topic.warningSigns?.length > 0 && (
          <section className="rounded-2xl bg-lavender-50/80 border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-purple-700" />
              Warning Signs to Watch For
            </h2>
            <ul className="mt-4 space-y-2.5">
              {topic.warningSigns.map((sign) => (
                <li
                  key={sign}
                  className="flex items-start gap-2.5 text-sm text-navy-800 bg-white rounded-xl border border-lavender-200 px-4 py-3"
                >
                  <AlertTriangle className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Real-Life Scenarios */}
        {topic.realLifeExamples?.length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900">Real-Life Scenarios</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {topic.realLifeExamples.map((example) => (
                <div
                  key={example.title}
                  className="rounded-2xl bg-lavender-50/75 border border-lavender-200 p-5 space-y-2.5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-purple-900">
                    {example.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
                    <span className="font-semibold text-navy-900">Situation:</span>{' '}
                    {example.scenario}
                  </p>
                  <p className="text-xs sm:text-sm text-purple-900 leading-relaxed bg-white rounded-xl p-3 border border-lavender-200">
                    <span className="font-bold">Safe Response:</span> {example.action}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Practical Safety Steps */}
        {topic.practicalSteps?.length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900">Practical Safety Steps</h2>
            <ol className="mt-4 space-y-3">
              {topic.practicalSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl bg-lavender-50/50 border border-lavender-100 p-3.5 text-sm text-navy-800"
                >
                  <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Do's and Don'ts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white border border-emerald-200 shadow-card p-6">
            <h2 className="text-lg font-extrabold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Do&apos;s
            </h2>
            <ul className="mt-4 space-y-2.5">
              {topic.dos.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-navy-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-red-200 shadow-card p-6">
            <h2 className="text-lg font-extrabold text-red-900 flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-500" />
              Don&apos;ts
            </h2>
            <ul className="mt-4 space-y-2.5">
              {topic.donts.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-navy-700">
                  <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Conditional: Evidence Preservation */}
        {topic.evidencePreservation?.length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
              <FileCheck2 className="h-5 w-5 text-purple-600" />
              Preserving Evidence Safely
            </h2>
            <ul className="mt-4 space-y-2.5">
              {topic.evidencePreservation.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-navy-700">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Conditional: Reporting Options */}
        {topic.reportingOptions?.length > 0 && (
          <section className="rounded-2xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-purple-900 flex items-center gap-2">
              <Flag className="h-5 w-5 text-purple-600" />
              Where &amp; How to Report
            </h2>
            <ul className="mt-4 space-y-2.5">
              {topic.reportingOptions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-navy-800 bg-lavender-50/60 border border-lavender-200 rounded-xl px-4 py-3"
                >
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Optional Topic-Specific Slot */}
        {children}

        {/* Relevant Helplines & Support Resources */}
        <section className="rounded-2xl bg-lavender-50 border border-lavender-200 shadow-card p-6 sm:p-7">
          <h2 className="text-xl font-extrabold text-purple-900">
            Relevant Helplines &amp; Support Resources
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {topic.relevantResources.map((res) => (
              <div
                key={res.label}
                className="bg-white rounded-xl border border-lavender-200 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-purple-900">{res.label}</h3>
                  <p className="mt-1 text-xs text-navy-600">{res.detail}</p>
                </div>

                {res.tel && (
                  <a
                    href={`tel:${res.tel}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Call {res.tel}
                  </a>
                )}

                {res.url && (
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900"
                  >
                    Visit Official Portal
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {res.to && (
                  <Link
                    to={res.to}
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

        {/* Explore More Topics */}
        <section className="pt-2">
          <h2 className="text-base font-extrabold text-purple-900 mb-3">
            Explore Other Safety Topics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedTopics.map((item) => (
              <Link
                key={item.slug}
                to={item.route}
                className="bg-white rounded-2xl border border-lavender-200 p-4 hover:border-purple-400 transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-bold text-purple-900">{item.title}</span>
                <ArrowRight className="h-4 w-4 text-purple-600 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default TopicPageLayout
