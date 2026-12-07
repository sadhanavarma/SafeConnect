import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Edit3,
  HelpCircle,
  Lock,
  MessageSquare,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import { AuthorAvatar } from './CommunityFeedSection.jsx'
import { formatCommunityTimestamp } from './ReportModal.jsx'

function SakhiProfileSection({ profile, loading, onUpdateProfile, onOpenEntry, onDeleteEntry }) {
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [fullName, setFullName] = useState('')
  const [profileBio, setProfileBio] = useState('')
  const [saving, setSaving] = useState(false)
  const [activeListTab, setActiveListTab] = useState('posts')

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || '')
      setProfileBio(profile.profileBio || '')
    }
  }, [profile])

  const handleSave = async (e) => {
    e.preventDefault()
    if (!fullName.trim()) return
    setSaving(true)
    const ok = await onUpdateProfile({
      fullName: fullName.trim(),
      profileBio: profileBio.trim(),
    })
    setSaving(false)
    if (ok) {
      setEditModalOpen(false)
    }
  }

  if (loading) {
    return <div className="h-64 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
  }

  if (!profile) {
    return (
      <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
        Unable to load profile details right now.
      </div>
    )
  }

  const posts = profile.posts || []
  const questions = profile.questions || []
  const stories = profile.stories || []

  const itemsForTab =
    activeListTab === 'posts' ? posts : activeListTab === 'questions' ? questions : stories

  return (
    <div className="space-y-4">
      {/* Clean Social Profile Card */}
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <div className="h-14 w-14 rounded-full bg-purple-700 text-white flex items-center justify-center text-lg font-extrabold shrink-0">
              {String(profile.fullName || 'S')
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((p) => p[0])
                .join('')
                .toUpperCase()}
            </div>
            <div className="min-w-0 space-y-1">
              <h1 className="text-xl font-extrabold text-purple-950 truncate">
                {profile.fullName}
              </h1>
              <p className="inline-flex items-center gap-1.5 text-xs text-navy-500">
                <Calendar className="h-3.5 w-3.5 text-purple-600" />
                Joined {formatCommunityTimestamp(profile.createdAt)}
              </p>
              <p className="text-xs sm:text-sm text-navy-700 leading-relaxed pt-1">
                {profile.profileBio ||
                  'No bio added yet. Add a short introduction using Edit Profile.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEditModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-purple-200 bg-lavender-50 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-lavender-100 text-center">
          <div className="rounded-xl bg-lavender-50/50 py-2">
            <p className="text-base font-extrabold text-purple-950">{posts.length}</p>
            <p className="text-[11px] font-semibold text-navy-600">My Posts</p>
          </div>
          <div className="rounded-xl bg-lavender-50/50 py-2">
            <p className="text-base font-extrabold text-purple-950">{questions.length}</p>
            <p className="text-[11px] font-semibold text-navy-600">My Questions</p>
          </div>
          <div className="rounded-xl bg-lavender-50/50 py-2">
            <p className="text-base font-extrabold text-purple-950">{stories.length}</p>
            <p className="text-[11px] font-semibold text-navy-600">My Stories</p>
          </div>
        </div>
      </section>

      {/* Contributions Tabs */}
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-lavender-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveListTab('posts')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              activeListTab === 'posts'
                ? 'bg-purple-700 text-white'
                : 'bg-lavender-50 text-purple-900 hover:bg-lavender-100'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            My Posts ({posts.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveListTab('questions')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              activeListTab === 'questions'
                ? 'bg-purple-700 text-white'
                : 'bg-lavender-50 text-purple-900 hover:bg-lavender-100'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            My Questions ({questions.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveListTab('stories')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              activeListTab === 'stories'
                ? 'bg-purple-700 text-white'
                : 'bg-lavender-50 text-purple-900 hover:bg-lavender-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            My Stories ({stories.length})
          </button>
        </div>

        {itemsForTab.length === 0 ? (
          <p className="text-xs sm:text-sm text-navy-600 text-center py-6">
            You haven&apos;t shared any {activeListTab} yet.
          </p>
        ) : (
          <div className="space-y-3">
            {itemsForTab.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-lavender-50/40 border border-lavender-200/80 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <AuthorAvatar name={profile.fullName} anonymous={item.anonymous} size="sm" />
                    {item.category && (
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-lavender-200 text-[11px] font-bold text-purple-800">
                        {item.category}
                      </span>
                    )}
                    {item.anonymous && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-[10px] font-bold">
                        <Lock className="h-2.5 w-2.5" />
                        Anonymous
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-navy-500">
                      {formatCommunityTimestamp(item.createdAt)}
                    </span>
                    {onDeleteEntry && (
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(item)}
                        aria-label="Delete item"
                        className="p-1 rounded-lg text-navy-500 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {item.title && <h3 className="text-sm font-extrabold text-purple-950">{item.title}</h3>}
                <p className="text-xs sm:text-sm text-navy-700 whitespace-pre-line">{item.content}</p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenEntry(item.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline cursor-pointer"
                  >
                    View in Feed ({item.commentCount || 0}{' '}
                    {activeListTab === 'questions' ? 'Answers' : 'Comments'})
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/45 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-lavender-200 shadow-soft p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-purple-950">Edit Profile</h3>
                <p className="text-xs text-navy-600">Update your display name and short bio.</p>
              </div>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="p-1.5 rounded-xl text-navy-500 hover:bg-lavender-50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1">Name</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1">Short Bio</label>
                <textarea
                  rows={3}
                  maxLength={400}
                  placeholder="Share a short, friendly bio (no private phone numbers or addresses)..."
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 text-xs sm:text-sm"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-lavender-300 text-xs font-bold text-navy-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default SakhiProfileSection
