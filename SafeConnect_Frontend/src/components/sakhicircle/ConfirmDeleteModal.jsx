import { AlertTriangle, X } from 'lucide-react'

function ConfirmDeleteModal({ target, onCancel, onConfirm, deleting }) {
  if (!target) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-lavender-200 shadow-soft p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <h3 id="confirm-delete-title" className="text-base font-extrabold text-purple-950">
                Delete {target.label || 'Item'}?
              </h3>
              <p className="text-xs text-navy-600">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="p-1 rounded-lg text-navy-500 hover:bg-lavender-50 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
          Are you sure you want to permanently remove this {String(target.label || 'entry').toLowerCase()} from SakhiCircle?
        </p>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="px-4 py-2 rounded-xl border border-lavender-300 text-xs font-bold text-navy-700 hover:bg-lavender-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(target)}
            disabled={deleting}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDeleteModal
