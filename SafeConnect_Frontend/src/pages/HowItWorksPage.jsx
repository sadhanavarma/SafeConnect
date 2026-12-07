import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  FileText,
  Handshake,
  HelpCircle,
  LifeBuoy,
  Lock,
  LogIn,
  MessageCircleHeart,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Unlock,
  UserPlus,
  Workflow,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { fetchPublishedHelplines } from '../services/resourcesService'
import {
  AUTH_REQUIRED_ITEMS,
  GET_HELP_TOOLS,
  HOW_IT_WORKS_FAQS,
  JOURNEY_STEPS,
  LOGIN_STEPS,
  PUBLIC_ACCESS_ITEMS,
  REGISTRATION_STEPS,
  SAFETY_RESOURCE_ITEMS,
  SAKHICIRCLE_FEATURES,
} from '../data/howItWorksData.js'

const STEP_ICONS = [Compass, BookOpen, LifeBuoy, MessageCircleHeart]

function HowItWorksPage() {
  const [helplines, setHelplines] = useState([])
  const [loadingHelplines, setLoadingHelplines] = useState(true)
  const [helplinesUnavailable, setHelplinesUnavailable] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetchPublishedHelplines(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setHelplines(Array.isArray(data) ? data : [])
          setHelplinesUnavailable(false)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setHelplines([])
          setHelplinesUnavailable(true)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingHelplines(false)
        }
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-gradient-to-b from-lavender-50/50 via-white to-lavender-50/40 text-navy-900">
      <Navbar />

      <main className="flex-1 w-full pb-12 space-y-12 sm:space-y-14">
        {/* 1. HERO SECTION */}
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#f4eeff] via-[#faf8ff] to-white border-b border-lavender-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
              {/* Left Hero Text & Actions */}
              <div className="lg:col-span-6 space-y-4 min-w-0 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-lavender-200 shadow-xs text-xs font-semibold text-purple-800">
                  <Workflow className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                  <span>Complete Platform Walkthrough</span>
                </div>

                <h1 className="text-3xl sm:text-4xl xl:text-[2.65rem] font-extrabold tracking-tight text-purple-900 leading-[1.15]">
                  Your Safety Journey Starts Here
                </h1>

                <p className="text-sm sm:text-base text-navy-700 leading-relaxed max-w-xl">
                  SafeConnect makes it easier to understand safety concerns, access practical
                  guidance, prepare complaint drafts and connect with trusted support resources.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    to="/safety-resources"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 hover:from-purple-900 hover:to-purple-700 shadow-soft transition-all"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" />
                    Explore Safety Resources
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <Link
                    to="/get-help"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-purple-800 bg-white border border-lavender-300 hover:border-purple-500 hover:bg-lavender-50 shadow-xs transition-all"
                  >
                    <LifeBuoy className="h-4 w-4 text-purple-600 shrink-0" />
                    Get Help Now
                  </Link>
                </div>
              </div>

              {/* Right Visual: Clean SafeConnect User Journey Flow */}
              <div className="lg:col-span-6 min-w-0">
                <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-lavender-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                      SafeConnect User Journey
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-lavender-50 border border-lavender-200 text-[11px] font-semibold text-purple-800">
                      <ShieldCheck className="h-3.5 w-3.5 text-purple-600" />
                      4 Clear Stages
                    </span>
                  </div>

                  {/* Clean SVG & Node Journey Visual */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {JOURNEY_STEPS.map((item, idx) => {
                      const Icon = STEP_ICONS[idx] || Compass
                      const isAccountStep = idx === 3
                      return (
                        <Link
                          key={item.step}
                          to={item.to}
                          className="group rounded-2xl bg-lavender-50/70 hover:bg-white border border-lavender-200/80 hover:border-purple-400 p-3.5 transition-all flex items-start gap-3"
                        >
                          <div className="h-9 w-9 rounded-xl bg-purple-700 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                                {item.label}
                              </span>
                              <span
                                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                  isAccountStep
                                    ? 'bg-purple-100 text-purple-800'
                                    : 'bg-white border border-lavender-200 text-navy-700'
                                }`}
                              >
                                {isAccountStep ? 'Account' : 'Public'}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-bold text-purple-900 mt-0.5 group-hover:text-purple-700">
                              {item.title}
                            </p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>

                  <div className="mt-4 pt-3 border-t border-lavender-100 flex flex-wrap items-center justify-between gap-2 text-xs text-navy-600">
                    <span>Steps 1–3 require no login or account.</span>
                    <span className="font-semibold text-purple-700">Step 4 is optional for community.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. HOW SAFECONNECT WORKS (4 STEPS FLOW) */}
        <section
          aria-labelledby="how-safeconnect-works-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold">
              <Compass className="h-3.5 w-3.5" />
              Step-by-Step Overview
            </span>
            <h2
              id="how-safeconnect-works-heading"
              className="mt-3 text-2xl sm:text-3xl font-extrabold text-purple-900"
            >
              How SafeConnect Works
            </h2>
            <p className="mt-2 text-sm text-navy-600">
              Follow four straightforward steps—starting freely without an account.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Connector Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-9 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-lavender-200 via-purple-400 to-lavender-200"
            />
            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || Compass
              return (
                <div
                  key={item.step}
                  className="relative bg-white rounded-2xl border border-lavender-200 shadow-card p-5 flex flex-col justify-between hover:border-purple-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-8 w-8 rounded-lg bg-purple-700 text-white text-xs font-bold flex items-center justify-center">
                          {item.step}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                          {item.label}
                        </span>
                      </span>
                      <span className="h-9 w-9 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-purple-900">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-navy-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-lavender-100 flex items-center justify-between">
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors"
                    >
                      {item.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {idx < JOURNEY_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden lg:block h-4 w-4 text-lavender-400"
                      />
                    )}
                  </div>
                </div>
              )
            })}
            </div>
          </div>
        </section>

        {/* 3. EXPLORE OUR FEATURES */}
        <section
          aria-labelledby="explore-features-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold">
              <ShieldCheck className="h-3.5 w-3.5" />
              Platform Capabilities
            </span>
            <h2
              id="explore-features-heading"
              className="mt-3 text-2xl sm:text-3xl font-extrabold text-purple-900"
            >
              Explore Our Features
            </h2>
            <p className="mt-2 text-sm text-navy-600">
              Every module on SafeConnect is designed around clear access, privacy, and practical guidance.
            </p>
          </div>

          {/* A. Safety Resources */}
          <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                    A. Safety Resources &middot; No Registration Required
                  </span>
                  <h3 className="text-xl font-extrabold text-purple-900">
                    Educational &amp; Practical Safety Library
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-navy-600 max-w-2xl">
                    Users can explore all educational topics, interactive learning modules, guides,
                    emergency helplines, articles, and downloadable checklists freely without creating an account.
                  </p>
                </div>
              </div>
              <Link
                to="/safety-resources"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors shrink-0"
              >
                Open Safety Resources
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {SAFETY_RESOURCE_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="group rounded-2xl bg-lavender-50/70 border border-lavender-200/80 hover:border-purple-400 hover:bg-white p-4 transition-all flex items-start justify-between gap-3"
                >
                  <div>
                    <h4 className="text-sm font-bold text-purple-900 group-hover:text-purple-700">
                      {item.label}
                    </h4>
                    <p className="mt-1 text-xs text-navy-600 leading-relaxed">{item.detail}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          {/* B. Get Help (6 Tools + Disclaimer) */}
          <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                  <LifeBuoy className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                    B. Get Help &middot; Six Assistance Tools
                  </span>
                  <h3 className="text-xl font-extrabold text-purple-900">
                    Structured Tools for Incidents, Evidence &amp; Reporting
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-navy-600 max-w-2xl">
                    Every tool inside Get Help is organized by priority so you know what each feature does and when to use it.
                  </p>
                </div>
              </div>
              <Link
                to="/get-help"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors shrink-0"
              >
                Open Get Help
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {GET_HELP_TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl bg-lavender-50/60 border border-lavender-200/80 p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center h-6 w-6 rounded-md bg-purple-700 text-white text-xs font-bold">
                        {tool.num}
                      </span>
                      <FileText className="h-4 w-4 text-purple-500" />
                    </div>
                    <h4 className="text-sm font-bold text-purple-900">{tool.name}</h4>
                    <p className="text-xs text-navy-700 leading-relaxed">{tool.what}</p>
                    <p className="text-xs text-navy-600 leading-relaxed">
                      <span className="font-semibold text-purple-800">When to use: </span>
                      {tool.when}
                    </p>
                  </div>
                  <Link
                    to={tool.to}
                    className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:text-purple-900 pt-1"
                  >
                    Open Tool
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-lavender-50 border border-lavender-300 px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-navy-800">
              <ShieldAlert className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
              <p>
                <span className="font-bold text-purple-900">Important Boundary: </span>
                SafeConnect helps users prepare and access information, but does not directly submit
                complaints, investigate cases, or provide emergency rescue services.
              </p>
            </div>
          </div>

          {/* C & D: Support Directory + SakhiCircle Community */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* C. Support Directory */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                    <Handshake className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                      C. Support Directory &middot; Public Access
                    </span>
                    <h3 className="text-xl font-extrabold text-purple-900">
                      NGO &amp; Support Organizations
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
                  Explore verified, published support organizations filtered by category and view
                  their available phone numbers, email addresses, locations, and website links
                  without logging in.
                </p>

                <div className="rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4 space-y-2 text-xs text-navy-700">
                  <div className="flex items-center gap-2 font-semibold text-purple-900">
                    <Building2 className="h-4 w-4 text-purple-600" />
                    <span>Available Without Logging In</span>
                  </div>
                  <p>
                    Includes category filters, direct call/email links where provided, and quick
                    access to verified national helplines.
                  </p>
                </div>
              </div>

              <Link
                to="/support"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-colors w-full sm:w-auto self-start"
              >
                Browse Support Directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* D. SakhiCircle Community */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                    <MessageCircleHeart className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                      D. SakhiCircle Community &middot; Account Required
                    </span>
                    <h3 className="text-xl font-extrabold text-purple-900">
                      Private Peer Support &amp; Discussion Space
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-navy-700 leading-relaxed">
                  SakhiCircle is a dedicated member community where registered users can connect,
                  share experiences safely, and support each other. Users must register and log in
                  to participate in community activities.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {SAKHICIRCLE_FEATURES.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-xl bg-lavender-50/80 border border-lavender-200/80 px-3 py-2.5 flex items-center gap-2 text-xs font-semibold text-navy-900"
                    >
                      <Check className="h-3.5 w-3.5 text-purple-700 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  Register for SakhiCircle
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs sm:text-sm font-bold transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  Member Login
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHEN DO YOU NEED TO REGISTER OR LOGIN? */}
        <section
          aria-labelledby="access-comparison-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold">
              <Lock className="h-3.5 w-3.5" />
              Access &amp; Privacy Guide
            </span>
            <h2
              id="access-comparison-heading"
              className="mt-3 text-2xl sm:text-3xl font-extrabold text-purple-900"
            >
              When Do You Need to Register or Login?
            </h2>
            <p className="mt-2 text-sm sm:text-base font-semibold text-purple-800">
              &ldquo;Explore safety information freely. Create an account only when you want to
              participate in the SakhiCircle community.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            {/* NO LOGIN REQUIRED */}
            <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-lavender-100">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                    <Unlock className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-purple-900">NO LOGIN REQUIRED</h3>
                    <p className="text-xs text-navy-600">Publicly open immediately</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                  Open Access
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {PUBLIC_ACCESS_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lavender-50 hover:bg-lavender-100 border border-lavender-200 text-xs font-semibold text-navy-800 hover:text-purple-900 transition-colors"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* LOGIN REQUIRED + ADMIN ACCESS */}
            <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-lavender-100">
                  <div className="flex items-center gap-2.5">
                    <span className="h-9 w-9 rounded-xl bg-lavender-100 text-purple-700 border border-lavender-200 flex items-center justify-center">
                      <Lock className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-purple-900">LOGIN REQUIRED</h3>
                      <p className="text-xs text-navy-600">Standard Member Account (SakhiCircle)</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-bold">
                    SakhiCircle
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AUTH_REQUIRED_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-semibold text-navy-800 bg-lavender-50/70 border border-lavender-200/80 rounded-xl px-3 py-2"
                    >
                      <Check className="h-3.5 w-3.5 text-purple-700 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-lavender-50 border border-lavender-300 p-4 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-purple-900">
                  ADMIN ACCESS
                </p>
                <p className="text-xs text-navy-700 leading-relaxed">
                  The Admin Dashboard is strictly accessible only through authenticated administrator
                  credentials. Regular member accounts cannot access admin functionality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. REGISTRATION AND LOGIN PROCESS */}
        <section
          aria-labelledby="auth-process-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h2
              id="auth-process-heading"
              className="text-2xl sm:text-3xl font-extrabold text-purple-900"
            >
              Registration and Login Process
            </h2>
            <p className="mt-2 text-sm text-navy-600">
              Quick, straightforward onboarding when you choose to participate in SakhiCircle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {/* Registration Flow */}
            <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-purple-700 text-white flex items-center justify-center shrink-0">
                    <UserPlus className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-purple-900">Registration</h3>
                    <p className="text-xs text-navy-600">Create your SafeConnect member account</p>
                  </div>
                </div>

                <ol className="space-y-2.5">
                  {REGISTRATION_STEPS.map((stepText, idx) => (
                    <li
                      key={stepText}
                      className="flex items-center gap-3 rounded-xl bg-lavender-50/70 border border-lavender-200/80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-navy-900"
                    >
                      <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-colors self-start"
              >
                <UserPlus className="h-4 w-4" />
                Go to Register
              </Link>
            </div>

            {/* Login Flow */}
            <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
                    <LogIn className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-purple-900">Login</h3>
                    <p className="text-xs text-navy-600">Sign in to access your community space</p>
                  </div>
                </div>

                <ol className="space-y-2.5">
                  {LOGIN_STEPS.map((stepText, idx) => (
                    <li
                      key={stepText}
                      className="flex items-center gap-3 rounded-xl bg-lavender-50/70 border border-lavender-200/80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-navy-900"
                    >
                      <span className="h-6 w-6 rounded-full bg-purple-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs sm:text-sm font-bold transition-colors self-start"
              >
                <LogIn className="h-4 w-4" />
                Go to Login
              </Link>
            </div>
          </div>
        </section>

        {/* 6. EMERGENCY HELP SECTION */}
        <section
          aria-labelledby="need-immediate-help-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-3xl bg-gradient-to-br from-[#f4eeff] via-white to-lavender-50 border border-lavender-200 shadow-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-700 text-white text-[11px] font-bold uppercase tracking-wider">
                  <Siren className="h-3.5 w-3.5" />
                  Public &middot; No Registration Required
                </span>
                <h2
                  id="need-immediate-help-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-purple-900"
                >
                  Need Immediate Help?
                </h2>
                <p className="text-xs sm:text-sm text-navy-700 max-w-2xl">
                  Emergency helpline information is publicly accessible across SafeConnect and never
                  requires registration or login.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/get-help/emergency"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <Siren className="h-4 w-4" />
                  Emergency Assistance
                </Link>
                <Link
                  to="/safety-resources/helplines"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs sm:text-sm font-bold transition-colors"
                >
                  All Verified Helplines
                </Link>
              </div>
            </div>

            {loadingHelplines ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-36 rounded-2xl bg-white border border-lavender-200 animate-pulse"
                  />
                ))}
              </div>
            ) : helplinesUnavailable || helplines.length === 0 ? (
              <div className="rounded-2xl bg-white border border-lavender-200 p-5 text-xs sm:text-sm text-navy-700 flex flex-wrap items-center justify-between gap-3">
                <span>
                  Verified emergency helplines load live from SafeConnect&rsquo;s backend service.
                  Open Emergency Assistance or Helplines directly if needed.
                </span>
                <Link
                  to="/get-help/emergency"
                  className="font-bold text-purple-700 hover:underline inline-flex items-center gap-1"
                >
                  View Emergency Assistance
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                {helplines.map((helpline) => (
                  <div
                    key={helpline.id}
                    className="bg-white rounded-2xl border border-lavender-200 p-5 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-2xl font-extrabold text-purple-800 tracking-tight">
                          {helpline.number}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 text-purple-800 text-[10px] font-bold shrink-0">
                          {helpline.availability}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-navy-900">{helpline.name}</h3>
                      <p className="text-[11px] font-semibold text-purple-700 mt-0.5">
                        {helpline.authority}
                      </p>
                      <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
                        {helpline.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-lavender-100 flex flex-wrap items-center gap-2">
                      <a
                        href={helpline.telHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        Call {helpline.number}
                      </a>
                      {helpline.portalUrl && (
                        <a
                          href={helpline.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs font-semibold transition-colors"
                        >
                          {helpline.portalLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl bg-white border border-lavender-300 px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-navy-800">
              <ShieldAlert className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
              <p>
                In an immediate emergency, contact the appropriate official emergency service directly.
                SafeConnect is an information and support platform, not an emergency response agency.
              </p>
            </div>
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <section
          aria-labelledby="faq-heading"
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-purple-800 text-xs font-bold">
              <HelpCircle className="h-3.5 w-3.5" />
              Common Questions
            </span>
            <h2
              id="faq-heading"
              className="mt-3 text-2xl sm:text-3xl font-extrabold text-purple-900"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOW_IT_WORKS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-lavender-200 shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? -1 : idx))}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-lavender-50/50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-purple-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-purple-700 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-navy-700 leading-relaxed border-t border-lavender-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default HowItWorksPage
