import { X } from 'lucide-react'

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'SafeConnect is designed around privacy-first digital safety education and incident guidance.',
      'We do not collect or store intimate photos, videos, or unnecessary sensitive personal incident details.',
      'Complaint drafts generated in the browser are intended for your personal review and manual submission to official authorities.',
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    paragraphs: [
      'SafeConnect provides educational awareness, safety checklists, and structured complaint drafting tools.',
      'SafeConnect does not automatically submit complaints to law enforcement or cyber crime portals. Users remain responsible for verifying details and submitting reports directly through official channels.',
      'Support directory entries are informational resources maintained by platform administrators.',
    ],
  },
}

function LegalModal({ activeType, onClose }) {
  if (!activeType || !LEGAL_COPY[activeType]) {
    return null
  }

  const content = LEGAL_COPY[activeType]

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-soft max-w-lg w-full p-6 sm:p-7 animate-fade-in-up">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-lavender-100">
          <h3 id="legal-modal-title" className="text-lg font-extrabold text-purple-900">
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-navy-600 hover:bg-lavender-100 hover:text-purple-900 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-navy-700 leading-relaxed">
          {content.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default LegalModal
