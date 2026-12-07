import { useCallback, useEffect, useState } from 'react'
import { Download, Eye, EyeOff, FileText, Pencil, Plus, Trash2, Upload } from 'lucide-react'
import {
  deleteAdminDownload,
  listAdminDownloads,
  toggleAdminDownloadPublish,
  triggerAdminDownloadFile,
  updateAdminDownload,
  uploadAdminDownload,
} from '../../services/adminService'
import { AdminAlert, AdminLoadingState, AdminModal, AdminPublishBadge } from './AdminCommon.jsx'

const MAX_BYTES = 10 * 1024 * 1024
const ALLOWED_EXT = /\.(pdf|txt|doc|docx|png|jpg|jpeg)$/i

function formatSize(bytes) {
  if (!bytes) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function DownloadsManager({ token }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [published, setPublished] = useState(true)
  const [selectedFile, setSelectedFile] = useState(null)
  const [saving, setSaving] = useState(false)

  const loadItems = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminDownloads(token)
      setItems(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadItems()
  }, [loadItems])

  const openCreate = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
    setPublished(true)
    setSelectedFile(null)
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditingId(item.id)
    setTitle(item.title || '')
    setDescription(item.description || '')
    setPublished(Boolean(item.published))
    setSelectedFile(null)
    setModalOpen(true)
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null
    if (!file) {
      setSelectedFile(null)
      return
    }
    if (!ALLOWED_EXT.test(file.name)) {
      setAlert({
        type: 'error',
        message: 'Unsupported file type. Allowed formats: PDF, TXT, DOC, DOCX, PNG, JPG.',
      })
      e.target.value = ''
      return
    }
    if (file.size > MAX_BYTES) {
      setAlert({ type: 'error', message: 'File size must not exceed 10 MB.' })
      e.target.value = ''
      return
    }
    setSelectedFile(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!editingId && !selectedFile) {
      setAlert({ type: 'error', message: 'Please select a file to upload.' })
      return
    }

    setSaving(true)
    setAlert({ type: 'error', message: '' })
    try {
      if (editingId) {
        await updateAdminDownload(token, editingId, {
          title: title.trim(),
          description: description.trim(),
          published,
          file: selectedFile,
        })
        setAlert({ type: 'success', message: `Updated downloadable resource "${title.trim()}".` })
      } else {
        await uploadAdminDownload(token, {
          title: title.trim(),
          description: description.trim(),
          published,
          file: selectedFile,
        })
        setAlert({ type: 'success', message: `Uploaded "${title.trim()}" successfully.` })
      }
      setModalOpen(false)
      await loadItems()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (item) => {
    try {
      await toggleAdminDownloadPublish(token, item.id, !item.published)
      setAlert({
        type: 'success',
        message: `"${item.title}" is now ${!item.published ? 'Published' : 'Hidden'}.`,
      })
      await loadItems()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}" and remove its stored file?`)) return
    try {
      await deleteAdminDownload(token, item.id)
      setAlert({ type: 'success', message: `Deleted "${item.title}".` })
      await loadItems()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  if (loading) {
    return <AdminLoadingState label="Loading Downloadable Resources..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">Downloadable Resources</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Upload real safety checklists/guides (PDF, TXT, DOC, DOCX, PNG, JPG up to 10 MB), replace files, or toggle visibility.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Upload File
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="h-11 w-11 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-extrabold text-purple-900">{item.title}</h3>
                  <AdminPublishBadge published={item.published} />
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[10px] font-bold text-purple-800">
                    {item.formatLabel} · {formatSize(item.fileSizeBytes)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-navy-600">{item.description}</p>
                <p className="text-[11px] text-navy-500">
                  File: <code className="text-purple-700">{item.fileName}</code>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => triggerAdminDownloadFile(token, item)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-purple-800 hover:bg-lavender-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Test File
              </button>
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
                Edit / Replace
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
        title={editingId ? 'Edit / Replace Downloadable File' : 'Upload New Safety Resource'}
        subtitle="Files are saved on the SafeConnect server and served dynamically."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Resource Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Description *</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">
              {editingId ? 'Replacement File (optional)' : 'Upload File *'}
            </label>
            <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-lavender-300 bg-lavender-50/50 hover:border-purple-500 cursor-pointer">
              <Upload className="h-5 w-5 text-purple-700 shrink-0" />
              <div className="text-xs text-navy-700">
                {selectedFile ? (
                  <span className="font-bold text-purple-900">
                    {selectedFile.name} ({formatSize(selectedFile.size)})
                  </span>
                ) : (
                  <span>Click to select PDF, TXT, DOC, DOCX, PNG, or JPG (max 10 MB)</span>
                )}
              </div>
              <input type="file" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="rounded border-lavender-300 text-purple-700"
            />
            Published on Public Downloads Page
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
              {saving ? 'Uploading...' : editingId ? 'Save Changes' : 'Upload Resource'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default DownloadsManager
