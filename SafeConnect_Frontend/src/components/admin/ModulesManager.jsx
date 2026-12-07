import { useCallback, useEffect, useState } from 'react'
import { Clock, Eye, EyeOff, HelpCircle, Pencil, Plus, Trash2 } from 'lucide-react'
import {
  createAdminModule,
  deleteAdminModule,
  listAdminModules,
  toggleAdminModulePublish,
  updateAdminModule,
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

function emptyModuleForm() {
  return {
    title: '',
    slug: '',
    badge: 'Interactive Module',
    duration: '5 min read + quiz',
    shortIntro: '',
    learningSections: [{ heading: '', body: '' }],
    scenarios: [{ situation: '', guidance: '' }],
    takeawaysText: '',
    quiz: [
      {
        question: '',
        optionsText: 'Option A\nOption B\nOption C',
        correctIndex: 0,
        explanation: '',
      },
    ],
    published: true,
  }
}

function dtoToForm(item) {
  return {
    title: item.title || '',
    slug: item.slug || '',
    badge: item.badge || 'Interactive Module',
    duration: item.duration || '5 min read + quiz',
    shortIntro: item.shortIntro || '',
    learningSections:
      item.learningSections?.length > 0
        ? item.learningSections.map((s) => ({ ...s }))
        : [{ heading: '', body: '' }],
    scenarios:
      item.scenarios?.length > 0
        ? item.scenarios.map((s) => ({ ...s }))
        : [{ situation: '', guidance: '' }],
    takeawaysText: arrayToLines(item.takeaways),
    quiz:
      item.quiz?.length > 0
        ? item.quiz.map((q) => ({
            question: q.question || '',
            optionsText: arrayToLines(q.options),
            correctIndex: q.correctIndex ?? 0,
            explanation: q.explanation || '',
          }))
        : [{ question: '', optionsText: '', correctIndex: 0, explanation: '' }],
    published: Boolean(item.published),
  }
}

function formToPayload(form) {
  return {
    title: form.title.trim(),
    slug: (form.slug.trim() || slugify(form.title)).toLowerCase(),
    badge: form.badge.trim() || 'Interactive Module',
    duration: form.duration.trim() || '5 min read + quiz',
    shortIntro: form.shortIntro.trim(),
    learningSections: form.learningSections
      .map((s) => ({ heading: s.heading.trim(), body: s.body.trim() }))
      .filter((s) => s.heading || s.body),
    scenarios: form.scenarios
      .map((s) => ({ situation: s.situation.trim(), guidance: s.guidance.trim() }))
      .filter((s) => s.situation || s.guidance),
    takeaways: linesToArray(form.takeawaysText),
    quiz: form.quiz
      .map((q) => {
        const options = linesToArray(q.optionsText)
        const safeCorrect =
          options.length > 0
            ? Math.min(Math.max(Number(q.correctIndex) || 0, 0), options.length - 1)
            : 0
        return {
          question: q.question.trim(),
          options,
          correctIndex: safeCorrect,
          explanation: q.explanation.trim(),
        }
      })
      .filter((q) => q.question && q.options.length >= 2),
    published: Boolean(form.published),
  }
}

function ModulesManager({ token }) {
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [editingId, setEditingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyModuleForm())
  const [slugTouched, setSlugTouched] = useState(false)
  const [saving, setSaving] = useState(false)

  const loadModules = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listAdminModules(token)
      setModules(Array.isArray(data) ? data : [])
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadModules()
  }, [loadModules])

  const openCreate = () => {
    setEditingId(null)
    setSlugTouched(false)
    setForm(emptyModuleForm())
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditingId(item.id)
    setSlugTouched(true)
    setForm(dtoToForm(item))
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setAlert({ type: 'error', message: '' })
    try {
      const payload = formToPayload(form)
      if (editingId) {
        await updateAdminModule(token, editingId, payload)
        setAlert({ type: 'success', message: `Updated module "${payload.title}".` })
      } else {
        await createAdminModule(token, payload)
        setAlert({ type: 'success', message: `Created module "${payload.title}".` })
      }
      setModalOpen(false)
      await loadModules()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (item) => {
    try {
      await toggleAdminModulePublish(token, item.id, !item.published)
      setAlert({
        type: 'success',
        message: `"${item.title}" is now ${!item.published ? 'Published' : 'Draft'}.`,
      })
      await loadModules()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete learning module "${item.title}" and its quiz questions?`)) return
    try {
      await deleteAdminModule(token, item.id)
      setAlert({ type: 'success', message: `Deleted module "${item.title}".` })
      await loadModules()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  if (loading) {
    return <AdminLoadingState label="Loading Learning Modules..." />
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">Learning Modules &amp; Quizzes</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Manage interactive learning modules, lesson sections, scenarios, takeaways, and quizzes.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Learning Module
        </button>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      <div className="space-y-3">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-purple-900">{mod.title}</h3>
                <AdminPublishBadge published={mod.published} />
                <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[11px] font-bold">
                  {mod.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-navy-600">{mod.shortIntro}</p>
              <div className="flex flex-wrap items-center gap-4 text-[11px] text-navy-500 pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-purple-600" />
                  {mod.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <HelpCircle className="h-3.5 w-3.5 text-purple-600" />
                  {mod.quiz?.length || 0} quiz question(s)
                </span>
                <span>
                  Slug: <code className="text-purple-700">{mod.slug}</code>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleTogglePublish(mod)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-300 text-xs font-semibold text-navy-800 hover:bg-lavender-50 cursor-pointer"
              >
                {mod.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {mod.published ? 'Unpublish' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(mod)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(mod)}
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
        title={editingId ? 'Edit Learning Module' : 'Create Learning Module'}
        subtitle="Define lesson sections, real-life scenarios, key takeaways, and quiz questions."
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Module Title *</label>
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

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Badge Label</label>
              <input
                type="text"
                value={form.badge}
                onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Duration *</label>
              <input
                type="text"
                required
                value={form.duration}
                onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Short Introduction *</label>
            <textarea
              rows={2}
              required
              value={form.shortIntro}
              onChange={(e) => setForm((p) => ({ ...p, shortIntro: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-sm"
            />
          </div>

          {/* Learning Sections */}
          <div className="space-y-2 rounded-2xl bg-lavender-50/50 border border-lavender-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900">Lesson Sections</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    learningSections: [...p.learningSections, { heading: '', body: '' }],
                  }))
                }
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                + Add Section
              </button>
            </div>
            {form.learningSections.map((sec, idx) => (
              <div key={idx} className="rounded-xl bg-white border border-lavender-200 p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Section heading"
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...form.learningSections]
                      next[idx] = { ...next[idx], heading: e.target.value }
                      setForm((p) => ({ ...p, learningSections: next }))
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        learningSections: p.learningSections.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-red-600 font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Section body text"
                  value={sec.body}
                  onChange={(e) => {
                    const next = [...form.learningSections]
                    next[idx] = { ...next[idx], body: e.target.value }
                    setForm((p) => ({ ...p, learningSections: next }))
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                />
              </div>
            ))}
          </div>

          {/* Scenarios */}
          <div className="space-y-2 rounded-2xl bg-lavender-50/50 border border-lavender-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900">Real-Life Scenarios</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    scenarios: [...p.scenarios, { situation: '', guidance: '' }],
                  }))
                }
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                + Add Scenario
              </button>
            </div>
            {form.scenarios.map((sc, idx) => (
              <div key={idx} className="rounded-xl bg-white border border-lavender-200 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-purple-800">Scenario #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        scenarios: p.scenarios.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-xs text-red-600 font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Situation"
                  value={sc.situation}
                  onChange={(e) => {
                    const next = [...form.scenarios]
                    next[idx] = { ...next[idx], situation: e.target.value }
                    setForm((p) => ({ ...p, scenarios: next }))
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                />
                <input
                  type="text"
                  placeholder="Recommended action / guidance"
                  value={sc.guidance}
                  onChange={(e) => {
                    const next = [...form.scenarios]
                    next[idx] = { ...next[idx], guidance: e.target.value }
                    setForm((p) => ({ ...p, scenarios: next }))
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">
              Key Takeaways (one per line)
            </label>
            <textarea
              rows={3}
              value={form.takeawaysText}
              onChange={(e) => setForm((p) => ({ ...p, takeawaysText: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs"
            />
          </div>

          {/* Quiz Questions */}
          <div className="space-y-3 rounded-2xl bg-lavender-50/50 border border-lavender-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900">Quiz Questions</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    quiz: [
                      ...p.quiz,
                      {
                        question: '',
                        optionsText: 'Option 1\nOption 2\nOption 3',
                        correctIndex: 0,
                        explanation: '',
                      },
                    ],
                  }))
                }
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                + Add Question
              </button>
            </div>
            {form.quiz.map((q, idx) => {
              const opts = linesToArray(q.optionsText)
              return (
                <div key={idx} className="rounded-xl bg-white border border-lavender-200 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-purple-800">Question #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          quiz: p.quiz.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-xs text-red-600 font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Question prompt"
                    value={q.question}
                    onChange={(e) => {
                      const next = [...form.quiz]
                      next[idx] = { ...next[idx], question: e.target.value }
                      setForm((p) => ({ ...p, quiz: next }))
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                  />
                  <textarea
                    rows={3}
                    placeholder="Options (one per line, at least 2)"
                    value={q.optionsText}
                    onChange={(e) => {
                      const next = [...form.quiz]
                      next[idx] = { ...next[idx], optionsText: e.target.value }
                      setForm((p) => ({ ...p, quiz: next }))
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-navy-700 mb-1">
                        Correct Option
                      </label>
                      <select
                        value={q.correctIndex}
                        onChange={(e) => {
                          const next = [...form.quiz]
                          next[idx] = { ...next[idx], correctIndex: Number(e.target.value) }
                          setForm((p) => ({ ...p, quiz: next }))
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs bg-white"
                      >
                        {opts.map((opt, optIdx) => (
                          <option key={optIdx} value={optIdx}>
                            #{optIdx + 1}: {opt.slice(0, 40)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-navy-700 mb-1">
                        Explanation
                      </label>
                      <input
                        type="text"
                        placeholder="Why this answer is right"
                        value={q.explanation}
                        onChange={(e) => {
                          const next = [...form.quiz]
                          next[idx] = { ...next[idx], explanation: e.target.value }
                          setForm((p) => ({ ...p, quiz: next }))
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-lavender-200 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              className="rounded border-lavender-300 text-purple-700"
            />
            Published on Public Learning Hub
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Module'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  )
}

export default ModulesManager
