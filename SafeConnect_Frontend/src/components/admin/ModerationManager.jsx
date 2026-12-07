import { useCallback, useEffect, useState } from 'react'
import {
  Ban,
  BookHeart,
  CheckCheck,
  Edit3,
  Flag,
  HelpCircle,
  Lock,
  MessageCircleHeart,
  MessageSquare,
  Plus,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react'
import {
  createAdminCommunityGuideline,
  deleteAdminCommunityComment,
  deleteAdminCommunityGuideline,
  deleteAdminCommunityMessage,
  dismissAdminCommentReport,
  dismissAdminReport,
  listAdminCommunityGuidelines,
  listAdminCommunityMessages,
  listAdminCommunityReports,
  setAdminUserBlocked,
  updateAdminCommunityGuideline,
} from '../../services/adminService'
import { AdminAlert, AdminLoadingState } from './AdminCommon.jsx'

const CONTENT_FILTERS = [
  { id: '', label: 'All Types' },
  { id: 'POST', label: 'Community Posts' },
  { id: 'QUESTION', label: 'Ask Sakhi Questions' },
  { id: 'STORY', label: 'Sakhi Stories' },
]

function ModerationManager({ token }) {
  const [activeTab, setActiveTab] = useState('content')
  const [messages, setMessages] = useState([])
  const [reports, setReports] = useState([])
  const [guidelines, setGuidelines] = useState([])

  const [entryTypeFilter, setEntryTypeFilter] = useState('')
  const [reportedOnly, setReportedOnly] = useState(false)
  const [reportStatusFilter, setReportStatusFilter] = useState('OPEN')

  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })

  // Guideline Form State
  const [editingGuidelineId, setEditingGuidelineId] = useState(null)
  const [guidelineForm, setGuidelineForm] = useState({
    title: '',
    description: '',
    displayOrder: 1,
    active: true,
  })
  const [savingGuideline, setSavingGuideline] = useState(false)

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      if (activeTab === 'content') {
        const data = await listAdminCommunityMessages(token, reportedOnly, entryTypeFilter)
        setMessages(Array.isArray(data) ? data : [])
      } else if (activeTab === 'reports') {
        const data = await listAdminCommunityReports(token, reportStatusFilter)
        setReports(Array.isArray(data) ? data : [])
      } else if (activeTab === 'guidelines') {
        const data = await listAdminCommunityGuidelines(token)
        setGuidelines(Array.isArray(data) ? data : [])
      }
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setLoading(false)
    }
  }, [token, activeTab, reportedOnly, entryTypeFilter, reportStatusFilter])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleDismissMessageReport = async (msgId) => {
    try {
      await dismissAdminReport(token, msgId)
      setAlert({ type: 'success', message: 'Cleared report flag on entry.' })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDeleteMessage = async (msgId, label) => {
    if (!window.confirm(`Remove ${label || 'this entry'} permanently?`)) return
    try {
      await deleteAdminCommunityMessage(token, msgId)
      setAlert({ type: 'success', message: 'Removed inappropriate SakhiCircle content.' })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDismissCommentReport = async (commentId) => {
    try {
      await dismissAdminCommentReport(token, commentId)
      setAlert({ type: 'success', message: 'Cleared report flag on comment/answer.' })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment/answer permanently?')) return
    try {
      await deleteAdminCommunityComment(token, commentId)
      setAlert({ type: 'success', message: 'Deleted inappropriate comment/answer.' })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleToggleUserBlock = async (userId, name, currentBlocked) => {
    try {
      const nextBlocked = !currentBlocked
      await setAdminUserBlocked(token, userId, nextBlocked)
      setAlert({
        type: 'success',
        message: `${name || 'User'} has been ${nextBlocked ? 'blocked' : 'unblocked'}.`,
      })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  const handleSaveGuideline = async (e) => {
    e.preventDefault()
    if (!guidelineForm.title.trim() || !guidelineForm.description.trim()) return
    setSavingGuideline(true)
    try {
      const payload = {
        title: guidelineForm.title.trim(),
        description: guidelineForm.description.trim(),
        displayOrder: Number(guidelineForm.displayOrder) || 1,
        active: Boolean(guidelineForm.active),
      }
      if (editingGuidelineId) {
        await updateAdminCommunityGuideline(token, editingGuidelineId, payload)
        setAlert({ type: 'success', message: 'Updated community guideline.' })
      } else {
        await createAdminCommunityGuideline(token, payload)
        setAlert({ type: 'success', message: 'Added new community guideline.' })
      }
      setEditingGuidelineId(null)
      setGuidelineForm({ title: '', description: '', displayOrder: 1, active: true })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setSavingGuideline(false)
    }
  }

  const handleEditGuideline = (rule) => {
    setEditingGuidelineId(rule.id)
    setGuidelineForm({
      title: rule.title || '',
      description: rule.description || '',
      displayOrder: rule.displayOrder || 1,
      active: rule.active !== false,
    })
  }

  const handleDeleteGuideline = async (id) => {
    if (!window.confirm('Delete this community guideline?')) return
    try {
      await deleteAdminCommunityGuideline(token, id)
      setAlert({ type: 'success', message: 'Deleted community guideline.' })
      await loadData()
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    }
  }

  return (
    <div className="space-y-5">
      {/* Header & Top Moderation Tabs */}
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-purple-900">SakhiCircle Moderation</h2>
            <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
              Review posts, questions, answers, stories, and reports, block abusive accounts, and manage community guidelines.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'content', label: 'Posts, Questions & Stories', icon: MessageCircleHeart },
              { id: 'reports', label: 'Reported Queue', icon: Flag },
              { id: 'guidelines', label: 'Community Guidelines', icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-purple-700 text-white border-purple-700'
                      : 'bg-white text-navy-700 border-lavender-200 hover:bg-lavender-50'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sub-filters */}
        {activeTab === 'content' && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-lavender-100">
            <div className="flex flex-wrap gap-2">
              {CONTENT_FILTERS.map((f) => (
                <button
                  key={f.id || 'all'}
                  type="button"
                  onClick={() => setEntryTypeFilter(f.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                    entryTypeFilter === f.id
                      ? 'bg-purple-800 text-white border-purple-800'
                      : 'bg-lavender-50/70 text-navy-700 border-lavender-200 hover:border-purple-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setReportedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                reportedOnly
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white text-navy-700 border-lavender-200 hover:bg-amber-50'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {reportedOnly ? 'Showing Reported Only' : 'Filter Reported Only'}
            </button>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-lavender-100">
            {['OPEN', 'DISMISSED', 'REMOVED', 'ALL'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setReportStatusFilter(status)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  reportStatusFilter === status
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-lavender-50/70 text-navy-700 border-lavender-200'
                }`}
              >
                {status === 'ALL' ? 'All Reports' : `${status} Reports`}
              </button>
            ))}
          </div>
        )}
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      {loading ? (
        <AdminLoadingState label="Loading moderation data..." />
      ) : activeTab === 'content' ? (
        messages.length === 0 ? (
          <div className="bg-white rounded-3xl border border-lavender-200 p-10 text-center space-y-2">
            <MessageCircleHeart className="h-7 w-7 text-purple-600 mx-auto" />
            <h3 className="text-base font-extrabold text-purple-900">No Community Content Found</h3>
            <p className="text-xs sm:text-sm text-navy-600">
              {reportedOnly
                ? 'No flagged entries match this filter.'
                : 'Posts, Ask Sakhi questions, and Stories shared in SakhiCircle will appear here.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => {
              const typeIcon =
                msg.entryType === 'QUESTION' ? HelpCircle : msg.entryType === 'STORY' ? BookHeart : MessageSquare
              const TypeIcon = typeIcon
              const comments = Array.isArray(msg.comments) ? msg.comments : []

              return (
                <div
                  key={msg.id}
                  className={`bg-white rounded-2xl border shadow-card p-5 space-y-3 ${
                    msg.reported ? 'border-amber-300 bg-amber-50/15' : 'border-lavender-200'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-900 text-[11px] font-bold">
                          <TypeIcon className="h-3 w-3" />
                          {msg.entryType || 'POST'}
                        </span>
                        {msg.category && (
                          <span className="px-2.5 py-0.5 rounded-full bg-white border border-lavender-200 text-[11px] font-semibold text-navy-700">
                            {msg.category}
                          </span>
                        )}
                        {msg.anonymous && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 text-[11px] font-bold">
                            <Lock className="h-3 w-3" />
                            Posted Anonymously
                          </span>
                        )}
                        {msg.reported && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold">
                            <Flag className="h-3 w-3" />
                            Reported
                          </span>
                        )}
                        {msg.authorBlocked && (
                          <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-[11px] font-bold">
                            Author Blocked
                          </span>
                        )}
                      </div>

                      {msg.title && (
                        <h3 className="text-base font-extrabold text-purple-900 pt-0.5">{msg.title}</h3>
                      )}

                      <p className="text-xs text-navy-600">
                        Author (Moderator View): <span className="font-bold text-navy-900">{msg.authorName}</span> (
                        {msg.authorEmail}) &middot; ID #{msg.authorId}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {msg.reported && (
                        <button
                          type="button"
                          onClick={() => handleDismissMessageReport(msg.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200 text-xs font-bold cursor-pointer transition-colors"
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          Clear Report
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleToggleUserBlock(msg.authorId, msg.authorName, msg.authorBlocked)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-lavender-300 text-xs font-bold text-navy-800 hover:bg-lavender-50 cursor-pointer"
                      >
                        {msg.authorBlocked ? (
                          <>
                            <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                            Unblock Author
                          </>
                        ) : (
                          <>
                            <Ban className="h-3.5 w-3.5 text-amber-700" />
                            Block Author
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg.id, msg.title || msg.entryType)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-navy-800 bg-lavender-50/60 border border-lavender-200 rounded-xl p-3.5 leading-relaxed whitespace-pre-line">
                    {msg.content}
                  </p>

                  {msg.reported && msg.reportReason && (
                    <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2">
                      <span className="font-bold">Report reason:</span> {msg.reportReason}
                    </p>
                  )}

                  {/* Nested Comments / Answers Moderation */}
                  {comments.length > 0 && (
                    <div className="pt-2 border-t border-lavender-100 space-y-2">
                      <p className="text-xs font-bold text-purple-900">
                        {msg.entryType === 'QUESTION' ? 'Answers & Replies' : 'Comments & Replies'} (
                        {msg.commentCount})
                      </p>
                      <div className="space-y-2 pl-3 border-l-2 border-lavender-200">
                        {comments.map((comment) => (
                          <div key={comment.id} className="space-y-1.5">
                            <div
                              className={`rounded-xl border p-3 text-xs space-y-1.5 ${
                                comment.reported ? 'bg-amber-50/50 border-amber-300' : 'bg-lavender-50/40 border-lavender-200'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-purple-900">
                                  {comment.authorName} ({comment.authorEmail})
                                  {comment.anonymous ? ' · [Anonymous]' : ''}
                                </span>
                                <div className="flex flex-wrap items-center gap-2">
                                  {comment.reported && (
                                    <button
                                      type="button"
                                      onClick={() => handleDismissCommentReport(comment.id)}
                                      className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold cursor-pointer"
                                    >
                                      Clear Flag
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteComment(comment.id)}
                                    className="px-2 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-bold cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                              <p className="text-navy-800 whitespace-pre-line">{comment.content}</p>
                              {comment.reported && comment.reportReason && (
                                <p className="text-[11px] text-amber-900">
                                  Report: {comment.reportReason}
                                </p>
                              )}
                            </div>

                            {Array.isArray(comment.replies) &&
                              comment.replies.map((reply) => (
                                <div
                                  key={reply.id}
                                  className="ml-4 rounded-xl bg-white border border-lavender-200 p-2.5 text-xs flex items-start justify-between gap-2"
                                >
                                  <div>
                                    <span className="font-bold text-purple-900">
                                      {reply.authorName} ({reply.authorEmail})
                                      {reply.anonymous ? ' · [Anonymous]' : ''}
                                    </span>
                                    <p className="text-navy-800 mt-0.5">{reply.content}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteComment(reply.id)}
                                    className="px-2 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-bold shrink-0 cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </div>
                              ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )
      ) : activeTab === 'reports' ? (
        reports.length === 0 ? (
          <div className="bg-white rounded-3xl border border-lavender-200 p-10 text-center space-y-2">
            <Flag className="h-7 w-7 text-purple-600 mx-auto" />
            <h3 className="text-base font-extrabold text-purple-900">No Reports in Queue</h3>
            <p className="text-xs sm:text-sm text-navy-600">
              No community reports match the selected status.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="bg-white rounded-2xl border border-lavender-200 shadow-card p-5 space-y-3"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-[11px] font-bold">
                        {rep.targetType} #{rep.targetId}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          rep.status === 'OPEN'
                            ? 'bg-amber-50 text-amber-900 border-amber-300'
                            : rep.status === 'REMOVED'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}
                      >
                        {rep.status}
                      </span>
                    </div>
                    <p className="text-xs text-navy-700">
                      Reported by <span className="font-bold">{rep.reporterName}</span> ({rep.reporterEmail})
                      {rep.targetAuthorName && (
                        <>
                          {' '}&middot; Content Author:{' '}
                          <span className="font-bold">{rep.targetAuthorName}</span> ({rep.targetAuthorEmail})
                        </>
                      )}
                    </p>
                  </div>

                  {rep.status === 'OPEN' && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {rep.commentId ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDismissCommentReport(rep.commentId)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold cursor-pointer"
                          >
                            Dismiss Report
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteComment(rep.commentId)}
                            className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-xs font-bold cursor-pointer"
                          >
                            Remove Content
                          </button>
                        </>
                      ) : (
                        rep.messageId && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDismissMessageReport(rep.messageId)}
                              className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold cursor-pointer"
                            >
                              Dismiss Report
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMessage(rep.messageId, rep.targetType)}
                              className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-xs font-bold cursor-pointer"
                            >
                              Remove Content
                            </button>
                          </>
                        )
                      )}

                      {rep.targetAuthorId && (
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleUserBlock(
                              rep.targetAuthorId,
                              rep.targetAuthorName,
                              rep.targetAuthorBlocked
                            )
                          }
                          className="px-3 py-1.5 rounded-xl border border-lavender-300 text-xs font-bold text-navy-800 hover:bg-lavender-50 cursor-pointer"
                        >
                          {rep.targetAuthorBlocked ? 'Unblock Author' : 'Block Author'}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {rep.targetExcerpt && (
                  <p className="text-xs sm:text-sm text-navy-800 bg-lavender-50/70 border border-lavender-200 rounded-xl p-3">
                    {rep.targetExcerpt}
                  </p>
                )}

                <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2">
                  <span className="font-bold">Reason:</span> {rep.reason}
                </p>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Community Guidelines Manager */
        <div className="space-y-5">
          <form
            onSubmit={handleSaveGuideline}
            className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 space-y-4"
          >
            <h3 className="text-base font-extrabold text-purple-900">
              {editingGuidelineId ? 'Edit Community Guideline' : 'Add Community Guideline'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-purple-900 mb-1">Title</label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={guidelineForm.title}
                  onChange={(e) => setGuidelineForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g., Respect anonymous members"
                  className="w-full px-3.5 py-2 rounded-xl border border-lavender-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1">Display Order</label>
                <input
                  type="number"
                  min={1}
                  value={guidelineForm.displayOrder}
                  onChange={(e) => setGuidelineForm((p) => ({ ...p, displayOrder: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl border border-lavender-200 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-purple-900 mb-1">Description</label>
              <textarea
                rows={2}
                required
                maxLength={1000}
                value={guidelineForm.description}
                onChange={(e) => setGuidelineForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Explain clearly how members should uphold this rule..."
                className="w-full px-3.5 py-2 rounded-xl border border-lavender-200 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={guidelineForm.active}
                  onChange={(e) => setGuidelineForm((p) => ({ ...p, active: e.target.checked }))}
                  className="h-4 w-4 rounded border-lavender-300 text-purple-700"
                />
                Visible in SakhiCircle
              </label>
              <div className="flex gap-2">
                {editingGuidelineId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGuidelineId(null)
                      setGuidelineForm({ title: '', description: '', displayOrder: 1, active: true })
                    }}
                    className="px-4 py-2 rounded-xl border border-lavender-300 text-xs font-bold text-navy-700 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
                <button
                  type="submit"
                  disabled={savingGuideline}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {savingGuideline ? 'Saving...' : editingGuidelineId ? 'Update Guideline' : 'Add Guideline'}
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-3">
            {guidelines.map((rule) => (
              <div
                key={rule.id}
                className="bg-white rounded-2xl border border-lavender-200 shadow-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-lavender-100 text-purple-900 text-[10px] font-bold">
                      #{rule.displayOrder}
                    </span>
                    <h4 className="text-sm font-extrabold text-purple-900">{rule.title}</h4>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        rule.active ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {rule.active ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                  <p className="text-xs text-navy-700">{rule.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditGuideline(rule)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-lavender-200 text-xs font-bold text-purple-900 hover:bg-lavender-50 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGuideline(rule.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-xs font-bold cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ModerationManager
