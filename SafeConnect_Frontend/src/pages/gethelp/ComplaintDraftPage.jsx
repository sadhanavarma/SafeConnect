import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  Eye,
  FileText,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import GetHelpLayout from '../../components/gethelp/GetHelpLayout.jsx'
import { downloadComplaintDraftPdf } from '../../utils/complaintPdf'

const INCIDENT_CATEGORIES = [
  {
    value: 'Cyberbullying',
    portalName: 'National Cyber Crime Reporting Portal',
    portalUrl: 'https://cybercrime.gov.in',
    guidance:
      'Use for repeated online mocking, abusive group chats, or coordinated harassment. Also inform your school/college grievance cell if peers are involved.',
  },
  {
    value: 'Online Harassment',
    portalName: 'National Cyber Crime Reporting Portal / NCW',
    portalUrl: 'https://cybercrime.gov.in',
    guidance:
      'Use for persistent threatening messages, fake impersonation profiles, or doxxing. Save uncropped screenshots and profile URLs first.',
  },
  {
    value: 'Image Misuse',
    portalName: 'National Cyber Crime Reporting Portal',
    portalUrl: 'https://cybercrime.gov.in',
    guidance:
      'Use for non-consensual sharing of private photos/videos or morphed/deepfake images. Report urgently under the Women & Children / Cyber Crime section.',
  },
  {
    value: 'Online Blackmail / Sextortion',
    portalName: 'National Cyber Crime Portal & Helpline 1930',
    portalUrl: 'https://cybercrime.gov.in',
    guidance:
      'Never pay extortion demands. Save chat screenshots, UPI IDs, and phone numbers, then file at cybercrime.gov.in (dial 1930 if money was transferred).',
  },
  {
    value: 'Domestic Violence',
    portalName: 'Women Helpline (181) & NCW Portal',
    portalUrl: 'https://ncw.gov.in',
    guidance:
      'In immediate danger, call 112 or 181 right away. Use this draft for formal complaints to police, Protection Officers, or NCW.',
  },
  {
    value: 'Sexual Harassment',
    portalName: 'SHe-Box / Workplace ICC / NCW',
    portalUrl: 'https://shebox.wcd.gov.in',
    guidance:
      'For workplace or internship incidents, file with your organization’s Internal Complaints Committee (ICC) or MoWCD SHe-Box; otherwise approach local police or NCW.',
  },
  {
    value: 'Stalking / Cyberstalking',
    portalName: 'ERSS 112 & National Cyber Crime Portal',
    portalUrl: 'https://cybercrime.gov.in',
    guidance:
      'Document every date, time, location, vehicle plate, and fake account URL chronologically before submitting to police or cyber cells.',
  },
  {
    value: 'Financial / UPI Cyber Fraud',
    portalName: 'Helpline 1930 & cybercrime.gov.in',
    portalUrl: 'https://cybercrime.gov.in',
    guidance:
      'Call 1930 immediately during the golden hour with exact UTR numbers, bank account details, and timestamps.',
  },
]

const EVIDENCE_OPTIONS = [
  'Uncropped screenshots showing sender username/handle and timestamp',
  'Exact profile URLs or social media post links (https://...)',
  'Original chat logs, SMS alerts, or exported email headers',
  'Caller phone numbers or WhatsApp contact details',
  'UPI / Bank transaction IDs (UTR) or payment receipts',
  'Witness names, HR correspondence, or medical records',
]

const WIZARD_STEPS = [
  { id: 1, title: 'Category & Basic Info' },
  { id: 2, title: 'Incident Details' },
  { id: 3, title: 'Evidence Checklist' },
  { id: 4, title: 'Preview, Edit & PDF' },
]

function buildStructuredComplaintDraft(fields) {
  const evidenceLines = [
    ...fields.selectedEvidence.map((item) => `- ${item}`),
    ...(fields.evidenceNotes.trim()
      ? [`- Additional Evidence Details: ${fields.evidenceNotes.trim()}`]
      : []),
  ]

  const complainantLine = fields.complainantName.trim() || '[Your Full Name]'
  const contactLine = fields.contactInfo.trim() || '[Your Phone Number / Email Address]'
  const dateLine = fields.incidentDate || '[Date of Incident]'
  const timeLine = fields.incidentTime ? ` at approximately ${fields.incidentTime}` : ''
  const targetLine =
    fields.involvedEntity.trim() || '[Platform / Account URL / Phone Number / Person Name]'
  const descriptionLine =
    fields.description.trim() ||
    '[Provide a factual, chronological description of what occurred.]'
  const reliefLine =
    fields.requestedAction.trim() ||
    'I request formal registration of this complaint, appropriate investigation and protective action under applicable law, and preservation of relevant digital/account records.'

  return [
    `Subject: Formal Complaint Regarding ${fields.category}`,
    '',
    'To,',
    'The Concerned Authority / Cyber Crime Cell / Police Station / Internal Complaints Committee,',
    '',
    'Respected Sir/Madam,',
    '',
    `I, ${complainantLine} (Contact: ${contactLine}), submit this formal complaint regarding an incident of ${fields.category} for urgent review and necessary action.`,
    '',
    '1. INCIDENT SUMMARY',
    `- Category: ${fields.category}`,
    `- Date & Time of Incident: ${dateLine}${timeLine}`,
    `- Involved Platform / Person / Account Details: ${targetLine}`,
    '',
    '2. DETAILED CHRONOLOGICAL DESCRIPTION',
    descriptionLine,
    '',
    '3. EVIDENCE PRESERVED FOR VERIFICATION',
    ...(evidenceLines.length > 0
      ? evidenceLines
      : ['- [List preserved screenshots, profile URLs, call logs, or transaction IDs here]']),
    '',
    '4. RELIEF / ACTION REQUESTED',
    reliefLine,
    '',
    'I confirm that the facts stated above are accurate to the best of my knowledge and I hold original unedited copies of the supporting evidence.',
    '',
    'Sincerely,',
    complainantLine,
    contactLine,
    `Date Prepared: ${new Date().toLocaleDateString('en-IN')}`,
  ].join('\n')
}

function ComplaintDraftPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    category: INCIDENT_CATEGORIES[0].value,
    complainantName: '',
    contactInfo: '',
    incidentDate: '',
    incidentTime: '',
    involvedEntity: '',
    description: '',
    selectedEvidence: [],
    evidenceNotes: '',
    requestedAction: '',
  })

  const [generatedDraft, setGeneratedDraft] = useState('')
  const [viewMode, setViewMode] = useState('preview')
  const [copied, setCopied] = useState(false)
  const [stepError, setStepError] = useState('')

  const categoryInfo =
    INCIDENT_CATEGORIES.find((c) => c.value === form.category) || INCIDENT_CATEGORIES[0]

  const toggleEvidence = (label) => {
    setForm((prev) => {
      const exists = prev.selectedEvidence.includes(label)
      return {
        ...prev,
        selectedEvidence: exists
          ? prev.selectedEvidence.filter((item) => item !== label)
          : [...prev.selectedEvidence, label],
      }
    })
  }

  const goNextStep = () => {
    if (step === 2) {
      if (!form.incidentDate || !form.involvedEntity.trim() || !form.description.trim()) {
        setStepError(
          'Please enter the Incident Date, Involved Platform/Person, and Incident Description before continuing.'
        )
        return
      }
    }
    setStepError('')
    const next = Math.min(step + 1, 4)
    if (next === 4) {
      setGeneratedDraft(buildStructuredComplaintDraft(form))
      setViewMode('preview')
    }
    setStep(next)
  }

  const handleStepClick = (targetId) => {
    if (targetId === 4 && (!form.incidentDate || !form.involvedEntity.trim() || !form.description.trim())) {
      setStepError('Complete Step 2 (Incident Details) before previewing your draft.')
      setStep(2)
      return
    }
    setStepError('')
    if (targetId === 4 && !generatedDraft) {
      setGeneratedDraft(buildStructuredComplaintDraft(form))
    }
    setStep(targetId)
  }

  const handleCopy = async () => {
    if (!generatedDraft) return
    try {
      await navigator.clipboard.writeText(generatedDraft)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures cleanly
    }
  }

  const handleReset = () => {
    setStep(1)
    setForm({
      category: INCIDENT_CATEGORIES[0].value,
      complainantName: '',
      contactInfo: '',
      incidentDate: '',
      incidentTime: '',
      involvedEntity: '',
      description: '',
      selectedEvidence: [],
      evidenceNotes: '',
      requestedAction: '',
    })
    setGeneratedDraft('')
    setStepError('')
  }

  return (
    <GetHelpLayout
      badge="Priority 01 · Step-by-Step Interactive Builder"
      title="Complaint Draft Generator"
      description="Follow four guided steps to organize incident details and evidence into a clear complaint document. Preview, edit freely, and download as a PDF privately—SafeConnect never uploads or submits your draft."
      breadcrumbLabel="Complaint Draft Generator"
    >
      {/* Interactive Wizard Progress Bar */}
      <div className="bg-white rounded-2xl border border-lavender-200 shadow-card p-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {WIZARD_STEPS.map((s) => {
            const isActive = step === s.id
            const isCompleted = step > s.id
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleStepClick(s.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                    : isCompleted
                    ? 'bg-lavender-50 text-purple-900 border-purple-300'
                    : 'bg-white text-navy-600 border-lavender-200 hover:bg-lavender-50'
                }`}
              >
                <span
                  className={`h-6 w-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-white text-purple-800'
                      : isCompleted
                      ? 'bg-purple-700 text-white'
                      : 'bg-lavender-100 text-purple-800'
                  }`}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : s.id}
                </span>
                <span className="truncate">{s.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Interactive Wizard Area */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 space-y-5">
          {stepError && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm text-red-800">
              {stepError}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-purple-900">
                  Step 1: Select Incident Category &amp; Optional Details
                </h2>
                <p className="text-xs sm:text-sm text-navy-600 mt-1">
                  Choose the category closest to your situation. Name and contact info are optional if you prefer adding them offline later.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1.5">
                  Incident / Problem Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-lavender-200 text-sm bg-white focus:outline-none focus:border-purple-500"
                >
                  {INCIDENT_CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.value}
                    </option>
                  ))}
                </select>
                <div className="mt-2.5 rounded-xl bg-lavender-50 border border-lavender-200 p-3.5 text-xs text-purple-900 space-y-1">
                  <p className="font-bold">Guidance for {form.category}:</p>
                  <p className="text-navy-700">{categoryInfo.guidance}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy-800 mb-1">
                    Your Name (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Full name (or leave blank)"
                    value={form.complainantName}
                    onChange={(e) => setForm((p) => ({ ...p, complainantName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy-800 mb-1">
                    Phone or Email (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Preferred contact number or email"
                    value={form.contactInfo}
                    onChange={(e) => setForm((p) => ({ ...p, contactInfo: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-purple-900">
                  Step 2: Enter Incident Details
                </h2>
                <p className="text-xs sm:text-sm text-navy-600 mt-1">
                  Keep facts chronological and clear: when it happened, which account/person was involved, and what occurred.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy-800 mb-1">
                    Incident Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.incidentDate}
                    onChange={(e) => setForm((p) => ({ ...p, incidentDate: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy-800 mb-1">
                    Approximate Time (optional)
                  </label>
                  <input
                    type="time"
                    value={form.incidentTime}
                    onChange={(e) => setForm((p) => ({ ...p, incidentTime: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1">
                  Involved Platform / Account URL / Person *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., https://instagram.com/..., WhatsApp +91-..., workplace location, or name"
                  value={form.involvedEntity}
                  onChange={(e) => setForm((p) => ({ ...p, involvedEntity: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1">
                  Detailed Description of What Happened *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Describe each event clearly with dates/times where possible..."
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-purple-900">
                  Step 3: Document Available Evidence &amp; Action Requested
                </h2>
                <p className="text-xs sm:text-sm text-navy-600 mt-1">
                  Check the supporting evidence you have preserved. Need tips first? Review the{' '}
                  <Link to="/get-help/evidence-guide" className="text-purple-700 font-bold underline">
                    Evidence Preservation Guide
                  </Link>
                  .
                </p>
              </div>

              <div className="space-y-2 rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4">
                {EVIDENCE_OPTIONS.map((opt) => (
                  <label
                    key={opt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-navy-800 cursor-pointer py-1"
                  >
                    <input
                      type="checkbox"
                      checked={form.selectedEvidence.includes(opt)}
                      onChange={() => toggleEvidence(opt)}
                      className="rounded border-lavender-300 text-purple-700 mt-0.5"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1">
                  Specific Evidence Identifiers (URLs, UTR numbers, witnesses...)
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g., UTR 4123..., profile URL https://..., call log timestamps"
                  value={form.evidenceNotes}
                  onChange={(e) => setForm((p) => ({ ...p, evidenceNotes: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1">
                  Action / Relief Requested (optional)
                </label>
                <input
                  type="text"
                  placeholder="Leave blank to use recommended formal request wording"
                  value={form.requestedAction}
                  onChange={(e) => setForm((p) => ({ ...p, requestedAction: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-lavender-100">
                <div>
                  <h2 className="text-xl font-extrabold text-purple-900">
                    Step 4: Preview, Edit &amp; Download PDF
                  </h2>
                  <p className="text-xs text-navy-600">
                    Review your structured complaint draft or switch to Edit to customize any wording.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-lavender-50 p-1 rounded-xl border border-lavender-200">
                  <button
                    type="button"
                    onClick={() => setViewMode('preview')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      viewMode === 'preview'
                        ? 'bg-purple-700 text-white'
                        : 'text-navy-700 hover:text-purple-900'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('edit')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      viewMode === 'edit'
                        ? 'bg-purple-700 text-white'
                        : 'text-navy-700 hover:text-purple-900'
                    }`}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                </div>
              </div>

              {viewMode === 'edit' ? (
                <textarea
                  rows={18}
                  value={generatedDraft}
                  onChange={(e) => setGeneratedDraft(e.target.value)}
                  aria-label="Editable complaint draft text"
                  className="w-full p-4 rounded-2xl border border-lavender-300 bg-lavender-50/30 font-mono text-xs leading-relaxed text-navy-900 focus:outline-none focus:border-purple-500"
                />
              ) : (
                <div className="rounded-2xl border border-lavender-200 bg-lavender-50/30 p-5 sm:p-6 max-h-[500px] overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] text-navy-900 leading-relaxed">
                    {generatedDraft}
                  </pre>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadComplaintDraftPdf({
                      category: form.category,
                      draftText: generatedDraft,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-lavender-300 bg-white hover:bg-lavender-50 text-purple-900 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? 'Copied!' : 'Copy Draft'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setGeneratedDraft(buildStructuredComplaintDraft(form))
                    setViewMode('preview')
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Refresh from Form
                </button>
              </div>
            </div>
          )}

          {/* Wizard Navigation Footer */}
          <div className="pt-4 border-t border-lavender-100 flex items-center justify-between gap-3">
            <div>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setStepError('')
                    setStep((s) => Math.max(1, s - 1))
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-lavender-300 text-xs sm:text-sm font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-lavender-200 text-xs font-semibold text-navy-600 hover:bg-lavender-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Form
                </button>
              )}
            </div>

            {step < 4 && (
              <button
                type="button"
                onClick={goNextStep}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-800 hover:to-purple-700 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer transition-all"
              >
                {step === 3 ? (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Draft &amp; Preview
                  </>
                ) : (
                  <>
                    Next Step
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Right Side: How to Use Your Generated Draft */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 space-y-4">
            <h2 className="text-base font-extrabold text-purple-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-purple-600" />
              How to Use Your Generated Draft
            </h2>
            <ol className="space-y-3 text-xs text-navy-700">
              <li className="flex items-start gap-2.5">
                <span className="h-5 w-5 rounded-full bg-purple-700 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <span>
                  <strong>Review &amp; Personalize:</strong> Check dates, URLs, and names in Preview/Edit mode so every detail is factual.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-5 w-5 rounded-full bg-purple-700 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <span>
                  <strong>Download PDF &amp; Attach Proof:</strong> Save the generated PDF locally and keep your uncropped evidence screenshots ready in the same folder.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-5 w-5 rounded-full bg-purple-700 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <span>
                  <strong>Submit Directly to Authorities:</strong> SafeConnect does <strong>not</strong> transmit complaints automatically. Submit via{' '}
                  <a
                    href={categoryInfo.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 font-bold underline"
                  >
                    {categoryInfo.portalName}
                  </a>{' '}
                  or your local police station / workplace ICC.
                </span>
              </li>
            </ol>

            <div className="pt-3 border-t border-lavender-100">
              <Link
                to="/get-help/official-portals"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors"
              >
                Open Official Portals Directory
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-lavender-50 border border-lavender-200 p-4 flex items-start gap-2.5 text-xs text-navy-700">
            <Info className="h-4 w-4 text-purple-700 shrink-0 mt-0.5" />
            <span>
              <strong className="text-purple-900">100% Client-Side Privacy:</strong> Your form inputs stay only inside your browser session and are cleared if you click Reset or refresh.
            </span>
          </div>
        </aside>
      </div>
    </GetHelpLayout>
  )
}

export default ComplaintDraftPage
