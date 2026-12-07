import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react'

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function linesToArray(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

export function arrayToLines(list) {
  return Array.isArray(list) ? list.join('\n') : ''
}

export function AdminAlert({ type = 'error', message, onClose }) {
  if (!message) return null
  const isSuccess = type === 'success'
  return (
    <div
      role="alert"
      className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm flex items-start justify-between gap-3 ${
        isSuccess
          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
          : 'bg-red-50 border-red-200 text-red-800'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isSuccess ? (
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
        )}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="text-current opacity-70 hover:opacity-100 cursor-pointer shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export function AdminPublishBadge({ published }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
        published
          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
          : 'bg-amber-50 text-amber-800 border-amber-200'
      }`}
    >
      {published ? 'Published' : 'Draft / Hidden'}
    </span>
  )
}

export function AdminLoadingState({ label = 'Loading records from database...' }) {
  return (
    <div className="bg-white rounded-3xl border border-lavender-200 p-10 flex flex-col items-center justify-center gap-3 text-navy-600">
      <Loader2 className="h-6 w-6 animate-spin text-purple-600" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}

export function AdminModal({ open, title, subtitle, onClose, maxWidth = 'max-w-3xl', children }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50 backdrop-blur-xs">
      <div
        className={`w-full ${maxWidth} max-h-[90vh] bg-white rounded-3xl border border-lavender-200 shadow-soft flex flex-col overflow-hidden`}
      >
        <div className="px-6 py-4 bg-lavender-50/70 border-b border-lavender-200 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold text-purple-900">{title}</h3>
            {subtitle && <p className="text-xs text-navy-600 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-navy-600 hover:bg-lavender-100 hover:text-purple-900 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  )
}
