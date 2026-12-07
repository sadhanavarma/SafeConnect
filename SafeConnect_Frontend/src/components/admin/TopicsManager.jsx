import { useCallback, useEffect, useState } from 'react'
import { ExternalLink, Eye, EyeOff, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import {
  createAdminTopic,
  deleteAdminTopic,
  listAdminTopics,
  toggleAdminTopicPublish,
  updateAdminTopic,
} from '../../services/adminService'
import { getTopicPublicRoute } from '../../services/resourcesService'
import {
  AdminAlert,
  AdminLoadingState,
  AdminModal,
  AdminPublishBadge,
  arrayToLines,
  linesToArray,
  slugify,
} from './AdminCommon.jsx'

const ICON_OPTIONS = [
  'Shield',
  'HeartHandshake',
  'Laptop',
  'Scale',
  'Zap',
  'Brain',
  'GraduationCap',
  'BriefcaseBusiness',
  'MapPin',
  'Home',
]

function emptyTopicForm(nextOrder = 1) {
  return {
    title: '',
    slug: '',
    category: 'General Safety',
    targetAudience: 'All Ages',
    iconName: 'Shield',
    displayOrder: nextOrder,
    shortDescription: '',
    introduction: '',
    riskTypes: [{ title: '', detail: '' }],
    warningSignsText: '',
    realLifeExamples: [{ title: '', scenario: '', action: '' }],
    practicalStepsText: '',
    dosText: '',
    dontsText: '',
    evidenceText: '',
    reportingText: '',
    relevantResources: [{ label: '', detail: '', tel: '', url: '', to: '' }],
    published: true,
  }
}

function dtoToForm(item) {
  return {
    title: item.title || '',
    slug: item.slug || '',
    category: item.category || 'General Safety',
    targetAudience: item.targetAudience || 'All Ages',
    iconName: item.iconName || 'Shield',
    displayOrder: item.displayOrder ?? 1,
    shortDescription: item.shortDescription || '',
    introduction: item.introduction || '',
    riskTypes:
      item.riskTypes?.length > 0 ? item.riskTypes.map((r) => ({ ...r })) : [{ title: '', detail: '' }],
    warningSignsText: arrayToLines(item.warningSigns),
    realLifeExamples:
      item.realLifeExamples?.length > 0
        ? item.realLifeExamples.map((e) => ({ ...e }))
        : [{ title: '', scenario: '', action: '' }],
    practicalStepsText: arrayToLines(item.practicalSteps),
    dosText: arrayToLines(item.dos),
    dontsText: arrayToLines(item.donts),
    evidenceText: arrayToLines(item.evidencePreservation),
    reportingText: arrayToLines(item.reportingOptions),
    relevantResources:
      item.relevantResources?.length > 0
        ? item.relevantResources.map((r) => ({
            label: r.label || '',
            detail: r.detail || '',
            tel: r.tel || '',
            url: r.url || '',
            to: r.to || '',
          }))
        : [{ label: '', detail: '', tel: '', url: '', to: '' }],
    published: Boolean(item.published),
  }
}

function formToPayload(form) {
  return {
    title: form.title.trim(),
    slug: (form.slug.trim() || slugify(form.title)).toLowerCase(),
    category: form.category.trim() || 'General Safety',
    targetAudience: form.targetAudience.trim() || 'All Ages',
    iconName: form.iconName || 'Shield',
    displayOrder: Number(form.displayOrder) || 0,
    shortDescription: form.shortDescription.trim(),
    introduction: form.introduction.trim(),
    riskTypes: form.riskTypes
      .map((r) => ({ title: r.title.trim(), detail: r.detail.trim() }))
      .filter((r) => r.title || r.detail),
    warningSigns: linesToArray(form.warningSignsText),
    realLifeExamples: form.realLifeExamples
      .map((ex) => ({
        title: ex.title.trim(),
        scenario: ex.scenario.trim(),
        action: ex.action.trim(),
      }))
      .filter((ex) => ex.title || ex.scenario || ex.action),
    practicalSteps: linesToArray(form.practicalStepsText),
    dos: linesToArray(form.dosText),
    donts: linesToArray(form.dontsText),
    evidencePreservation: linesToArray(form.evidenceText),
    reportingOptions: linesToArray(form.reportingText),
    relevantResources: form.relevantResources
      .map((res) => ({
        label: res.label.trim(),
        detail: res.detail.trim(),
        tel: res.tel.trim() || null,
        url: res.url.trim() || null,
        to: res.to.trim() || null,
      }))
      .filter((res) => res.label),
    published: Boolean(form.published),
  }
}

function TopicsManager({ token }) {
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [editingId, setEditingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyTopicForm())
  const [slugTouched, setSlugTouched] = useState(false)
  const [saving, setSaving] = useState(false)

  const loadTopics = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminTopics(token)
      setTopics(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadTopics()
  }, [loadTopics])

  const openCreateModal = () => {
    setEditingId(null)
    setSlugTouched(false)
    setForm(emptyTopicForm(topics.length + 1))
    setModalOpen(true)
  }

  const openEditModal = (topic) => {
    setEditingId(topic.id)
    setSlugTouched(true)
    setForm(dtoToForm(topic))
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setAlert({ type: 'error', message: '' })
    try {
      const payload = formToPayload(form)
      if (editingId) {
        await updateAdminTopic(token, editingId, payload)
        setAlert({ type: 'success', message: `Updated topic "${payload.title}".` })
      } else {
        await createAdminTopic(token, payload)
        setAlert({ type: 'success', message: `Created topic "${payload.title}".` })
      }
      setModalOpen(false)
      await loadTopics()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (topic) => {
    try {
      await toggleAdminTopicPublish(token, topic.id, !topic.published)
      setAlert({
        type: 'success',
        message: `"${topic.title}" is now ${!topic.published ? 'Published' : 'Hidden (Draft)'}.`,
      })
      await loadTopics()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (topic) => {
    if (!window.confirm(`Delete safety topic "${topic.title}" permanently?`)) return
    try {
      await deleteAdminTopic(token, topic.id)
      setAlert({ type: 'success', message: `Deleted topic "${topic.title}".` })
      await loadTopics()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const filtered = topics.filter((item) => {
    if (statusFilter === 'published' && !item.published) return false
    if (statusFilter === 'draft' && item.published) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      item.title.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.targetAudience.toLowerCase().includes(q)
    )
  })

  if (loading) {
    return <AdminLoadingState label="Loading Safety Resources topics..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">Safety Resources &amp; Topics</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Create, edit, publish/unpublish, or remove safety topics synced directly with `/safety-resources`.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-800 hover:to-purple-700 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start lg:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Safety Topic
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug, category, or audience..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-lavender-200 text-sm focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {['all', 'published', 'draft'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize border cursor-pointer transition-colors ${
                statusFilter === key
                  ? 'bg-purple-700 text-white border-purple-700'
                  : 'bg-white text-navy-700 border-lavender-200 hover:bg-lavender-50'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Topic List */}
      <div className="space-y-3">
        {filtered.map((topic) => (
          <div
            key={topic.id}
            className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-lavender-100 text-purple-800 text-[11px] font-bold">
                  #{topic.displayOrder}
                </span>
                <h3 className="text-base font-extrabold text-purple-900">{topic.title}</h3>
                <AdminPublishBadge published={topic.published} />
                <span className="px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[11px] font-semibold text-purple-800">
                  {topic.targetAudience}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-navy-600">{topic.shortDescription}</p>
              <p className="text-[11px] text-navy-500">
                Slug: <code className="text-purple-700">{topic.slug}</code> · Category:{' '}
                {topic.category}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {topic.published && (
                <a
                  href={getTopicPublicRoute(topic.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-purple-800 hover:bg-lavender-50"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  View
                </a>
              )}
              <button
                type="button"
                onClick={() => handleTogglePublish(topic)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
              >
                {topic.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {topic.published ? 'Unpublish' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={() => openEditModal(topic)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(topic)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-lavender-200 p-8 text-center text-sm text-navy-600">
            No safety topics match the current search or filter.
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Safety Topic' : 'Add New Safety Topic'}
        subtitle="Changes saved here are persisted to MySQL and live-synced to public topic pages."
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Topic Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const val = e.target.value
                  setForm((prev) => ({
                    ...prev,
                    title: val,
                    slug: slugTouched ? prev.slug : slugify(val),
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
                  setForm((prev) => ({ ...prev, slug: e.target.value }))
                }}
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
              <label className="block text-xs font-bold text-navy-800 mb-1">Target Audience Badge</label>
              <input
                type="text"
                value={form.targetAudience}
                onChange={(e) => setForm((p) => ({ ...p, targetAudience: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Icon</label>
              <select
                value={form.iconName}
                onChange={(e) => setForm((p) => ({ ...p, iconName: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm bg-white"
              >
                {ICON_OPTIONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Display Order</label>
              <input
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm((p) => ({ ...p, displayOrder: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Short Description *</label>
            <input
              type="text"
              required
              maxLength={400}
              value={form.shortDescription}
              onChange={(e) => setForm((p) => ({ ...p, shortDescription: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Detailed Introduction *</label>
            <textarea
              rows={3}
              required
              value={form.introduction}
              onChange={(e) => setForm((p) => ({ ...p, introduction: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          {/* Risk Types */}
          <div className="space-y-2 rounded-2xl bg-lavender-50/50 border border-lavender-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900">Types of Risks / Problems</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    riskTypes: [...p.riskTypes, { title: '', detail: '' }],
                  }))
                }
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                + Add Risk
              </button>
            </div>
            {form.riskTypes.map((risk, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <input
                  type="text"
                  placeholder="Risk title"
                  value={risk.title}
                  onChange={(e) => {
                    const next = [...form.riskTypes]
                    next[idx] = { ...next[idx], title: e.target.value }
                    setForm((p) => ({ ...p, riskTypes: next }))
                  }}
                  className="sm:col-span-4 px-3 py-2 rounded-xl border border-lavender-200 text-xs bg-white"
                />
                <input
                  type="text"
                  placeholder="Risk detail"
                  value={risk.detail}
                  onChange={(e) => {
                    const next = [...form.riskTypes]
                    next[idx] = { ...next[idx], detail: e.target.value }
                    setForm((p) => ({ ...p, riskTypes: next }))
                  }}
                  className="sm:col-span-7 px-3 py-2 rounded-xl border border-lavender-200 text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      riskTypes: p.riskTypes.filter((_, i) => i !== idx),
                    }))
                  }
                  className="sm:col-span-1 text-xs text-red-600 font-bold cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Real Life Examples */}
          <div className="space-y-2 rounded-2xl bg-lavender-50/50 border border-lavender-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900">Real-Life Scenarios</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    realLifeExamples: [
                      ...p.realLifeExamples,
                      { title: '', scenario: '', action: '' },
                    ],
                  }))
                }
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                + Add Scenario
              </button>
            </div>
            {form.realLifeExamples.map((ex, idx) => (
              <div key={idx} className="space-y-2 rounded-xl bg-white border border-lavender-200 p-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Scenario title"
                    value={ex.title}
                    onChange={(e) => {
                      const next = [...form.realLifeExamples]
                      next[idx] = { ...next[idx], title: e.target.value }
                      setForm((p) => ({ ...p, realLifeExamples: next }))
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        realLifeExamples: p.realLifeExamples.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-red-600 font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Situation description"
                  value={ex.scenario}
                  onChange={(e) => {
                    const next = [...form.realLifeExamples]
                    next[idx] = { ...next[idx], scenario: e.target.value }
                    setForm((p) => ({ ...p, realLifeExamples: next }))
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                />
                <input
                  type="text"
                  placeholder="Safe response action"
                  value={ex.action}
                  onChange={(e) => {
                    const next = [...form.realLifeExamples]
                    next[idx] = { ...next[idx], action: e.target.value }
                    setForm((p) => ({ ...p, realLifeExamples: next }))
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">
                Warning Signs (one per line)
              </label>
              <textarea
                rows={3}
                value={form.warningSignsText}
                onChange={(e) => setForm((p) => ({ ...p, warningSignsText: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">
                Practical Safety Steps (one per line)
              </label>
              <textarea
                rows={3}
                value={form.practicalStepsText}
                onChange={(e) => setForm((p) => ({ ...p, practicalStepsText: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Do&apos;s (one per line)</label>
              <textarea
                rows={3}
                value={form.dosText}
                onChange={(e) => setForm((p) => ({ ...p, dosText: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Don&apos;ts (one per line)</label>
              <textarea
                rows={3}
                value={form.dontsText}
                onChange={(e) => setForm((p) => ({ ...p, dontsText: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">
                Evidence Preservation (optional, one per line)
              </label>
              <textarea
                rows={3}
                value={form.evidenceText}
                onChange={(e) => setForm((p) => ({ ...p, evidenceText: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">
                Reporting Options (optional, one per line)
              </label>
              <textarea
                rows={3}
                value={form.reportingText}
                onChange={(e) => setForm((p) => ({ ...p, reportingText: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              className="rounded border-lavender-300 text-purple-700"
            />
            Published on Public Safety Resources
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Topic'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default TopicsManager
