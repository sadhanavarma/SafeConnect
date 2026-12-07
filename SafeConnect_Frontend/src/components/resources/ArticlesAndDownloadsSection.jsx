import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookText, Download, FileText } from 'lucide-react'
import { fetchPublishedArticles, fetchPublishedDownloads } from '../../services/resourcesService'

function ArticlesAndDownloadsSection() {
  const [articles, setArticles] = useState([])
  const [downloads, setDownloads] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    Promise.allSettled([
      fetchPublishedArticles(controller.signal),
      fetchPublishedDownloads(controller.signal),
    ]).then(([artRes, dlRes]) => {
      if (controller.signal.aborted) return
      setArticles(artRes.status === 'fulfilled' ? artRes.value : [])
      setDownloads(dlRes.status === 'fulfilled' ? dlRes.value : [])
      setLoading(false)
    })
    return () => controller.abort()
  }, [])

  const previewArticles = articles.slice(0, 2)
  const previewDownloads = downloads.slice(0, 2)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Awareness Articles Preview */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
                  Short Reads
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-purple-900">
                  Awareness Articles
                </h2>
              </div>
              <Link
                to="/safety-resources/articles"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors"
              >
                View All ({articles.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2].map((n) => (
                  <div key={n} className="h-36 rounded-2xl bg-lavender-50 animate-pulse" />
                ))}
              </div>
            ) : previewArticles.length === 0 ? (
              <p className="text-xs text-navy-600">No published awareness articles available yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {previewArticles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/safety-resources/articles/${article.slug}`}
                    className="group rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4 flex flex-col justify-between hover:bg-white hover:border-purple-400 hover:shadow-xs transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <BookText className="h-4 w-4 text-purple-700 shrink-0" />
                        <span className="text-[10px] font-semibold text-navy-600">
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-purple-900 group-hover:text-purple-700">
                        {article.title}
                      </h3>
                      <p className="mt-1 text-xs text-navy-600 leading-relaxed">
                        {article.summary}
                      </p>
                    </div>

                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-purple-700">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Downloadable Resources Preview */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
                  Offline Checklists
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-purple-900">
                  Downloadable Resources
                </h2>
              </div>
              <Link
                to="/safety-resources/downloads"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-lavender-100 hover:bg-purple-700 text-purple-900 hover:text-white text-xs font-bold transition-colors"
              >
                View All ({downloads.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3.5">
                {[1, 2].map((n) => (
                  <div key={n} className="h-20 rounded-2xl bg-lavender-50 animate-pulse" />
                ))}
              </div>
            ) : previewDownloads.length === 0 ? (
              <p className="text-xs text-navy-600">No published downloadable files available yet.</p>
            ) : (
              <div className="space-y-3.5">
                {previewDownloads.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-xl bg-white border border-lavender-200 text-purple-700 flex items-center justify-center shrink-0">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-purple-900">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-navy-600 leading-snug">
                          {item.description}
                        </p>
                        <span className="inline-block mt-1 text-[10px] font-semibold text-purple-700">
                          {item.formatLabel}
                        </span>
                      </div>
                    </div>

                    <a
                      href={item.filePath}
                      download={item.fileName}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shrink-0 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ArticlesAndDownloadsSection
