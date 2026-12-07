import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

function RoutePlaceholder({ title, subtitle }) {
  return (
    <div className="min-h-screen bg-lavender-50 flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-card border border-lavender-200 p-8 text-center">
        <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-navy-900">{title}</h1>
        <p className="mt-2 text-sm text-navy-600">{subtitle}</p>
        <nav className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-medium">
          <Link to="/" className="px-3 py-1.5 rounded-lg bg-navy-900 text-white">
            Home
          </Link>
          <Link to="/learning" className="px-3 py-1.5 rounded-lg bg-lavender-100 text-purple-700">
            Learning
          </Link>
          <Link to="/get-help" className="px-3 py-1.5 rounded-lg bg-lavender-100 text-purple-700">
            Get Help
          </Link>
          <Link to="/complaint-draft" className="px-3 py-1.5 rounded-lg bg-lavender-100 text-purple-700">
            Draft
          </Link>
          <Link to="/support" className="px-3 py-1.5 rounded-lg bg-lavender-100 text-purple-700">
            Support
          </Link>
          <Link to="/admin" className="px-3 py-1.5 rounded-lg bg-lavender-100 text-purple-700">
            Admin
          </Link>
        </nav>
      </div>
    </div>
  )
}

export default RoutePlaceholder
