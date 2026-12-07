import { ArrowRight, Bell, Heart, MessageCircle } from 'lucide-react'
import { formatCommunityTimestamp } from './ReportModal.jsx'

function SakhiNotificationsSection({ notifications, loading, onOpenItem }) {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs px-5 py-4">
        <h1 className="text-xl font-extrabold text-purple-950">Notifications</h1>
        <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
          Recent supportive responses, replies, and reactions on your SakhiCircle activity.
        </p>
      </section>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-10 text-center space-y-2">
          <Bell className="h-8 w-8 text-purple-600 mx-auto" />
          <h3 className="text-base font-extrabold text-purple-950">All Caught Up</h3>
          <p className="text-xs sm:text-sm text-navy-600 max-w-md mx-auto">
            When members comment, answer your questions, or react to your posts, updates will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => {
            const isLike = n.type === 'LIKE'
            const verb =
              n.type === 'LIKE'
                ? 'liked your'
                : n.type === 'ANSWER'
                  ? 'answered your question'
                  : n.type === 'REPLY'
                    ? 'replied on your'
                    : 'commented on your'
            const kindLabel =
              n.entryType === 'QUESTION'
                ? 'question'
                : n.entryType === 'STORY'
                  ? 'story'
                  : 'post'

            return (
              <div
                key={n.id}
                className="rounded-2xl bg-white border border-lavender-200/90 shadow-xs p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isLike
                        ? 'bg-purple-50 text-purple-700'
                        : 'bg-lavender-100 text-purple-800'
                    }`}
                  >
                    {isLike ? <Heart className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs sm:text-sm text-navy-800">
                      <span className="font-bold text-purple-950">{n.actorName}</span>{' '}
                      {n.type === 'ANSWER' ? verb : `${verb} ${kindLabel}`}:{' '}
                      <span className="font-semibold text-purple-900">{n.targetTitle}</span>
                    </p>
                    {n.excerpt && (
                      <p className="text-xs text-navy-600 line-clamp-2">&ldquo;{n.excerpt}&rdquo;</p>
                    )}
                    <p className="text-[11px] text-navy-500">
                      {formatCommunityTimestamp(n.createdAt)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenItem(n)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-lavender-50 hover:bg-purple-700 text-purple-800 hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  Open
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default SakhiNotificationsSection
