import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookText, Clock } from 'lucide-react'
import ResourcesSectionLayout from '../../components/resources/ResourcesSectionLayout.jsx'
import { fetchPublishedArticles } from '../../services/resourcesService'

function AwarenessArticlesPage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedArticles(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setArticles(data)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load awareness articles.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  return (
    <ResourcesSectionLayout
      badge="Short Educational Reads"
      title="Awareness Articles"
      description="Concise, jargon-free articles on digital privacy, cyberbullying awareness, managing your digital footprint, and understanding your rights."
      breadcrumbLabel="Articles"
    >
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2].map((n) => (
            <div key={n} className="h-44 rounded-2xl bg-white border border-lavender-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : articles.length === 0 ? (
        <div className="rounded-2xl bg-white border border-lavender-200 p-8 text-center text-sm text-navy-600">
          No published awareness articles available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {articles.map((article) => (
            <Link
              key={article.slug}
              to={`/safety-resources/articles/${article.slug}`}
              className="group h-full bg-white rounded-2xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-soft transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center group-hover:bg-purple-700 group-hover:text-white transition-colors">
                    <BookText className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-navy-600">
                    <Clock className="h-3.5 w-3.5 text-purple-600" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-purple-900 group-hover:text-purple-700">
                  {article.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-lavender-100 flex items-center justify-between text-xs font-bold text-purple-700">
                <span>Read Article</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </ResourcesSectionLayout>
  )
}

export default AwarenessArticlesPage
