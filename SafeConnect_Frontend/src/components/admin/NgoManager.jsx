import { useCallback, useEffect, useState } from 'react'
import { Building2, ExternalLink, Eye, EyeOff, Info, MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import {
  createAdminNgo,
  deleteAdminNgo,
  listAdminNgos,
  toggleAdminNgoPublish,
  updateAdminNgo,
} from '../../services/adminService'
import { AdminAlert, AdminLoadingState, AdminModal, AdminPublishBadge } from './AdminCommon.jsx'

function emptyNgoForm() {
  return {
    name: '',
    serviceCategory: '',
    audienceFocus: 'Students & Families',
    description: '',
    location: '',
    contactPhone: '',
    contactEmail: '',
    officialWebsite: '',
    availability: '',
    published: false,
  }
}

function NgoManager({ token }) {
  const [ngos, setNgos] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyNgoForm())
  const [saving, setSaving] = useState(false)

  const loadNgos = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminNgos(token)
      setNgos(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadNgos()
  }, [loadNgos])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyNgoForm())
    setModalOpen(true)
  }

  const openEdit = (ngo) => {
    setEditingId(ngo.id)
    setForm({
      name: ngo.name || '',
      serviceCategory: ngo.serviceCategory || '',
      audienceFocus: ngo.audienceFocus || 'Students & Families',
      description: ngo.description || '',
      location: ngo.location || '',
      contactPhone: ngo.contactPhone || '',
      contactEmail: ngo.contactEmail || '',
      officialWebsite: ngo.officialWebsite || '',
      availability: ngo.availability || '',
      published: Boolean(ngo.published),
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
        serviceCategory: form.serviceCategory.trim(),
        audienceFocus: form.audienceFocus.trim(),
        description: form.description.trim(),
        location: form.location.trim() || null,
        contactPhone: form.contactPhone.trim() || null,
        contactEmail: form.contactEmail.trim() || null,
        officialWebsite: form.officialWebsite.trim() || null,
        availability: form.availability.trim() || null,
        published: Boolean(form.published),
      }
      if (editingId) {
        await updateAdminNgo(token, editingId, payload)
        setAlert({ type: 'success', message: `Updated NGO entry "${payload.name}".` })
      } else {
        await createAdminNgo(token, payload)
        setAlert({ type: 'success', message: `Added NGO entry "${payload.name}".` })
      }
      setModalOpen(false)
      await loadNgos()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (ngo) => {
    try {
      await toggleAdminNgoPublish(token, ngo.id, !ngo.published)
      setAlert({
        type: 'success',
        message: `"${ngo.name}" is now ${!ngo.published ? 'Published' : 'Unpublished'}.`,
      })
      await loadNgos()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (ngo) => {
    if (!window.confirm(`Delete NGO "${ngo.name}"?`)) return
    try {
      await deleteAdminNgo(token, ngo.id)
      setAlert({ type: 'success', message: `Deleted NGO "${ngo.name}".` })
      await loadNgos()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  if (loading) {
    return <AdminLoadingState label="Loading NGO Directory..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">NGO Directory Management</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Add only real, verified support organizations. Published NGOs replace homepage placeholders immediately.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add NGO
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      {ngos.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-lavender-300 p-10 text-center space-y-2">
          <div className="h-12 w-12 rounded-2xl bg-lavender-100 text-purple-700 mx-auto flex items-center justify-center">
            <Info className="h-6 w-6" />
          </div>
          <h3 className="text-base font-extrabold text-purple-900">No NGOs Registered Yet</h3>
          <p className="text-xs sm:text-sm text-navy-600 max-w-md mx-auto">
            SafeConnect intentionally keeps this directory empty instead of showing invented NGO partnerships. Click &ldquo;Add NGO&rdquo; when verified organizations are onboarded.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {ngos.map((ngo) => (
            <div
              key={ngo.id}
              className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Building2 className="h-4 w-4 text-purple-700 shrink-0" />
                  <h3 className="text-base font-extrabold text-purple-900">{ngo.name}</h3>
                  <AdminPublishBadge published={ngo.published} />
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[11px] font-bold">
                    {ngo.serviceCategory}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-navy-600">{ngo.description}</p>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-navy-600">
                  {ngo.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-purple-600" />
                      {ngo.location}
                    </span>
                  )}
                  {ngo.contactPhone && <span>Phone: {ngo.contactPhone}</span>}
                  {ngo.contactEmail && <span>Email: {ngo.contactEmail}</span>}
                  {ngo.officialWebsite && (
                    <a
                      href={ngo.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-purple-700 font-semibold hover:underline"
                    >
                      Website <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleTogglePublish(ngo)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
                >
                  {ngo.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {ngo.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(ngo)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(ngo)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit NGO Organization' : 'Add Verified NGO'}
        subtitle="Enter accurate service details, contact information, and official website."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Organization Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Service Category *</label>
              <input
                type="text"
                required
                placeholder="e.g. Legal Aid, Counseling, Youth Support"
                value={form.serviceCategory}
                onChange={(e) => setForm((p) => ({ ...p, serviceCategory: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Audience Focus</label>
              <input
                type="text"
                value={form.audienceFocus}
                onChange={(e) => setForm((p) => ({ ...p, audienceFocus: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Location / City</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Contact Phone</label>
              <input
                type="text"
                value={form.contactPhone}
                onChange={(e) => setForm((p) => ({ ...p, contactPhone: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Contact Email</label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm((p) => ({ ...p, contactEmail: e.target.value }))}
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

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Availability</label>
              <input
                type="text"
                placeholder="e.g. Mon-Sat 10am-6pm"
                value={form.availability}
                onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value }))}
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

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              className="rounded border-lavender-300 text-purple-700"
            />
            Publish to public Support Directory &amp; Homepage Preview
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create NGO Entry'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default NgoManager
