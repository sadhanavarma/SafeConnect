import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import {
  addCommunityComment,
  createCommunityEntry,
  deleteOwnCommunityEntry,
  fetchCommunityEntries,
  fetchCommunityGuidelines,
  fetchCommunityNotifications,
  fetchCommunityProfile,
  fetchSavedCommunityPosts,
  reportCommunityComment,
  reportCommunityEntry,
  toggleCommunityLike,
  toggleCommunitySave,
  updateCommunityProfile,
  updateOwnCommunityEntry,
} from '../services/communityService'
import { fetchPublishedGuides } from '../services/resourcesService'
import SakhiSupportSidebar from '../components/sakhicircle/SakhiSupportSidebar.jsx'
import SakhiNavSidebar from '../components/sakhicircle/SakhiNavSidebar.jsx'
import {
  SakhiMobileBottomNav,
  SakhiMobileTopBar,
} from '../components/sakhicircle/SakhiMobileNav.jsx'
import CommunityFeedSection from '../components/sakhicircle/CommunityFeedSection.jsx'
import SakhiProfileSection from '../components/sakhicircle/SakhiProfileSection.jsx'
import SakhiSavedSection from '../components/sakhicircle/SakhiSavedSection.jsx'
import SakhiNotificationsSection from '../components/sakhicircle/SakhiNotificationsSection.jsx'
import GuidelinesViewSection from '../components/sakhicircle/GuidelinesViewSection.jsx'
import CreatePostModal from '../components/sakhicircle/CreatePostModal.jsx'
import ReportModal from '../components/sakhicircle/ReportModal.jsx'
import ConfirmDeleteModal from '../components/sakhicircle/ConfirmDeleteModal.jsx'

function SakhiCirclePage({ initialSection = 'feed' }) {
  const navigate = useNavigate()
  const { authSession, loginSession, logoutSession } = useAppContext()

  const activeSection = initialSection
  const token = authSession?.token
  const currentUserName = authSession?.user?.name || authSession?.user?.email || 'Member'

  const [entries, setEntries] = useState([])
  const [guidelines, setGuidelines] = useState([])
  const [savedPosts, setSavedPosts] = useState([])
  const [notifications, setNotifications] = useState([])
  const [profile, setProfile] = useState(null)
  const [safetyReminder, setSafetyReminder] = useState(null)
  const [focusedEntryId, setFocusedEntryId] = useState(null)

  const [loadingEntries, setLoadingEntries] = useState(true)
  const [loadingGuidelines, setLoadingGuidelines] = useState(true)
  const [loadingSaved, setLoadingSaved] = useState(false)
  const [loadingNotifications, setLoadingNotifications] = useState(false)
  const [loadingProfile, setLoadingProfile] = useState(false)

  const [createPostModalOpen, setCreatePostModalOpen] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [feedback, setFeedback] = useState({ type: '', text: '' })
  const [reportTarget, setReportTarget] = useState(null)
  const [submittingReport, setSubmittingReport] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const handleApiError = useCallback(
    (err, fallback, showBanner = true) => {
      if (err?.status === 401) {
        const message = 'Your session expired or became invalid. Please log in again.'
        logoutSession(message)
        navigate('/login', {
          replace: true,
          state: { message },
        })
        return
      }
      if (showBanner) {
        setFeedback({ type: 'error', text: err?.message || fallback })
      }
    },
    [logoutSession, navigate]
  )

  const isStandardUser = authSession?.role === 'USER'

  const loadAllEntries = useCallback(async () => {
    if (!token) return
    setLoadingEntries(true)
    try {
      const data = await fetchCommunityEntries(token)
      setEntries(Array.isArray(data) ? data : [])
    } catch (err) {
      handleApiError(err, 'Unable to load SakhiCircle feed.')
    } finally {
      setLoadingEntries(false)
    }
  }, [token, handleApiError])

  const loadGuidelines = useCallback(async () => {
    if (!token) return
    setLoadingGuidelines(true)
    try {
      const data = await fetchCommunityGuidelines(token)
      setGuidelines(Array.isArray(data) ? data : [])
    } catch (err) {
      handleApiError(err, 'Unable to load guidelines.', false)
    } finally {
      setLoadingGuidelines(false)
    }
  }, [token, handleApiError])

  const loadSaved = useCallback(async () => {
    if (!token || !isStandardUser) {
      if (activeSection === 'saved' && !isStandardUser) {
        setFeedback({ type: 'error', text: 'Saved Posts are restricted to member USER accounts.' })
      }
      return
    }
    setLoadingSaved(true)
    try {
      const data = await fetchSavedCommunityPosts(token)
      setSavedPosts(Array.isArray(data) ? data : [])
    } catch (err) {
      handleApiError(err, 'Unable to load saved posts.', activeSection === 'saved')
    } finally {
      setLoadingSaved(false)
    }
  }, [token, isStandardUser, activeSection, handleApiError])

  const loadNotifications = useCallback(async () => {
    if (!token || !isStandardUser) return
    setLoadingNotifications(true)
    try {
      const data = await fetchCommunityNotifications(token)
      setNotifications(Array.isArray(data) ? data : [])
    } catch (err) {
      handleApiError(err, 'Unable to load notifications.', activeSection === 'notifications')
    } finally {
      setLoadingNotifications(false)
    }
  }, [token, isStandardUser, activeSection, handleApiError])

  const loadProfile = useCallback(async () => {
    if (!token || !isStandardUser) {
      if (!isStandardUser) {
        setFeedback({ type: 'error', text: 'Member Profile is restricted to USER accounts.' })
      }
      return
    }
    setLoadingProfile(true)
    try {
      const data = await fetchCommunityProfile(token)
      setProfile(data)
    } catch (err) {
      handleApiError(err, 'Unable to load your profile.')
    } finally {
      setLoadingProfile(false)
    }
  }, [token, isStandardUser, handleApiError])

  useEffect(() => {
    window.scrollTo(0, 0)
    loadAllEntries()
    loadGuidelines()
    loadNotifications()
    loadSaved()

    const controller = new AbortController()
    fetchPublishedGuides(controller.signal)
      .then((guides) => {
        if (!controller.signal.aborted && Array.isArray(guides) && guides.length > 0) {
          const dayIdx = new Date().getDate() % guides.length
          const chosen = guides[dayIdx]
          setSafetyReminder({
            title: chosen.title,
            description: chosen.summary || chosen.description,
            to: `/safety-resources/guides/${chosen.slug}`,
          })
        }
      })
      .catch(() => {
        // Optional reminder gracefully falls back to Safety Resources link
      })

    return () => controller.abort()
  }, [loadAllEntries, loadGuidelines, loadNotifications, loadSaved])

  useEffect(() => {
    if (activeSection === 'profile') {
      loadProfile()
    } else if (activeSection === 'saved') {
      loadSaved()
    } else if (activeSection === 'notifications') {
      loadNotifications()
    }
  }, [activeSection, loadProfile, loadSaved, loadNotifications])

  const handleNavigate = (section) => {
    setFeedback({ type: '', text: '' })
    if (section === 'feed') {
      setFocusedEntryId(null)
      navigate('/sakhicircle')
    } else if (section === 'profile') navigate('/sakhicircle/profile')
    else if (section === 'notifications') navigate('/sakhicircle/notifications')
    else if (section === 'saved') navigate('/sakhicircle/saved')
    else if (section === 'guidelines') navigate('/sakhicircle/guidelines')
  }

  const handleOpenEntryInFeed = (entryId) => {
    setFocusedEntryId(entryId)
    navigate('/sakhicircle')
  }

  const handleCreateEntry = async (payload) => {
    setFeedback({ type: '', text: '' })
    try {
      const created = await createCommunityEntry(token, payload)
      const label =
        payload.entryType === 'QUESTION'
          ? 'Your question has been posted to the SakhiCircle feed.'
          : payload.entryType === 'STORY'
            ? 'Your story has been shared with SakhiCircle.'
            : 'Your post has been shared with SakhiCircle.'
      setFeedback({ type: 'success', text: label })
      setFocusedEntryId(null)
      await loadAllEntries()
      if (activeSection !== 'feed') {
        navigate('/sakhicircle')
      }
      return created
    } catch (err) {
      handleApiError(err, 'Could not publish post.')
      return null
    }
  }

  const handleUpdateEntry = async (id, payload) => {
    setFeedback({ type: '', text: '' })
    try {
      const updated = await updateOwnCommunityEntry(token, id, payload)
      setFeedback({ type: 'success', text: 'Your post has been updated.' })
      await loadAllEntries()
      await loadSaved()
      return updated
    } catch (err) {
      handleApiError(err, 'Could not update post.')
      return null
    }
  }

  const handleToggleLike = async (messageId) => {
    setFeedback({ type: '', text: '' })
    try {
      const res = await toggleCommunityLike(token, messageId)
      const updateList = (prev) =>
        prev.map((item) =>
          item.id === messageId
            ? {
                ...item,
                likeCount: res.likeCount,
                likedByCurrentUser: res.likedByCurrentUser,
              }
            : item
        )

      setEntries(updateList)
      setSavedPosts(updateList)
    } catch (err) {
      handleApiError(err, 'Unable to update reaction.')
    }
  }

  const handleToggleSave = async (messageId) => {
    setFeedback({ type: '', text: '' })
    try {
      const res = await toggleCommunitySave(token, messageId)
      const nextSaved = Boolean(res.savedByCurrentUser)
      setEntries((prev) =>
        prev.map((item) =>
          item.id === messageId ? { ...item, savedByCurrentUser: nextSaved } : item
        )
      )
      await loadSaved()
      setFeedback({
        type: 'success',
        text: nextSaved ? 'Saved to your Saved Posts.' : 'Removed from Saved Posts.',
      })
    } catch (err) {
      handleApiError(err, 'Unable to update saved state.')
    }
  }

  const handleAddComment = async (messageId, payload) => {
    setFeedback({ type: '', text: '' })
    try {
      await addCommunityComment(token, messageId, payload)
      setFeedback({ type: 'success', text: 'Your response has been posted.' })
      await loadAllEntries()
      return true
    } catch (err) {
      handleApiError(err, 'Unable to post comment.')
      return false
    }
  }

  const handleSubmitReport = async (target, reason) => {
    setSubmittingReport(true)
    setFeedback({ type: '', text: '' })
    try {
      if (target.kind === 'comment') {
        await reportCommunityComment(token, target.id, reason)
      } else {
        await reportCommunityEntry(token, target.id, reason)
      }
      setReportTarget(null)
      setFeedback({
        type: 'success',
        text: 'Thank you. Your report has been submitted for moderator review.',
      })
      await loadAllEntries()
      await loadSaved()
    } catch (err) {
      handleApiError(err, 'Unable to submit report.')
    } finally {
      setSubmittingReport(false)
    }
  }

  const handleConfirmDelete = async (target) => {
    setDeleting(true)
    setFeedback({ type: '', text: '' })
    try {
      await deleteOwnCommunityEntry(token, target.id)
      setDeleteTarget(null)
      setFeedback({ type: 'success', text: `${target.label || 'Entry'} deleted.` })
      if (String(focusedEntryId) === String(target.id)) {
        setFocusedEntryId(null)
      }
      await loadAllEntries()
      await loadSaved()
      if (activeSection === 'profile') {
        await loadProfile()
      }
    } catch (err) {
      handleApiError(err, 'Unable to delete item.')
    } finally {
      setDeleting(false)
    }
  }

  const handleUpdateProfile = async ({ fullName, profileBio }) => {
    setFeedback({ type: '', text: '' })
    try {
      const updated = await updateCommunityProfile(token, { fullName, profileBio })
      setProfile(updated)
      if (authSession) {
        loginSession({
          token: authSession.token,
          role: authSession.role,
          user: {
            ...authSession.user,
            name: updated.fullName,
          },
        })
      }
      setFeedback({ type: 'success', text: 'Your profile has been updated.' })
      return true
    } catch (err) {
      handleApiError(err, 'Could not update profile.')
      return false
    }
  }

  const getDeleteLabel = (item) =>
    item.entryType === 'QUESTION'
      ? 'Question'
      : item.entryType === 'STORY'
        ? 'Story'
        : 'Post'

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-lavender-50/45 text-navy-900 pb-16 lg:pb-0">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
        <SakhiMobileTopBar
          onOpenCreatePost={() => {
            setEditingPost(null)
            setCreatePostModalOpen(true)
          }}
          onLogout={() => {
            logoutSession()
            navigate('/login', { replace: true })
          }}
        />

        {/* Explicit Three-Column Desktop Layout: LEFT Support | CENTER Unified Feed | RIGHT Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_230px] xl:grid-cols-[260px_minmax(0,1fr)_250px] gap-6 items-start">
          {/* LEFT COLUMN: Community Support */}
          <div className="hidden lg:block lg:col-start-1 lg:row-start-1 sticky top-22">
            <SakhiSupportSidebar
              safetyReminder={safetyReminder}
              onOpenGuidelines={() => handleNavigate('guidelines')}
            />
          </div>

          {/* CENTER COLUMN: Main Unified Community Feed */}
          <div className="lg:col-start-2 lg:row-start-1 space-y-4 min-w-0">
            {feedback.text && (
              <div
                className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {feedback.text}
              </div>
            )}

            {activeSection === 'feed' && (
              <CommunityFeedSection
                entries={entries}
                loading={loadingEntries}
                currentUserName={currentUserName}
                focusedEntryId={focusedEntryId}
                onClearFocus={() => setFocusedEntryId(null)}
                onOpenCreatePost={() => {
                  setEditingPost(null)
                  setCreatePostModalOpen(true)
                }}
                onToggleLike={handleToggleLike}
                onToggleSave={handleToggleSave}
                onAddComment={handleAddComment}
                onReportPost={(post) =>
                  setReportTarget({ kind: 'message', id: post.id, label: getDeleteLabel(post) })
                }
                onReportComment={(comment, label) =>
                  setReportTarget({ kind: 'comment', id: comment.id, label })
                }
                onEditPost={(post) => {
                  setEditingPost(post)
                  setCreatePostModalOpen(true)
                }}
                onDeletePost={(post) =>
                  setDeleteTarget({ id: post.id, label: getDeleteLabel(post) })
                }
              />
            )}

            {activeSection === 'profile' && (
              <SakhiProfileSection
                profile={profile}
                loading={loadingProfile}
                onUpdateProfile={handleUpdateProfile}
                onOpenEntry={handleOpenEntryInFeed}
                onDeleteEntry={(item) =>
                  setDeleteTarget({ id: item.id, label: getDeleteLabel(item) })
                }
              />
            )}

            {activeSection === 'saved' && (
              <SakhiSavedSection
                savedPosts={savedPosts}
                loading={loadingSaved}
                onToggleLike={handleToggleLike}
                onToggleSave={handleToggleSave}
                onOpenEntry={handleOpenEntryInFeed}
                onReportItem={(item) =>
                  setReportTarget({ kind: 'message', id: item.id, label: getDeleteLabel(item) })
                }
                onDeleteEntry={(item) =>
                  setDeleteTarget({ id: item.id, label: getDeleteLabel(item) })
                }
              />
            )}

            {activeSection === 'notifications' && (
              <SakhiNotificationsSection
                notifications={notifications}
                loading={loadingNotifications}
                onOpenItem={(n) => handleOpenEntryInFeed(n.messageId)}
              />
            )}

            {activeSection === 'guidelines' && (
              <GuidelinesViewSection guidelines={guidelines} loading={loadingGuidelines} />
            )}
          </div>

          {/* RIGHT COLUMN: Simple Navigation Menu */}
          <div className="hidden lg:block lg:col-start-3 lg:row-start-1 sticky top-24">
            <SakhiNavSidebar
              activeSection={activeSection}
              onNavigate={handleNavigate}
              onLogout={() => {
                logoutSession()
                navigate('/login', { replace: true })
              }}
              notificationCount={notifications.length}
              savedCount={savedPosts.length}
            />
          </div>
        </div>
      </main>

      <SakhiMobileBottomNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        notificationCount={notifications.length}
      />

      <CreatePostModal
        open={createPostModalOpen}
        editingPost={editingPost}
        onClose={() => {
          setCreatePostModalOpen(false)
          setEditingPost(null)
        }}
        onPublish={handleCreateEntry}
        onSaveEdit={handleUpdateEntry}
      />

      <ReportModal
        target={reportTarget}
        onClose={() => setReportTarget(null)}
        onSubmit={handleSubmitReport}
        submitting={submittingReport}
      />

      <ConfirmDeleteModal
        target={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        deleting={deleting}
      />

      <Footer />
    </div>
  )
}

export default SakhiCirclePage
