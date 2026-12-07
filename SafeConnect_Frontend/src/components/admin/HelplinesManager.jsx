import { useCallback, useEffect, useState } from 'react'
import { ExternalLink, Eye, EyeOff, Pencil, PhoneCall, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import {
  createAdminHelpline,
  deleteAdminHelpline,
  listAdminHelplines,
  toggleAdminHelplinePublish,
  updateAdminHelpline,
} from '../../services/adminService'
import { AdminAlert, AdminLoadingState, AdminModal, AdminPublishBadge } from './AdminCommon.jsx'

function emptyHelplineForm() {
  return {
    name: '',
    contactNumber: '',
    authority: 'Government of India',
    category: 'Emergency',
    availability: '24x7 Toll-Free',
    description: '',
    officialWebsite: '',
    verifiedSource: false,
    published: false,
  }
}

function HelplinesManager({ token }) {
  const [helplines, setHelplines] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyHelplineForm())
  const [saving, setSaving] = useState(false)

  const loadHelplines = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminHelplines(token)
      setHelplines(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadHelplines()
  }, [loadHelplines])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyHelplineForm())
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditingId(item.id)
    setForm({
      name: item.name || '',
      contactNumber: item.contactNumber || '',
      authority: item.authority || '',
      category: item.category || 'Emergency',
      availability: item.availability || '24x7 Toll-Free',
      description: item.description || '',
      officialWebsite: item.officialWebsite || '',
      verifiedSource: Boolean(item.verifiedSource),
      published: Boolean(item.published),
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setAlert({ type: 'error', message: '' })
    try {
      const payload = {
        name: form.name.trim(),
        contactNumber: form.contactNumber.trim(),
        authority: form.authority.trim(),
        category: form.category.trim(),
        availability: form.availability.trim(),
        description: form.description.trim(),
        officialWebsite: form.officialWebsite.trim() || null,
        verifiedSource: Boolean(form.verifiedSource),
        published: Boolean(form.published),
      }
      if (editingId) {
        await updateAdminHelpline(token, editingId, payload)
        setAlert({ type: 'success', message: `Updated helpline "${payload.name}".` })
      } else {
        await createAdminHelpline(token, payload)
        setAlert({ type: 'success', message: `Saved helpline "${payload.name}".` })
      }
      setModalOpen(false)
      await loadHelplines()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (item) => {
    try {
      await toggleAdminHelplinePublish(token, item.id, !item.published)
      setAlert({
        type: 'success',
        message: `"${item.name}" is now ${!item.published ? 'Published' : 'Hidden'}.`,
      })
      await loadHelplines()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete helpline "${item.name}" (${item.contactNumber})?`)) return
    try {
      await deleteAdminHelpline(token, item.id)
      setAlert({ type: 'success', message: `Deleted helpline "${item.name}".` })
      await loadHelplines()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  if (loading) {
    return <AdminLoadingState label="Loading Verified Helplines..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">Emergency Helplines Management</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Only official, verified helpline numbers can be published to public Safety Resources.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Verified Helpline
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      <div className="space-y-3">
        {helplines.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-purple-700 text-white text-sm font-extrabold">
                  <PhoneCall className="h-3.5 w-3.5" />
                  {item.contactNumber}
                </span>
                <h3 className="text-base font-extrabold text-purple-900">{item.name}</h3>
                <AdminPublishBadge published={item.published} />
                {item.verifiedSource && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[11px] font-bold">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Source
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-purple-700">
                {item.authority} · {item.category} · {item.availability}
              </p>
              <p className="text-xs sm:text-sm text-navy-600">{item.description}</p>
              {item.officialWebsite && (
                <a
                  href={item.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline"
                >
                  {item.officialWebsite}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleTogglePublish(item)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
              >
                {item.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {item.published ? 'Unpublish' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item)}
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
        title={editingId ? 'Edit Helpline' : 'Add Helpline'}
        subtitle="Verify the number from an official government/institutional source before publishing."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Helpline Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Contact Number *</label>
              <input
                type="text"
                required
                value={form.contactNumber}
                onChange={(e) => setForm((p) => ({ ...p, contactNumber: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Official Authority</label>
              <input
                type="text"
                value={form.authority}
                onChange={(e) => setForm((p) => ({ ...p, authority: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Availability</label>
              <input
                type="text"
                value={form.availability}
                onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Official Website</label>
              <input
                type="url"
                placeholder="https://..."
                value={form.officialWebsite}
                onChange={(e) => setForm((p) => ({ ...p, officialWebsite: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Description *</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <div className="space-y-2 rounded-2xl bg-lavender-50 border border-lavender-200 p-4">
            <label className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.verifiedSource}
                onChange={(e) => setForm((p) => ({ ...p, verifiedSource: e.target.checked }))}
                className="rounded border-lavender-300 text-purple-700 mt-0.5"
              />
              <span>Verified against an official government or recognized institutional source</span>
            </label>

            <label className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="rounded border-lavender-300 text-purple-700 mt-0.5"
              />
              <span>Publish to public Emergency Helplines directory</span>
            </label>
          </div>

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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Save Helpline'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default HelplinesManager
