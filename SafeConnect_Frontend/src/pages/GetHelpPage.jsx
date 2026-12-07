import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  FileText,
  FolderCheck,
  Handshake,
  Info,
  Landmark,
  LifeBuoy,
  PhoneCall,
  Siren,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { fetchPublishedHelplines } from '../services/resourcesService'

const GET_HELP_FEATURES = [
  {
    priority: '01',
    id: 'complaint-draft',
    title: 'Complaint Draft Generator',
    description:
      'Step-by-step guided builder to organize your incident category, timeline, involved account/person, and evidence into an editable, downloadable PDF draft.',
    icon: FileText,
    to: '/complaint-draft',
    ctaLabel: 'Open Draft Builder',
    badge: 'Prepare Privately',
  },
  {
    priority: '02',
    id: 'official-portals',
    title: 'Official Government Portals',
    description:
      'Category-grouped directory of verified .gov.in portals (Cybercrime, ERSS 112, NCW, SHe-Box, NCPCR, NALSA, Sanchar Saathi) with clear guidance on when to use each.',
    icon: Landmark,
    to: '/get-help/official-portals',
    ctaLabel: 'Browse Portals',
    badge: 'Verified Authorities',
  },
  {
    priority: '03',
    id: 'emergency-assistance',
    title: 'Emergency Assistance',
    description:
      'Immediate safety instructions alongside clickable 24x7 emergency numbers organized by incident type (Police 112, Cyber Fraud 1930, Women 181, Childline 1098).',
    icon: Siren,
    to: '/get-help/emergency',
    ctaLabel: 'Get Emergency Contacts',
    badge: '24x7 Urgent Help',
  },
  {
    priority: '04',
    id: 'evidence-guide',
    title: 'Evidence Preservation Guide',
    description:
      'Practical instructions on capturing uncropped screenshots, saving original chats, URLs, and dates, avoiding common mistakes, plus an interactive readiness checklist.',
    icon: FolderCheck,
    to: '/get-help/evidence-guide',
    ctaLabel: 'Read Evidence Guide',
    badge: 'Protect Proof First',
  },
  {
    priority: '05',
    id: 'learn-problem',
    title: 'Learn About Your Problem',
    description:
      'Dedicated Online Safety and Personal Safety guides explaining warning signs, real-life examples, practical steps, and help channels for 8 key safety issues.',
    icon: BookOpenCheck,
    to: '/get-help/problems',
    ctaLabel: 'Explore Problem Guides',
    badge: '8 Detailed Topics',
  },
  {
    priority: '06',
    id: 'ngo-directory',
    title: 'NGO & Support Directory',
    description:
      'Searchable directory of verified and published support organizations fetched live from MySQL—filter by service category and view phone, email, and website links.',
    icon: Handshake,
    to: '/support',
    ctaLabel: 'Browse NGO Directory',
    badge: 'Community Support',
  },
]

const GUIDED_PATHWAYS = [
  {
    step: 'Immediate Danger?',
    detail: 'Call 112 or review immediate safety steps first.',
    to: '/get-help/emergency',
    action: 'Emergency Assistance',
  },
  {
    step: 'Documenting Proof?',
    detail: 'Save screenshots, URLs & dates before blocking.',
    to: '/get-help/evidence-guide',
    action: 'Evidence Guide',
  },
  {
    step: 'Ready to Report?',
    detail: 'Draft your complaint PDF & pick the right portal.',
    to: '/complaint-draft',
    action: 'Complaint Draft',
  },
  {
    step: 'Need Ongoing Care?',
    detail: 'Connect with verified NGOs & support teams.',
    to: '/support',
    action: 'NGO Directory',
  },
]

function GetHelpPage() {
  const [emergencyNumbers, setEmergencyNumbers] = useState([])

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    fetchPublishedHelplines(controller.signal)
      .then((list) => {
        if (!controller.signal.aborted) {
          setEmergencyNumbers(list.slice(0, 4))
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setEmergencyNumbers([])
        }
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="w-full bg-gradient-to-r from-[#f4eeff] via-[#faf8ff] to-[#efe7ff] border-b border-lavender-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-lavender-300 text-xs font-bold uppercase tracking-wider text-purple-800 shadow-xs">
                  <LifeBuoy className="h-4 w-4 text-purple-600" />
                  SafeConnect Assistance System
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-purple-900 leading-[1.15]">
                  Structured Help When Something Feels Wrong
                </h1>

                <p className="text-sm sm:text-base text-navy-700 leading-relaxed max-w-2xl">
                  Move calmly through a connected workflow: preserve evidence cleanly, draft your complaint as a PDF, locate verified official government portals, or reach emergency services and support NGOs.
                </p>
              </div>

              {/* Connected Guided Pathway Panel */}
              <div className="lg:col-span-5 bg-white/95 rounded-3xl border border-lavender-200 shadow-card p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-800">
                  <Compass className="h-4 w-4 text-purple-600" />
                  Quick Triage: Where Should I Start?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {GUIDED_PATHWAYS.map((path) => (
                    <Link
                      key={path.step}
                      to={path.to}
                      className="group rounded-2xl bg-lavender-50/75 border border-lavender-200 p-3 hover:bg-white hover:border-purple-400 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs font-extrabold text-purple-900">{path.step}</p>
                        <p className="mt-0.5 text-[11px] text-navy-600 leading-snug">{path.detail}</p>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-purple-700">
                        {path.action}
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/95 border border-lavender-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-navy-700 shadow-xs">
              <Info className="h-4 w-4 text-purple-700 shrink-0 mt-0.5" />
              <span>
                <strong>Important Transparency Note:</strong> SafeConnect does not directly submit complaints to police or government authorities, dispatch emergency rescue services, or investigate cases. All drafts are prepared privately so you can review and submit directly through official channels.
              </span>
            </div>
          </div>
        </section>

        {/* 6 Prioritized Core Assistance Tools */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
                Complete Support Toolkit (Priority 01 – 06)
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-purple-900">
                Choose the Assistance Step You Need
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-navy-600">
              Every tool connects smoothly to the next step in your safety journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {GET_HELP_FEATURES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="group h-full bg-white rounded-3xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="h-12 w-12 rounded-2xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[10px] font-bold text-purple-800">
                          {item.badge}
                        </span>
                        <span className="h-7 w-7 rounded-full bg-purple-700 text-white text-xs font-extrabold flex items-center justify-center">
                          {item.priority}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-extrabold text-purple-900 group-hover:text-purple-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-lavender-100">
                    <Link
                      to={item.to}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-800 hover:to-purple-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-all"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Live Verified Helpline Strip */}
        {emergencyNumbers.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <div className="rounded-3xl bg-lavender-50 border border-lavender-200 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-purple-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified 24x7 Helplines (India)
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-purple-900">
                  Need Immediate Official Assistance?
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-navy-600">
                  Call directly or visit Emergency Assistance for calling guidance and incident-specific instructions.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {emergencyNumbers.map((h) => (
                  <a
                    key={h.id}
                    href={h.telHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-lavender-300 hover:bg-purple-700 hover:text-white hover:border-purple-700 text-xs sm:text-sm font-bold text-purple-900 shadow-xs transition-colors"
                  >
                    <PhoneCall className="h-4 w-4 shrink-0" />
                    <span>{h.number}</span>
                    <span className="text-[11px] font-medium opacity-80">({h.category})</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default GetHelpPage
