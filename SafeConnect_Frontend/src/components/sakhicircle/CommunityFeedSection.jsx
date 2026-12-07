import { useState } from 'react'
import {
  Bookmark,
  BookOpen,
  Edit3,
  Flag,
  Heart,
  HelpCircle,
  Lock,
  MessageCircle,
  MoreHorizontal,
  Pin,
  Plus,
  Search,
  Send,
  Shield,
  Trash2,
  X,
} from 'lucide-react'
import { formatCommunityTimestamp } from './ReportModal.jsx'

function getInitials(name, isAnonymous) {
  if (isAnonymous) return 'AS'
  const clean = String(name || 'S').trim()
  if (!clean) return 'S'
  const parts = clean.split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function AuthorAvatar({ name, anonymous, size = 'md' }) {
  const dimensions = size === 'sm' ? 'h-8 w-8 text-[11px]' : 'h-10 w-10 text-xs'
  return (
    <div
      className={`${dimensions} rounded-full flex items-center justify-center font-extrabold shrink-0 border ${
        anonymous
          ? 'bg-lavender-100 text-purple-800 border-purple-200'
          : 'bg-purple-700 text-white border-purple-600/20'
      }`}
      aria-hidden="true"
    >
      {anonymous ? (
        <Lock className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      ) : (
        getInitials(name, false)
      )}
    </div>
  )
}

function EntryTypeBadge({ entryType }) {
  if (entryType === 'STORY') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-700 text-white text-[10px] font-extrabold tracking-wide uppercase">
        <BookOpen className="h-3 w-3" />
        STORY
      </span>
    )
  }
  if (entryType === 'QUESTION') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-900 border border-purple-300 text-[10px] font-extrabold tracking-wide uppercase">
        <HelpCircle className="h-3 w-3 text-purple-700" />
        QUESTION
      </span>
    )
  }
  return null
}

function CommunityFeedSection({
  entries,
  loading,
  currentUserName,
  onOpenCreatePost,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onReportPost,
  onReportComment,
  onEditPost,
  onDeletePost,
  focusedEntryId = null,
  onClearFocus = null,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [openMenuFor, setOpenMenuFor] = useState(null)
  const [openCommentsFor, setOpenCommentsFor] = useState({})
  const [commentInputs, setCommentInputs] = useState({})
  const [commentAnonymous, setCommentAnonymous] = useState({})
  const [replyTargetForPost, setReplyTargetForPost] = useState({})
  const [submittingComment, setSubmittingComment] = useState(false)
  const [activeStory, setActiveStory] = useState(null)

  const handleSendComment = async (e, postId) => {
    e.preventDefault()
    const text = (commentInputs[postId] || '').trim()
    if (!text) return

    const replyTarget = replyTargetForPost[postId] || null
    setSubmittingComment(true)
    const ok = await onAddComment(postId, {
      content: text,
      parentCommentId: replyTarget ? replyTarget.id : null,
      anonymous: Boolean(commentAnonymous[postId]),
    })
    setSubmittingComment(false)

    if (ok) {
      setCommentInputs((prev) => ({ ...prev, [postId]: '' }))
      setCommentAnonymous((prev) => ({ ...prev, [postId]: false }))
      setReplyTargetForPost((prev) => ({ ...prev, [postId]: null }))
      setOpenCommentsFor((prev) => ({ ...prev, [postId]: true }))
    }
  }

  const sortedAll = [...entries].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  )

  const highlightedStories = sortedAll.filter((item) => item.entryType === 'STORY').slice(0, 4)

  const visibleEntries = sortedAll.filter((item) => {
    if (focusedEntryId && String(item.id) !== String(focusedEntryId)) return false
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    return (
      item.title?.toLowerCase().includes(q) ||
      item.content?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q) ||
      item.authorName?.toLowerCase().includes(q) ||
      item.entryType?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="space-y-4">
      {/* Welcome Header */}
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs px-5 py-4 sm:px-6 sm:py-5">
        <h1 className="text-xl sm:text-2xl font-extrabold text-purple-950">
          Welcome to SakhiCircle
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-navy-600">
          Your Voice, Your Strength, Your Circle.
        </p>
      </section>

      {/* Compact Post Composer */}
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-4 space-y-3">
        <div className="flex items-center gap-3">
          <AuthorAvatar name={currentUserName} anonymous={false} />
          <button
            type="button"
            onClick={onOpenCreatePost}
            className="flex-1 text-left px-4 py-2.5 rounded-full bg-lavender-50/70 hover:bg-lavender-100/70 border border-lavender-200 text-xs sm:text-sm text-navy-600 transition-colors cursor-pointer truncate"
          >
            What would you like to share with your SakhiCircle?
          </button>
          <button
            type="button"
            onClick={onOpenCreatePost}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            Create Post
          </button>
        </div>

        <div className="relative">
          <Search className="h-3.5 w-3.5 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search posts, stories, or questions..."
            className="w-full pl-9 pr-4 py-2 rounded-full border border-lavender-200/80 bg-lavender-50/30 text-xs focus:bg-white focus:outline-none focus:border-purple-400"
          />
        </div>
      </section>

      {/* Highlighted Stories Section (Pinned at Top of Feed) */}
      {!loading && !focusedEntryId && highlightedStories.length > 0 && (
        <section
          aria-label="Highlighted Stories"
          className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Pin className="h-3.5 w-3.5 text-purple-700" />
              <h2 className="text-sm font-extrabold text-purple-950">Highlighted Stories</h2>
            </div>
            <span className="text-[11px] font-semibold text-navy-500">
              Member experiences
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {highlightedStories.map((story) => (
              <div
                key={`highlight-${story.id}`}
                className="rounded-xl bg-lavender-50/60 border border-lavender-200/90 p-3.5 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <AuthorAvatar
                        name={story.authorName}
                        anonymous={story.anonymous}
                        size="sm"
                      />
                      <span className="text-xs font-bold text-purple-950 truncate">
                        {story.authorName}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-purple-700 text-white text-[9px] font-extrabold tracking-wide uppercase shrink-0">
                      STORY
                    </span>
                  </div>

                  {story.title && (
                    <h3 className="text-xs sm:text-sm font-extrabold text-purple-950 line-clamp-1">
                      {story.title}
                    </h3>
                  )}
                  <p className="text-xs text-navy-700 line-clamp-2 leading-relaxed">
                    {story.content}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStory(story)}
                  className="self-start text-xs font-bold text-purple-700 hover:text-purple-900 hover:underline cursor-pointer"
                >
                  Read Story &rarr;
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {focusedEntryId && onClearFocus && (
        <div className="flex items-center justify-between rounded-xl bg-purple-50 border border-purple-200 px-4 py-2 text-xs text-purple-900">
          <span>Viewing selected post</span>
          <button
            type="button"
            onClick={onClearFocus}
            className="font-bold hover:underline cursor-pointer"
          >
            Show All Feed Posts
          </button>
        </div>
      )}

      {/* Unified Continuous Community Feed (Posts + Stories + Questions) */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="h-44 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : visibleEntries.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-10 text-center space-y-3">
          <div className="h-11 w-11 rounded-2xl bg-lavender-100 text-purple-700 mx-auto flex items-center justify-center">
            <MessageCircle className="h-5 w-5" />
          </div>
          <h3 className="text-base font-extrabold text-purple-950">No Posts Found</h3>
          <p className="text-xs sm:text-sm text-navy-600 max-w-md mx-auto">
            {entries.length === 0
              ? 'Be the first member to share a story or ask a question with SakhiCircle.'
              : 'No posts match your search.'}
          </p>
          <div>
            <button
              type="button"
              onClick={onOpenCreatePost}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Create Post
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleEntries.map((post) => {
            const commentsExpanded = Boolean(openCommentsFor[post.id]) || String(post.id) === String(focusedEntryId)
            const comments = Array.isArray(post.comments) ? post.comments : []
            const replyTarget = replyTargetForPost[post.id] || null
            const menuOpen = openMenuFor === post.id
            const isQuestion = post.entryType === 'QUESTION'
            const isStory = post.entryType === 'STORY'

            return (
              <article
                key={post.id}
                className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs overflow-hidden"
              >
                {/* Header */}
                <div className="px-5 pt-4 pb-2.5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <AuthorAvatar name={post.authorName} anonymous={post.anonymous} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-sm font-bold text-purple-950 truncate">
                          {post.authorName}
                        </span>
                        {post.anonymous && (
                          <span className="px-2 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[10px] font-bold">
                            Anonymous Sakhi
                          </span>
                        )}
                        <EntryTypeBadge entryType={post.entryType} />
                      </div>
                      <p className="text-[11px] text-navy-500">
                        {formatCommunityTimestamp(post.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* Three-Dot Menu */}
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setOpenMenuFor(menuOpen ? null : post.id)}
                      aria-label="Post options"
                      className="p-1.5 rounded-lg text-navy-500 hover:bg-lavender-50 hover:text-purple-900 cursor-pointer"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>

                    {menuOpen && (
                      <div className="absolute right-0 mt-1 w-44 rounded-xl bg-white border border-lavender-200 shadow-soft py-1 z-20 text-xs">
                        {onToggleSave && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuFor(null)
                              onToggleSave(post.id)
                            }}
                            className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-navy-800 hover:bg-lavender-50 cursor-pointer"
                          >
                            <Bookmark
                              className={`h-3.5 w-3.5 ${
                                post.savedByCurrentUser ? 'fill-purple-700 text-purple-700' : 'text-purple-600'
                              }`}
                            />
                            {post.savedByCurrentUser ? 'Remove Saved' : 'Save Post'}
                          </button>
                        )}
                        {!post.reported && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuFor(null)
                              onReportPost(post)
                            }}
                            className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-amber-800 hover:bg-amber-50 cursor-pointer"
                          >
                            <Flag className="h-3.5 w-3.5" />
                            Report
                          </button>
                        )}
                        {post.mine && onEditPost && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuFor(null)
                              onEditPost(post)
                            }}
                            className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-purple-900 hover:bg-lavender-50 cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit Post
                          </button>
                        )}
                        {post.mine && onDeletePost && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuFor(null)
                              onDeletePost(post)
                            }}
                            className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="px-5 pb-3.5 space-y-2">
                  {post.title && (
                    <h3 className="text-base font-extrabold text-purple-950 leading-snug">
                      {post.title}
                    </h3>
                  )}
                  <p className="text-sm text-navy-800 leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {post.category && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[11px] font-semibold text-purple-800">
                        {post.category}
                      </span>
                    )}
                    {isStory && (
                      <button
                        type="button"
                        onClick={() => setActiveStory(post)}
                        className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
                      >
                        Read Complete Story &rarr;
                      </button>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-2.5 border-t border-lavender-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onToggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        post.likedByCurrentUser
                          ? 'text-purple-700'
                          : 'text-navy-600 hover:text-purple-700'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          post.likedByCurrentUser ? 'fill-purple-700 text-purple-700' : ''
                        }`}
                      />
                      <span>{post.likeCount || 0}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenCommentsFor((prev) => ({ ...prev, [post.id]: !prev[post.id] }))
                      }
                      className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        commentsExpanded
                          ? 'text-purple-700'
                          : 'text-navy-600 hover:text-purple-700'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {post.commentCount || 0}{' '}
                        {isQuestion
                          ? post.commentCount === 1
                            ? 'Answer'
                            : 'Answers'
                          : post.commentCount === 1
                            ? 'Comment'
                            : 'Comments'}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    {onToggleSave && (
                      <button
                        type="button"
                        onClick={() => onToggleSave(post.id)}
                        aria-label={post.savedByCurrentUser ? 'Unsave post' : 'Save post'}
                        className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer ${
                          post.savedByCurrentUser
                            ? 'text-purple-700'
                            : 'text-navy-500 hover:text-purple-700'
                        }`}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${
                            post.savedByCurrentUser ? 'fill-purple-700 text-purple-700' : ''
                          }`}
                        />
                      </button>
                    )}

                    {!post.reported ? (
                      <button
                        type="button"
                        onClick={() => onReportPost(post)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-navy-500 hover:text-amber-800 cursor-pointer"
                      >
                        <Flag className="h-3.5 w-3.5" />
                        <span>Report</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800">
                        <Shield className="h-3.5 w-3.5" />
                        Reported
                      </span>
                    )}
                  </div>
                </div>

                {/* Expandable Comments / Question Answers Section */}
                {commentsExpanded && (
                  <div className="border-t border-lavender-100 bg-lavender-50/35">
                    <div className="px-5 py-3.5 space-y-3 max-h-80 overflow-y-auto">
                      {comments.length === 0 ? (
                        <p className="text-xs text-navy-500 text-center py-2">
                          {isQuestion
                            ? 'No responses yet. Share a supportive answer below.'
                            : 'No comments yet. Write a kind comment below.'}
                        </p>
                      ) : (
                        comments.map((comment) => (
                          <div key={comment.id} className="space-y-2">
                            <div className="flex items-start gap-2.5">
                              <AuthorAvatar
                                name={comment.authorName}
                                anonymous={comment.anonymous}
                                size="sm"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="rounded-xl bg-white border border-lavender-200/80 px-3 py-2 space-y-0.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-purple-950">
                                      {comment.authorName}
                                    </span>
                                    <span className="text-[10px] text-navy-500">
                                      {formatCommunityTimestamp(comment.createdAt)}
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-navy-800 whitespace-pre-line">
                                    {comment.content}
                                  </p>
                                </div>

                                <div className="flex items-center gap-3 px-1.5 pt-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setReplyTargetForPost((prev) => ({
                                        ...prev,
                                        [post.id]: { id: comment.id, authorName: comment.authorName },
                                      }))
                                    }
                                    className="text-[11px] font-bold text-purple-700 hover:underline cursor-pointer"
                                  >
                                    Reply
                                  </button>

                                  {!comment.reported ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onReportComment(comment, isQuestion ? 'Answer' : 'Comment')
                                      }
                                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy-500 hover:text-amber-800 cursor-pointer"
                                    >
                                      <Flag className="h-2.5 w-2.5" />
                                      Report
                                    </button>
                                  ) : (
                                    <span className="text-[10px] font-bold text-amber-800">
                                      Reported
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {Array.isArray(comment.replies) && comment.replies.length > 0 && (
                              <div className="ml-9 pl-3 border-l-2 border-lavender-200 space-y-1.5">
                                {comment.replies.map((reply) => (
                                  <div key={reply.id} className="flex items-start gap-2">
                                    <AuthorAvatar
                                      name={reply.authorName}
                                      anonymous={reply.anonymous}
                                      size="sm"
                                    />
                                    <div className="flex-1 min-w-0 rounded-xl bg-white border border-lavender-200/80 px-3 py-1.5 space-y-0.5">
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="text-[11px] font-bold text-purple-950">
                                          {reply.authorName}
                                        </span>
                                        <span className="text-[10px] text-navy-500">
                                          {formatCommunityTimestamp(reply.createdAt)}
                                        </span>
                                      </div>
                                      <p className="text-xs text-navy-800 whitespace-pre-line">
                                        {reply.content}
                                      </p>
                                      {!reply.reported ? (
                                        <button
                                          type="button"
                                          onClick={() => onReportComment(reply, 'Reply')}
                                          className="inline-flex items-center gap-1 text-[10px] font-semibold text-navy-500 hover:text-amber-800 cursor-pointer"
                                        >
                                          <Flag className="h-2.5 w-2.5" />
                                          Report
                                        </button>
                                      ) : (
                                        <span className="text-[10px] font-bold text-amber-800">
                                          Reported
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>

                    {/* Comment Input at Bottom */}
                    <form
                      onSubmit={(e) => handleSendComment(e, post.id)}
                      className="px-5 py-3 border-t border-lavender-100 bg-white space-y-2"
                    >
                      {replyTarget && (
                        <div className="flex items-center justify-between rounded-lg bg-lavender-50 border border-lavender-200 px-3 py-1 text-[11px] text-purple-900">
                          <span>
                            Replying to <span className="font-bold">{replyTarget.authorName}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setReplyTargetForPost((prev) => ({ ...prev, [post.id]: null }))
                            }
                            className="inline-flex items-center gap-1 font-bold text-navy-600 hover:text-purple-900 cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                            Cancel
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          maxLength={2000}
                          placeholder={
                            replyTarget
                              ? `Reply to ${replyTarget.authorName}...`
                              : isQuestion
                                ? 'Write a supportive response...'
                                : 'Write a supportive comment...'
                          }
                          value={commentInputs[post.id] || ''}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                          }
                          className="flex-1 px-4 py-2 rounded-full border border-lavender-200 bg-lavender-50/40 text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-purple-500"
                        />
                        <button
                          type="submit"
                          disabled={submittingComment || !(commentInputs[post.id] || '').trim()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold disabled:opacity-50 cursor-pointer shrink-0"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Send
                        </button>
                      </div>

                      <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-navy-600 cursor-pointer pl-1">
                        <input
                          type="checkbox"
                          checked={Boolean(commentAnonymous[post.id])}
                          onChange={(e) =>
                            setCommentAnonymous((prev) => ({
                              ...prev,
                              [post.id]: e.target.checked,
                            }))
                          }
                          className="h-3.5 w-3.5 rounded border-lavender-300 text-purple-700"
                        />
                        Respond as Anonymous Sakhi
                      </label>
                    </form>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      {/* Complete Story Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/45 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white border border-lavender-200 shadow-soft p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-700 text-white text-[10px] font-extrabold uppercase">
                    <BookOpen className="h-3 w-3" />
                    STORY
                  </span>
                  {activeStory.category && (
                    <span className="px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[11px] font-bold text-purple-800">
                      {activeStory.category}
                    </span>
                  )}
                </div>
                {activeStory.title && (
                  <h3 className="text-xl font-extrabold text-purple-950">{activeStory.title}</h3>
                )}
                <p className="text-xs text-navy-600">
                  Shared by{' '}
                  <span className="font-bold text-purple-900">{activeStory.authorName}</span> &middot;{' '}
                  {formatCommunityTimestamp(activeStory.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story reader"
                className="p-1.5 rounded-xl text-navy-500 hover:bg-lavender-50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="pt-3 border-t border-lavender-100 text-sm text-navy-800 leading-relaxed whitespace-pre-line">
              {activeStory.content}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CommunityFeedSection
