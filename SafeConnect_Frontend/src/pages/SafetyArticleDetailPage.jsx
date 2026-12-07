import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookText, Clock, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { fetchPublishedArticleBySlug } from '../services/resourcesService'

function SafetyArticleDetailPage() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    setLoading(true)
    fetchPublishedArticleBySlug(slug, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setArticle(data)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setArticle(null)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-12">
          <div className="h-64 rounded-3xl bg-white border border-lavender-200 animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50/60 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-purple-900">Article Not Found</h1>
          <Link
            to="/safety-resources/articles"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-700 text-white text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Awareness Articles
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <Link
            to="/safety-resources/articles"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-lavender-200 text-xs sm:text-sm font-semibold text-purple-800 hover:bg-lavender-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Awareness Articles
          </Link>
        </div>

        <article className="rounded-3xl bg-white border border-lavender-200 shadow-card p-6 sm:p-9 space-y-6">
          <div className="border-b border-lavender-100 pb-5">
            <div className="flex items-center gap-3 text-xs font-semibold text-purple-700">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-purple-800">
                <BookText className="h-3.5 w-3.5" />
                Awareness Article
              </span>
              <span className="inline-flex items-center gap-1 text-navy-600">
                <Clock className="h-3.5 w-3.5 text-purple-600" />
                {article.readTime}
              </span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-purple-900">
              {article.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-navy-600 leading-relaxed">
              {article.summary}
            </p>
          </div>

          <div className="space-y-5">
            {(article.sections || []).length > 0 ? (
              article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-lg font-extrabold text-purple-900">{section.heading}</h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-navy-700 leading-relaxed">
                    {section.body}
                  </p>
                </section>
              ))
            ) : (
              article.content && (
                <p className="text-sm sm:text-[15px] text-navy-700 leading-relaxed whitespace-pre-line">
                  {article.content}
                </p>
              )
            )}
          </div>

          {article.keyTakeaway && (
            <div className="rounded-2xl bg-lavender-50 border border-lavender-200 p-5 flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
              <p className="text-sm text-navy-800 leading-relaxed">
                <span className="font-bold text-purple-900">Key Takeaway:</span>{' '}
                {article.keyTakeaway}
              </p>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  )
}

export default SafetyArticleDetailPage
