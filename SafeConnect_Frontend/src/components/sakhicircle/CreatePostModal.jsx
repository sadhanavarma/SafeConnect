import { useEffect, useState } from 'react'
import { BookOpen, HelpCircle, Lock, Send, X } from 'lucide-react'
import {
  ASK_CATEGORIES,
  FEED_CATEGORIES,
  STORY_CATEGORIES,
} from '../../services/communityService'

const ALL_CATEGORIES = Array.from(
  new Set([...FEED_CATEGORIES, ...ASK_CATEGORIES, ...STORY_CATEGORIES])
)

function CreatePostModal({ open, editingPost = null, onClose, onPublish, onSaveEdit }) {
  const [entryType, setEntryType] = useState('STORY')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [publishing, setPublishing] = useState(false)

  useEffect(() => {
    if (open && editingPost) {
      setEntryType(editingPost.entryType || 'POST')
      setTitle(editingPost.title || '')
      setContent(editingPost.content || '')
      setCategory(editingPost.category || '')
      setAnonymous(Boolean(editingPost.anonymous))
    } else if (open) {
      setEntryType('STORY')
      setTitle('')
      setContent('')
      setCategory('')
      setAnonymous(false)
    }
  }, [open, editingPost])

  if (!open) return null

  const handleClose = () => {
    if (publishing) return
    onClose()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    setPublishing(true)
    const payload = {
      entryType,
      category: category || null,
      title: title.trim() || null,
      content: content.trim(),
      anonymous,
    }
    const ok = editingPost
      ? await onSaveEdit(editingPost.id, payload)
      : await onPublish(payload)
    setPublishing(false)
    if (ok) {
      setTitle('')
      setContent('')
      setCategory('')
      setAnonymous(false)
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-post-modal-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-lavender-200 shadow-soft p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 id="create-post-modal-title" className="text-lg font-extrabold text-purple-950">
              {editingPost ? 'Edit Post' : 'Create Post'}
            </h3>
            <p className="text-xs text-navy-600">
              {editingPost
                ? 'Update your message, optional headline, or privacy preference.'
                : 'Share a personal story or ask the community a question.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close post composer"
            className="p-1.5 rounded-xl text-navy-500 hover:bg-lavender-50 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Post Type: STORY or QUESTION (preserve POST when editing a legacy POST) */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-purple-900">Post Type</span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setEntryType('STORY')}
                className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                  entryType === 'STORY'
                    ? 'bg-purple-50 border-purple-500 text-purple-950'
                    : 'bg-white border-lavender-200 text-navy-700 hover:border-purple-300'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                  <BookOpen className="h-3.5 w-3.5 text-purple-700" />
                  STORY
                </span>
                <p className="mt-0.5 text-[11px] text-navy-600 leading-snug">
                  Personal, college, inspirational, or safety awareness experience
                </p>
              </button>

              <button
                type="button"
                onClick={() => setEntryType('QUESTION')}
                className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                  entryType === 'QUESTION'
                    ? 'bg-purple-50 border-purple-500 text-purple-950'
                    : 'bg-white border-lavender-200 text-navy-700 hover:border-purple-300'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                  <HelpCircle className="h-3.5 w-3.5 text-purple-700" />
                  QUESTION
                </span>
                <p className="mt-0.5 text-[11px] text-navy-600 leading-snug">
                  Ask a question &amp; seek advice on safety or college life
                </p>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="modal-post-headline" className="block text-xs font-bold text-purple-900 mb-1">
              Optional Headline
            </label>
            <input
              id="modal-post-headline"
              type="text"
              maxLength={160}
              placeholder={
                entryType === 'QUESTION'
                  ? 'e.g., How can I handle unwanted messages safely?'
                  : 'e.g., Overcoming my hesitation in college seminars'
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs sm:text-sm focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label htmlFor="modal-post-content" className="block text-xs font-bold text-purple-900 mb-1">
              Message
            </label>
            <textarea
              id="modal-post-content"
              rows={4}
              required
              maxLength={5000}
              placeholder={
                entryType === 'QUESTION'
                  ? 'Describe what advice or guidance you are looking for...'
                  : 'Write your story, reflection, or safety experience...'
              }
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs sm:text-sm focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label htmlFor="modal-post-category" className="block text-xs font-bold text-purple-900 mb-1">
              Optional Category
            </label>
            <select
              id="modal-post-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-purple-500"
            >
              <option value="">None (Optional)</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2.5 rounded-xl bg-lavender-50/70 border border-lavender-200 px-3.5 py-2.5 text-xs font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="h-4 w-4 rounded border-lavender-300 text-purple-700"
            />
            <Lock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
            <span>Post anonymously (shown as &ldquo;Anonymous Sakhi&rdquo;)</span>
          </label>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-xl border border-lavender-300 text-xs font-bold text-navy-700 hover:bg-lavender-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={publishing || !content.trim()}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              {publishing ? 'Saving...' : editingPost ? 'Save Changes' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePostModal
