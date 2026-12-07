import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarClock,
  Camera,
  CheckCircle2,
  FileText,
  HardDrive,
  Link2,
  ListChecks,
  Mail,
  ShieldAlert,
  XCircle,
} from 'lucide-react'
import GetHelpLayout from '../../components/gethelp/GetHelpLayout.jsx'
import { fetchPublishedGuideBySlug, fetchPublishedTopicBySlug } from '../../services/resourcesService'

const CORE_EVIDENCE_PILLARS = [
  {
    icon: Camera,
    stepLabel: 'Step 01 · What & How to Screenshot',
    title: 'Capture Uncropped Screenshots',
    detail:
      'Take full-screen screenshots showing the sender username/handle, phone number, full message text, and date/time. Keep originals crisp without drawing or cropping out headers.',
  },
  {
    icon: Mail,
    stepLabel: 'Step 02 · Preserve Messages',
    title: 'Preserve Original Messages & Emails',
    detail:
      'Keep original SMS, WhatsApp/social threads, and emails intact. Where supported, export chat transcripts or full email headers before taking any account action.',
  },
  {
    icon: Link2,
    stepLabel: 'Step 03 · Save URLs & IDs',
    title: 'Save Profile Links & Full URLs',
    detail:
      'Copy and store the exact https:// profile URL or offending post URL—display names change anytime, whereas account URLs and handles remain traceable.',
  },
  {
    icon: CalendarClock,
    stepLabel: 'Step 04 · Record Dates & Times',
    title: 'Maintain a Chronological Log',
    detail:
      'Write down the date, approximate time, platform, what happened, and any UPI transaction ID / UTR numbers or witness names immediately while details are fresh.',
  },
  {
    icon: HardDrive,
    stepLabel: 'Step 05 · Store Safely',
    title: 'Back Up Digital Evidence Securely',
    detail:
      'Copy screenshots, documents, and exported logs into a password-protected personal folder, encrypted drive, or email to yourself so device damage does not erase proof.',
  },
  {
    icon: ShieldAlert,
    stepLabel: 'Step 06 · Avoid Mistakes',
    title: 'Do Not Delete or Alter Originals',
    detail:
      'Never clear chats or delete threatening messages just to feel relieved before saving full proof. Never edit, filter, or crop original files.',
  },
]

const FINAL_CHECKLIST_ITEMS = [
  'Uncropped screenshots captured showing sender handle/number and visible date/time',
  'Exact https:// profile URLs and post links copied into notes',
  'Original chat logs, emails, or call recordings left unmodified',
  'UPI transaction IDs / UTR numbers and bank SMS alerts saved (for financial scams)',
  'Dated chronological timeline written down clearly',
  'Backup copy stored safely outside your primary messaging app',
]

function EvidenceGuidePage() {
  const [guide, setGuide] = useState(null)
  const [topicEvidence, setTopicEvidence] = useState([])
  const [loading, setLoading] = useState(true)
  const [checkedItems, setCheckedItems] = useState({})

  useEffect(() => {
    const controller = new AbortController()
    Promise.allSettled([
      fetchPublishedGuideBySlug('preserve-digital-evidence', controller.signal),
      fetchPublishedTopicBySlug('online-harassment', controller.signal),
    ]).then(([guideRes, topicRes]) => {
      if (controller.signal.aborted) return
      if (guideRes.status === 'fulfilled') {
        setGuide(guideRes.value)
      }
      if (topicRes.status === 'fulfilled') {
        setTopicEvidence(topicRes.value?.evidencePreservation || [])
      }
      setLoading(false)
    })

    return () => controller.abort()
  }, [])

  const toggleCheck = (item) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }))
  }

  const completedCount = FINAL_CHECKLIST_ITEMS.filter((item) => checkedItems[item]).length

  return (
    <GetHelpLayout
      badge="Priority 04 · Protect Your Proof"
      title="Evidence Preservation Guide"
      description="Step-by-step instructions on what to capture, how to save screenshots, messages, URLs, and dates cleanly, mistakes to avoid, and an interactive final evidence checklist."
      breadcrumbLabel="Evidence Preservation Guide"
    >
      {/* 6 Step-by-Step Practical Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {CORE_EVIDENCE_PILLARS.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-lavender-50 border border-lavender-200 px-2.5 py-0.5 rounded-full">
                  {item.stepLabel}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-purple-900">{item.title}</h2>
              <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">{item.detail}</p>
            </div>
          )
        })}
      </section>

      {/* Live Database-Backed Step Checklist */}
      {loading ? (
        <div className="h-44 rounded-3xl bg-white border border-lavender-200 animate-pulse" />
      ) : (
        (guide?.steps?.length > 0 || topicEvidence.length > 0) && (
          <section className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 space-y-4">
            <h2 className="text-xl font-extrabold text-purple-900">
              {guide?.title || 'Practical Evidence Collection Sequence'}
            </h2>
            <ol className="space-y-3">
              {(guide?.steps || topicEvidence).map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl bg-lavender-50/60 border border-lavender-100 p-3.5 text-xs sm:text-sm text-navy-800"
                >
                  <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )
      )}

      {/* Mistakes to Avoid vs Best Practices */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white border border-emerald-200 shadow-card p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Best Practices (Do&apos;s)
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-navy-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Keep full uncropped screenshots with dates, handles, and URLs visible.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Record UPI transaction IDs, UTR numbers, and bank SMS alerts for financial scams.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Back up original files to a secure cloud drive or personal email folder.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-red-200 shadow-card p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-red-900 flex items-center gap-2">
            <XCircle className="h-5 w-5 text-red-500" />
            Common Mistakes to Avoid (Don&apos;ts)
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-navy-700">
            <li className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>Do not delete chats or clear conversation history before backing up proof.</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>Do not crop out usernames, dates, or edit original images.</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>Do not block accounts before recording their exact https:// profile URLs.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Interactive Final Evidence Checklist */}
      <section className="rounded-3xl bg-white border border-purple-300 shadow-card p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-lavender-100">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center">
              <ListChecks className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-purple-900">
                Final Evidence Readiness Checklist
              </h2>
              <p className="text-xs text-navy-600">
                Tick off each item before filing or opening the Complaint Draft Generator.
              </p>
            </div>
          </div>

          <span className="px-3.5 py-1 rounded-full bg-lavender-100 text-purple-900 text-xs font-extrabold">
            {completedCount} / {FINAL_CHECKLIST_ITEMS.length} Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {FINAL_CHECKLIST_ITEMS.map((item) => {
            const checked = Boolean(checkedItems[item])
            return (
              <label
                key={item}
                className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                  checked
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 font-medium'
                    : 'bg-lavender-50/40 border-lavender-200 text-navy-800 hover:bg-lavender-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCheck(item)}
                  className="rounded border-lavender-300 text-purple-700 mt-0.5"
                />
                <span>{item}</span>
              </label>
            )
          })}
        </div>
      </section>

      {/* Next Step CTA */}
      <div className="rounded-3xl bg-gradient-to-r from-lavender-100 via-lavender-50 to-white border border-lavender-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-purple-900">
            Evidence Ready? Prepare Your Complaint Draft Next
          </h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            List your preserved URLs, dates, and screenshots cleanly inside our interactive PDF Complaint Draft Builder.
          </p>
        </div>
        <Link
          to="/complaint-draft"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <FileText className="h-4 w-4" />
          Open Complaint Draft Generator
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </GetHelpLayout>
  )
}

export default EvidenceGuidePage
