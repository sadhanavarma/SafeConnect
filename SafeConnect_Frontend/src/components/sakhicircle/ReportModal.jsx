import { useEffect, useState } from 'react'
import { Flag, X } from 'lucide-react'

const PRESET_REASONS = [
  'Bullying or harassment',
  'Abusive or disrespectful language',
  'Sharing private or identifying information',
  'Spam or misleading advice',
  'Unsafe or harmful content',
]

export function formatCommunityTimestamp(isoString) {
  if (!isoString) return ''
  try {
    return new Date(isoString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return isoString
  }
}

function ReportModal({ target, onClose, onSubmit, submitting }) {
  const [selectedReason, setSelectedReason] = useState(PRESET_REASONS[0])
  const [details, setDetails] = useState('')

  useEffect(() => {
    if (target) {
      setSelectedReason(PRESET_REASONS[0])
      setDetails('')
    }
  }, [target])

  if (!target) return null

  const handleConfirm = (e) => {
    e.preventDefault()
    const combined = details.trim()
      ? `${selectedReason}: ${details.trim()}`
      : selectedReason
    onSubmit(target, combined)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-lavender-200 shadow-soft p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
              <Flag className="h-4 w-4" />
            </div>
            <div>
              <h3 id="report-modal-title" className="text-base font-extrabold text-purple-900">
                Report {target.label || 'Content'}
              </h3>
              <p className="text-xs text-navy-600">
                Reports are confidentially reviewed by SafeConnect Admin moderators.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close report dialog"
            className="p-1.5 rounded-lg text-navy-500 hover:bg-lavender-50 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleConfirm} className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-bold text-purple-900">Select a reason</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setSelectedReason(reason)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedReason === reason
                      ? 'bg-purple-700 text-white border-purple-700'
                      : 'bg-lavender-50/60 text-navy-700 border-lavender-200 hover:border-purple-300'
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="report-notes" className="block text-xs font-bold text-purple-900 mb-1">
              Additional context (optional)
            </label>
            <textarea
              id="report-notes"
              rows={3}
              maxLength={350}
              placeholder="Share any context to help moderators review this item..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs sm:text-sm focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-lavender-300 text-xs font-bold text-navy-700 hover:bg-lavender-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReportModal
