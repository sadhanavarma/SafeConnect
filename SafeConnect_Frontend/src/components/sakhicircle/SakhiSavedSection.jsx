import { ArrowRight, Bookmark, Flag, Heart, Trash2 } from 'lucide-react'
import { AuthorAvatar } from './CommunityFeedSection.jsx'
import { formatCommunityTimestamp } from './ReportModal.jsx'

function SakhiSavedSection({
  savedPosts,
  loading,
  onToggleLike,
  onToggleSave,
  onOpenEntry,
  onReportItem,
  onDeleteEntry,
}) {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs px-5 py-4">
        <h1 className="text-xl font-extrabold text-purple-950">Saved Posts</h1>
        <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
          Posts, questions, and stories you bookmarked for easy access later.
        </p>
      </section>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-36 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : savedPosts.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-10 text-center space-y-2">
          <Bookmark className="h-8 w-8 text-purple-600 mx-auto" />
          <h3 className="text-base font-extrabold text-purple-950">No Saved Posts Yet</h3>
          <p className="text-xs sm:text-sm text-navy-600 max-w-md mx-auto">
            Click the bookmark icon on any post, question, or story to keep it saved here.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {savedPosts.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <AuthorAvatar name={item.authorName} anonymous={item.anonymous} size="sm" />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-purple-950">{item.authorName}</span>
                      <span className="px-2 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[10px] font-bold text-purple-800">
                        {item.entryType === 'QUESTION'
                          ? 'Ask Sakhi'
                          : item.entryType === 'STORY'
                            ? 'Sakhi Story'
                            : 'Community Feed'}
                      </span>
                      {item.category && (
                        <span className="text-[11px] font-semibold text-navy-500">
                          &middot; {item.category}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-navy-500">
                      {formatCommunityTimestamp(item.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-bold text-purple-800 cursor-pointer"
                  >
                    <Bookmark className="h-3 w-3 fill-purple-700" />
                    Saved
                  </button>
                  {item.mine && onDeleteEntry && (
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(item)}
                      className="text-red-700 hover:bg-red-50 p-1 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {item.title && <h3 className="text-base font-extrabold text-purple-950">{item.title}</h3>}
              <p className="text-sm text-navy-800 whitespace-pre-line">{item.content}</p>

              <div className="pt-2 border-t border-lavender-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onToggleLike(item.id)}
                    className={`inline-flex items-center gap-1 text-xs font-bold cursor-pointer ${
                      item.likedByCurrentUser ? 'text-purple-700' : 'text-navy-600'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${item.likedByCurrentUser ? 'fill-purple-700' : ''}`}
                    />
                    {item.likeCount || 0}
                  </button>
                  {!item.reported && (
                    <button
                      type="button"
                      onClick={() => onReportItem(item)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-500 hover:text-amber-800 cursor-pointer"
                    >
                      <Flag className="h-3.5 w-3.5" />
                      Report
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenEntry(item.id)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline cursor-pointer"
                >
                  Open in Feed
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default SakhiSavedSection
