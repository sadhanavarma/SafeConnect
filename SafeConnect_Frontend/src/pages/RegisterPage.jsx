import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  AtSign,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { checkUsernameAvailability, registerUserAccount } from '../services/authService.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._]{1,28}[a-zA-Z0-9]$/

function RegisterPage() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [usernameStatus, setUsernameStatus] = useState({ state: 'idle', message: '' })
  const [submitError, setSubmitError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateUsernameValue = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) {
      return 'Please choose a username.'
    }
    if (trimmed.length < 3 || trimmed.length > 30) {
      return 'Username must be between 3 and 30 characters.'
    }
    if (!USERNAME_REGEX.test(trimmed)) {
      return 'Use only letters, numbers, dots, or underscores, starting and ending with a letter or number.'
    }
    return ''
  }

  const verifyUsernameAvailability = async (rawValue) => {
    const formatError = validateUsernameValue(rawValue)
    if (formatError) {
      setUsernameStatus({ state: 'idle', message: '' })
      return true
    }

    setUsernameStatus({ state: 'checking', message: 'Checking username availability...' })
    try {
      const result = await checkUsernameAvailability(rawValue)
      if (!result.available) {
        const msg = result.message || 'This username is already taken. Please choose another.'
        setUsernameStatus({ state: 'taken', message: msg })
        setFieldErrors((prev) => ({ ...prev, username: msg }))
        return false
      }
      setUsernameStatus({ state: 'available', message: result.message || 'Username is available.' })
      clearFieldError('username')
      return true
    } catch {
      setUsernameStatus({ state: 'idle', message: '' })
      return true
    }
  }

  const validateForm = () => {
    const errors = {}
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      errors.fullName = 'Please enter your full name.'
    } else if (trimmedName.length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.'
    }

    const usernameError = validateUsernameValue(username)
    if (usernameError) {
      errors.username = usernameError
    } else if (usernameStatus.state === 'taken') {
      errors.username = usernameStatus.message || 'This username is already taken. Please choose another.'
    }

    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      errors.password = 'Please create a password.'
    } else if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters long.'
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.'
    } else if (confirmPassword !== password) {
      errors.confirmPassword = 'Passwords do not match.'
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    setSuccessMessage('')

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      const isAvailable = await verifyUsernameAvailability(username)
      if (!isAvailable) {
        return
      }

      const result = await registerUserAccount({ fullName, username, email, password })
      setSuccessMessage(result.message)
      setPassword('')
      setConfirmPassword('')

      setTimeout(() => {
        navigate('/login', { replace: true })
      }, 1500)
    } catch (error) {
      const msg = error.message || 'Unable to create account. Please try again.'
      setSubmitError(msg)
      if (/username/i.test(msg)) {
        setFieldErrors((prev) => ({ ...prev, username: msg }))
        setUsernameStatus({ state: 'taken', message: msg })
      } else if (/email/i.test(msg)) {
        setFieldErrors((prev) => ({ ...prev, email: msg }))
      }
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
              Create Your Account
            </h1>
            <p className="mt-1.5 text-sm text-navy-600">
              Register as a SafeConnect member to join SakhiCircle Community.
            </p>
          </div>

          {/* Success Banner */}
          {successMessage && (
            <div
              role="status"
              className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Error Banner */}
          {submitError && (
            <div
              role="alert"
              className="mt-5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-red-800"
            >
              <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="register-fullname"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="register-fullname"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value)
                    clearFieldError('fullName')
                  }}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-navy-900 bg-lavender-50/40 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    fieldErrors.fullName
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-lavender-200 focus:border-purple-500 focus:ring-purple-200'
                  }`}
                />
              </div>
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
              )}
            </div>

            {/* Username */}
            <div>
              <label
                htmlFor="register-username"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <AtSign className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="register-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value)
                    setUsernameStatus({ state: 'idle', message: '' })
                    clearFieldError('username')
                  }}
                  onBlur={() => verifyUsernameAvailability(username)}
                  placeholder="Choose a unique username (e.g. aanya_12)"
                  aria-invalid={Boolean(fieldErrors.username)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-navy-900 bg-lavender-50/40 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    fieldErrors.username
                      ? 'border-red-400 focus:ring-red-200'
                      : usernameStatus.state === 'available'
                        ? 'border-emerald-400 focus:ring-emerald-200'
                        : 'border-lavender-200 focus:border-purple-500 focus:ring-purple-200'
                  }`}
                />
              </div>
              {fieldErrors.username ? (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.username}</p>
              ) : usernameStatus.state === 'checking' ? (
                <p className="mt-1 text-xs text-navy-600">{usernameStatus.message}</p>
              ) : usernameStatus.state === 'available' ? (
                <p className="mt-1 text-xs text-emerald-700">{usernameStatus.message}</p>
              ) : (
                <p className="mt-1 text-[11px] text-navy-500">
                  3–30 characters using letters, numbers, dots, or underscores.
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="register-email"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    clearFieldError('email')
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
                htmlFor="register-password"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    clearFieldError('password')
                  }}
                  placeholder="At least 8 characters"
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

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="register-confirm-password"
                className="block text-xs sm:text-sm font-semibold text-navy-800 mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                    clearFieldError('confirmPassword')
                  }}
                  placeholder="Re-enter your password"
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  className={`w-full pl-10 pr-11 py-2.5 rounded-xl border text-sm text-navy-900 bg-lavender-50/40 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    fieldErrors.confirmPassword
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-lavender-200 focus:border-purple-500 focus:ring-purple-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-navy-600 hover:text-purple-700 hover:bg-lavender-100 transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.confirmPassword}</p>
              )}
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={isLoading || Boolean(successMessage)}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 hover:from-purple-900 hover:to-purple-700 shadow-soft disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  Create Account
                </>
              )}
            </button>
          </form>

          {/* Link to Login */}
          <p className="mt-6 pt-5 border-t border-lavender-100 text-center text-xs sm:text-sm text-navy-700">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
            >
              Login
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default RegisterPage
