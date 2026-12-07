import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, ShieldCheck } from 'lucide-react'
import LegalModal from './LegalModal.jsx'

function Footer() {
  const [legalModal, setLegalModal] = useState(null)

  return (
    <>
      <footer
        id="contact"
        className="mt-4 bg-gradient-to-b from-white to-lavender-50 border-t border-lavender-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand & About SafeConnect */}
            <div className="space-y-3">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-700 to-purple-500 text-white flex items-center justify-center shadow-xs">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="text-lg font-extrabold text-purple-900">
                  Safe<span className="text-purple-600">Connect</span>
                </span>
              </Link>
              <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">
                SafeConnect is a digital safety and student support platform helping learners and
                professionals stay informed, protected, and supported online.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold text-purple-900 mb-3">Quick Links</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-navy-700">
                <li>
                  <Link to="/" className="hover:text-purple-700 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/get-help" className="hover:text-purple-700 transition-colors">
                    Get Help
                  </Link>
                </li>
                <li>
                  <Link to="/complaint-draft" className="hover:text-purple-700 transition-colors">
                    Complaint Draft Generator
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-purple-700 transition-colors">
                    Support Directory
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-purple-700 transition-colors">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Safety Resources */}
            <div>
              <h3 className="text-sm font-bold text-purple-900 mb-3">Safety Resources</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-navy-700">
                <li>
                  <Link
                    to="/learning?audience=school"
                    className="hover:text-purple-700 transition-colors"
                  >
                    School Students
                  </Link>
                </li>
                <li>
                  <Link
                    to="/learning?audience=college"
                    className="hover:text-purple-700 transition-colors"
                  >
                    College Students
                  </Link>
                </li>
                <li>
                  <Link
                    to="/learning?audience=professional"
                    className="hover:text-purple-700 transition-colors"
                  >
                    Working Professionals
                  </Link>
                </li>
                <li>
                  <Link to="/learning" className="hover:text-purple-700 transition-colors">
                    All Safety Learning Modules
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-sm font-bold text-purple-900 mb-3">Contact Information</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-navy-700">
                <li className="flex items-start gap-2">
                  <Mail className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Platform Support Desk (Managed via Admin Configuration)</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>
                    For urgent emergencies, contact local official cyber crime or emergency
                    services directly.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-lavender-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-600">
            <p>&copy; {new Date().getFullYear()} SafeConnect. Digital Safety &amp; Student Support Platform.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="font-medium hover:text-purple-700 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="font-medium hover:text-purple-700 transition-colors cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal activeType={legalModal} onClose={() => setLegalModal(null)} />
    </>
  )
}

export default Footer
