import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { loginWithCredentials } from '../services/authService.js'
import { useAppContext } from '../context/AppContext.jsx'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { loginSession, authNotice, clearAuthNotice } = useAppContext()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState(() => location.state?.message || authNotice || '')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const incomingNotice = location.state?.message || authNotice
    if (incomingNotice) {
      setSubmitError(incomingNotice)
    }
  }, [location.state, authNotice])

  const validateForm = () => {
    const errors = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      errors.password = 'Please enter your password.'
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.'
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    clearAuthNotice()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      const session = await loginWithCredentials({ email, password })
      loginSession(session)

      if (session.role === 'ADMIN') {
        navigate('/admin', { replace: true })
      } else {
        navigate('/sakhicircle', { replace: true })
      }
    } catch (error) {
      setSubmitError(error.message || 'Unable to sign in. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-br from-lavender-100 via-lavender-50 to-white text-navy-900">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative">
        {/* Soft Lavender Decorative Glows */}
        <div
          aria-hidden="true"
          className="absolute top-12 left-10 h-60 w-60 rounded-full bg-purple-200/35 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-lavender-300/35 blur-3xl pointer-events-none"
        />

        <div className="relative w-full max-w-md bg-white rounded-3xl border border-lavender-200 shadow-soft p-6 sm:p-8 animate-fade-in-up">
          {/* Logo & Heading */}
          <div className="text-center">
            <Link to="/" className="inline-flex items-center justify-center gap-2.5 group">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-purple-700 to-purple-500 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-purple-900">
                Safe<span className="text-purple-600">Connect</span>
              </span>
            </Link>

            <h1 className="mt-5 text-2xl sm:text-[1.65rem] font-extrabold text-purple-900">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-navy-600">
              Sign in with your SafeConnect account credentials to continue.
            </p>
          </div>

          {/* API / Credential Error Banner */}
          {submitError && (
            <div
              role="alert"
              className="mt-5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-red-800"
            >
              <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Email Address */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: '' }))
                    }
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-navy-900 bg-lavender-50/40 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    fieldErrors.email
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-lavender-200 focus:border-purple-500 focus:ring-purple-200'
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: '' }))
                    }
                  }}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className={`w-full pl-10 pr-11 py-2.5 rounded-xl border text-sm text-navy-900 bg-lavender-50/40 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    fieldErrors.password
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-lavender-200 focus:border-purple-500 focus:ring-purple-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-navy-600 hover:text-purple-700 hover:bg-lavender-100 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 hover:from-purple-900 hover:to-purple-700 shadow-soft disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  Login
                </>
              )}
            </button>
          </form>

          {/* Footer Link to User Registration */}
          <p className="mt-6 pt-5 border-t border-lavender-100 text-center text-xs sm:text-sm text-navy-700">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-bold text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
            >
              Register
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default LoginPage
