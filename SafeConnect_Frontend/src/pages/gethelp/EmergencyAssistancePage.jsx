import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  Laptop,
  PhoneCall,
  ShieldAlert,
  Siren,
} from 'lucide-react'
import GetHelpLayout from '../../components/gethelp/GetHelpLayout.jsx'
import { fetchPublishedHelplines } from '../../services/resourcesService'

const IMMEDIATE_SAFETY_STEPS = [
  'Move immediately to a bright, populated space—such as a main road, shop, hospital, metro station, or security guard post.',
  'Dial 112 (Emergency Response Support System) for immediate Police, Fire, or Medical dispatch anywhere in India.',
  'State clearly on the call: your exact location, nearby landmarks, the situation, and whether medical aid is needed.',
  'Share your live location with a trusted family member or friend and stay inside a safe public location until help arrives.',
  'For online UPI or financial scams, call 1930 immediately within the golden hour to request rapid transaction intervention.',
]

const CATEGORY_SECTIONS = [
  {
    key: 'Emergency',
    title: 'Immediate Police, Fire & Medical Dispatch',
    subtitle: 'For physical danger, active threats, or urgent crisis response.',
    icon: Siren,
    urgent: true,
  },
  {
    key: 'Cyber Safety',
    title: 'Cyber Financial Fraud & Urgent Cyber Help',
    subtitle: 'Rapid reporting during active online scams, UPI fraud, or extortion.',
    icon: Laptop,
    urgent: true,
  },
  {
    key: 'Women & Child Safety',
    title: 'Women & Child Protection Helplines',
    subtitle: '24x7 toll-free assistance for women in distress and children needing protection.',
    icon: HeartHandshake,
    urgent: false,
    matchCategories: ['Women Safety', 'Women Support', 'Child Protection'],
  },
  {
    key: 'Mental Health',
    title: '24x7 Emotional & Mental Health Counseling (Non-Dispatch)',
    subtitle: 'Confidential psychological support for stress, anxiety, or trauma recovery.',
    icon: Brain,
    urgent: false,
  },
]

function EmergencyAssistancePage() {
  const [helplines, setHelplines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedHelplines(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setHelplines(data)
          setError('')
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load verified emergency helplines.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  const quickUrgent = helplines.filter((h) => h.number === '112' || h.number === '1930')

  const getGroupItems = (section) => {
    const matches = section.matchCategories || [section.key]
    return helplines.filter((h) => matches.includes(h.category))
  }

  return (
    <GetHelpLayout
      badge="Priority 03 · Verified Helplines"
      title="Emergency Assistance"
      description="Calm, well-organized emergency contacts grouped by type, clickable call buttons, and clear immediate safety steps—using verified Indian government numbers only."
      breadcrumbLabel="Emergency Assistance"
    >
      {/* Highlighted Calm Urgent Strip */}
      {quickUrgent.length > 0 && (
        <section className="rounded-3xl bg-gradient-to-r from-purple-800 to-purple-700 text-white p-6 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-lavender-200">
              <Siren className="h-3.5 w-3.5" />
              Urgent Dispatch Priority
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold">
              Need Immediate Police, Ambulance, or Cyber Fraud Action?
            </h2>
            <p className="text-xs sm:text-sm text-lavender-100">
              Tap below to call directly from your phone or switch cleanly between urgent services.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {quickUrgent.map((item) => (
              <a
                key={item.id}
                href={item.telHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-purple-900 hover:bg-lavender-100 text-sm font-extrabold shadow-sm transition-colors"
              >
                <PhoneCall className="h-4 w-4 text-purple-700" />
                Call {item.number}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Immediate Safety Instructions */}
      <section className="rounded-3xl bg-white border border-lavender-200 shadow-card p-6 sm:p-7 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">
              Immediate Safety Steps &amp; Calling Guidance
            </h2>
            <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
              Follow these practical steps before or while speaking with emergency responders.
            </p>
          </div>
        </div>

        <ol className="space-y-2.5">
          {IMMEDIATE_SAFETY_STEPS.map((step, idx) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-xl bg-lavender-50/60 border border-lavender-200 p-3.5 text-xs sm:text-sm text-navy-800"
            >
              <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Contacts Organized by Emergency Type */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-48 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : (
        <div className="space-y-7">
          {CATEGORY_SECTIONS.map((sec) => {
            const items = getGroupItems(sec)
            if (items.length === 0) return null
            const Icon = sec.icon

            return (
              <section key={sec.key} className="space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-lavender-200 pb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-purple-700" />
                    <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">
                      {sec.title}
                    </h2>
                  </div>
                  <p className="text-xs text-navy-600">{sec.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`h-full rounded-2xl border shadow-card p-5 flex flex-col justify-between gap-4 bg-white ${
                        sec.urgent ? 'border-purple-300' : 'border-lavender-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-3xl font-extrabold text-purple-800 tracking-tight">
                            {item.number}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                              sec.urgent
                                ? 'bg-purple-100 text-purple-900 border border-purple-200'
                                : 'bg-lavender-50 text-purple-800 border border-lavender-200'
                            }`}
                          >
                            {item.availability}
                          </span>
                        </div>

                        <h3 className="mt-2 text-base font-extrabold text-navy-900">{item.name}</h3>
                        <p className="text-xs font-semibold text-purple-700 mt-0.5">
                          {item.authority}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-lavender-100 flex flex-wrap items-center gap-2">
                        <a
                          href={item.telHref}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          Call {item.number}
                        </a>

                        {item.portalUrl && (
                          <a
                            href={item.portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs font-semibold transition-colors"
                          >
                            {item.portalLabel}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {/* Distinction & Next Step to NGOs */}
      <div className="rounded-3xl bg-lavender-50 border border-lavender-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
            <strong>Emergency vs. Support Services:</strong> Dial <strong>112</strong>, <strong>181</strong>, <strong>1098</strong>, or <strong>1930</strong> for urgent dispatch. For counseling, rehabilitation, or community support organizations, explore our NGO Support Directory.
          </p>
        </div>

        <Link
          to="/support"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-lavender-300 hover:bg-purple-700 hover:text-white text-purple-900 text-xs font-bold shrink-0 transition-colors"
        >
          Open NGO Directory
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </GetHelpLayout>
  )
}

export default EmergencyAssistancePage
