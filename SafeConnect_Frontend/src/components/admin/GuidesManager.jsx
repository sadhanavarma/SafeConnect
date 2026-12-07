import { useCallback, useEffect, useState } from 'react'
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import {
  createAdminGuide,
  deleteAdminGuide,
  listAdminGuides,
  toggleAdminGuidePublish,
  updateAdminGuide,
} from '../../services/adminService'
import {
  AdminAlert,
  AdminLoadingState,
  AdminModal,
  AdminPublishBadge,
  arrayToLines,
  linesToArray,
  slugify,
} from './AdminCommon.jsx'

const GUIDE_ICONS = ['Siren', 'Lock', 'UserX', 'Flag', 'FolderCheck', 'Navigation']

function emptyGuideForm() {
  return {
    title: '',
    slug: '',
    summary: '',
    iconName: 'Siren',
    stepsText: '',
    checklistText: '',
    published: true,
  }
}

function GuidesManager({ token }) {
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [slugTouched, setSlugTouched] = useState(false)
  const [form, setForm] = useState(emptyGuideForm())
  const [saving, setSaving] = useState(false)

  const loadGuides = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminGuides(token)
      setGuides(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadGuides()
  }, [loadGuides])

  const openCreate = () => {
    setEditingId(null)
    setSlugTouched(false)
    setForm(emptyGuideForm())
    setModalOpen(true)
  }

  const openEdit = (guide) => {
    setEditingId(guide.id)
    setSlugTouched(true)
    setForm({
      title: guide.title || '',
      slug: guide.slug || '',
      summary: guide.summary || '',
      iconName: guide.iconName || 'Siren',
      stepsText: arrayToLines(guide.steps),
      checklistText: arrayToLines(guide.checklist),
      published: Boolean(guide.published),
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
        summary: form.summary.trim(),
        iconName: form.iconName || 'Siren',
        steps: linesToArray(form.stepsText),
        checklist: linesToArray(form.checklistText),
        published: Boolean(form.published),
      }
      if (editingId) {
        await updateAdminGuide(token, editingId, payload)
        setAlert({ type: 'success', message: `Updated guide "${payload.title}".` })
      } else {
        await createAdminGuide(token, payload)
        setAlert({ type: 'success', message: `Created guide "${payload.title}".` })
      }
      setModalOpen(false)
      await loadGuides()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (guide) => {
    try {
      await toggleAdminGuidePublish(token, guide.id, !guide.published)
      setAlert({
        type: 'success',
        message: `"${guide.title}" is now ${!guide.published ? 'Published' : 'Draft'}.`,
      })
      await loadGuides()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (guide) => {
    if (!window.confirm(`Delete quick guide "${guide.title}"?`)) return
    try {
      await deleteAdminGuide(token, guide.id)
      setAlert({ type: 'success', message: `Deleted guide "${guide.title}".` })
      await loadGuides()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  if (loading) {
    return <AdminLoadingState label="Loading Quick Safety Guides..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">Quick Safety Guides</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Add, edit, publish/unpublish, or remove quick step-by-step action checklists.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Quick Guide
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      <div className="space-y-3">
        {guides.map((guide) => (
          <div
            key={guide.id}
            className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-purple-900">{guide.title}</h3>
                <AdminPublishBadge published={guide.published} />
              </div>
              <p className="text-xs sm:text-sm text-navy-600">{guide.summary}</p>
              <p className="text-[11px] text-navy-500">
                Slug: <code className="text-purple-700">{guide.slug}</code> ·{' '}
                {guide.steps?.length || 0} steps · {guide.checklist?.length || 0} checklist items
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleTogglePublish(guide)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
              >
                {guide.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {guide.published ? 'Unpublish' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(guide)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(guide)}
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
        title={editingId ? 'Edit Quick Safety Guide' : 'Add Quick Safety Guide'}
        subtitle="Provide clear step-by-step instructions and an actionable checklist."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Guide Title *</label>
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
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Icon</label>
            <select
              value={form.iconName}
              onChange={(e) => setForm((p) => ({ ...p, iconName: e.target.value }))}
              className="w-full sm:w-1/2 px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm bg-white"
            >
              {GUIDE_ICONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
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

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">
              Action Steps (one per line)
            </label>
            <textarea
              rows={4}
              value={form.stepsText}
              onChange={(e) => setForm((p) => ({ ...p, stepsText: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">
              Quick Action Checklist (one per line)
            </label>
            <textarea
              rows={3}
              value={form.checklistText}
              onChange={(e) => setForm((p) => ({ ...p, checklistText: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              className="rounded border-lavender-300 text-purple-700"
            />
            Published on Public Site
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Guide'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default GuidesManager
