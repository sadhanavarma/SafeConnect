import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import Navbar from '../Navbar.jsx'
import Footer from '../Footer.jsx'

function GetHelpLayout({ badge, title, description, breadcrumbLabel, backTo = '/get-help', backLabel = 'Back to Get Help', children }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [breadcrumbLabel])

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-navy-600">
            <Link to="/" className="hover:text-purple-700 font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            <Link to="/get-help" className="hover:text-purple-700 font-medium transition-colors">
              Get Help
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            <span className="font-bold text-purple-900" aria-current="page">
              {breadcrumbLabel}
            </span>
          </nav>

          <Link
            to={backTo}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-lavender-200 text-xs sm:text-sm font-semibold text-purple-800 hover:bg-lavender-50 transition-colors self-start sm:self-auto shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
        </div>

        <section className="rounded-3xl bg-gradient-to-r from-lavender-100 via-lavender-50 to-white border border-lavender-200 shadow-card p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lavender-200 text-[11px] font-bold uppercase tracking-wider text-purple-800">
            <ShieldCheck className="h-3.5 w-3.5 text-purple-600" />
            {badge}
          </span>
          <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold text-purple-900">
            {title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-navy-600 leading-relaxed max-w-3xl">
            {description}
          </p>
        </section>

        {children}

        <section className="rounded-2xl bg-lavender-50/80 border border-lavender-200 px-5 py-4 text-xs text-navy-700 leading-relaxed">
          <span className="font-bold text-purple-900">Important Notice:</span> SafeConnect provides safety guidance, private complaint draft preparation, and links to verified official portals and NGOs. SafeConnect does not directly submit complaints to police or government authorities, provide emergency rescue services, or investigate incidents.
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default GetHelpLayout
