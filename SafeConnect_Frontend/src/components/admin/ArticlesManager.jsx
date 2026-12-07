import { useCallback, useEffect, useState } from 'react'
import { Clock, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import {
  createAdminArticle,
  deleteAdminArticle,
  listAdminArticles,
  toggleAdminArticlePublish,
  updateAdminArticle,
} from '../../services/adminService'
import {
  AdminAlert,
  AdminLoadingState,
  AdminModal,
  AdminPublishBadge,
  slugify,
} from './AdminCommon.jsx'

function emptyArticleForm() {
  return {
    title: '',
    slug: '',
    readTime: '4 min read',
    summary: '',
    content: '',
    sections: [{ heading: '', body: '' }],
    keyTakeaway: '',
    published: true,
  }
}

function ArticlesManager({ token }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [slugTouched, setSlugTouched] = useState(false)
  const [form, setForm] = useState(emptyArticleForm())
  const [saving, setSaving] = useState(false)

  const loadArticles = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminArticles(token)
      setArticles(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadArticles()
  }, [loadArticles])

  const openCreate = () => {
    setEditingId(null)
    setSlugTouched(false)
    setForm(emptyArticleForm())
    setModalOpen(true)
  }

  const openEdit = (article) => {
    setEditingId(article.id)
    setSlugTouched(true)
    setForm({
      title: article.title || '',
      slug: article.slug || '',
      readTime: article.readTime || '4 min read',
      summary: article.summary || '',
      content: article.content || '',
      sections:
        article.sections?.length > 0
          ? article.sections.map((s) => ({ ...s }))
          : [{ heading: '', body: '' }],
      keyTakeaway: article.keyTakeaway || '',
      published: Boolean(article.published),
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setAlert({ type: 'error', message: '' })
    try {
      const payload = {
        title: form.title.trim(),
        slug: (form.slug.trim() || slugify(form.title)).toLowerCase(),
        readTime: form.readTime.trim() || '4 min read',
        summary: form.summary.trim(),
        content: form.content.trim() || form.summary.trim(),
        sections: form.sections
          .map((s) => ({ heading: s.heading.trim(), body: s.body.trim() }))
          .filter((s) => s.heading || s.body),
        keyTakeaway: form.keyTakeaway.trim(),
        published: Boolean(form.published),
      }
      if (editingId) {
        await updateAdminArticle(token, editingId, payload)
        setAlert({ type: 'success', message: `Updated article "${payload.title}".` })
      } else {
        await createAdminArticle(token, payload)
        setAlert({ type: 'success', message: `Created article "${payload.title}".` })
      }
      setModalOpen(false)
      await loadArticles()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (article) => {
    try {
      await toggleAdminArticlePublish(token, article.id, !article.published)
      setAlert({
        type: 'success',
        message: `"${article.title}" is now ${!article.published ? 'Published' : 'Draft'}.`,
      })
      await loadArticles()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (article) => {
    if (!window.confirm(`Delete awareness article "${article.title}"?`)) return
    try {
      await deleteAdminArticle(token, article.id)
      setAlert({ type: 'success', message: `Deleted article "${article.title}".` })
      await loadArticles()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  if (loading) {
    return <AdminLoadingState label="Loading Awareness Articles..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">Awareness Articles</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Create, edit, draft/publish, or delete educational reads displayed on the platform.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Article
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      <div className="space-y-3">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-purple-900">{article.title}</h3>
                <AdminPublishBadge published={article.published} />
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-navy-600">
                  <Clock className="h-3 w-3 text-purple-600" />
                  {article.readTime}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-navy-600">{article.summary}</p>
              <p className="text-[11px] text-navy-500">
                Slug: <code className="text-purple-700">{article.slug}</code> ·{' '}
                {article.sections?.length || 0} section(s)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleTogglePublish(article)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
              >
                {article.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {article.published ? 'Move to Draft' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(article)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(article)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Awareness Article' : 'Create Awareness Article'}
        subtitle="Set article status to Draft to hide or Published to make it visible immediately."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-navy-800 mb-1">Article Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const val = e.target.value
                  setForm((p) => ({
                    ...p,
                    title: val,
                    slug: slugTouched ? p.slug : slugify(val),
                  }))
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Read Time</label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm((p) => ({ ...p, readTime: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Slug *</label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true)
                setForm((p) => ({ ...p, slug: e.target.value }))
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Summary *</label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <div className="space-y-2 rounded-2xl bg-lavender-50/50 border border-lavender-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900">Article Sections</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    sections: [...p.sections, { heading: '', body: '' }],
                  }))
                }
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                + Add Section
              </button>
            </div>
            {form.sections.map((sec, idx) => (
              <div key={idx} className="rounded-xl bg-white border border-lavender-200 p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Section heading"
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...form.sections]
                      next[idx] = { ...next[idx], heading: e.target.value }
                      setForm((p) => ({ ...p, sections: next }))
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        sections: p.sections.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-red-600 font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Section body"
                  value={sec.body}
                  onChange={(e) => {
                    const next = [...form.sections]
                    next[idx] = { ...next[idx], body: e.target.value }
                    setForm((p) => ({ ...p, sections: next }))
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Key Takeaway</label>
            <textarea
              rows={2}
              value={form.keyTakeaway}
              onChange={(e) => setForm((p) => ({ ...p, keyTakeaway: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              className="rounded border-lavender-300 text-purple-700"
            />
            Publish immediately (unchecked saves as Draft)
          </label>

          <div className="pt-3 border-t border-lavender-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-lavender-300 text-xs sm:text-sm font-semibold text-navy-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Save Article'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default ArticlesManager
