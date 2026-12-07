import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import HomePage from './HomePage.jsx'
import HowItWorksPage from './HowItWorksPage.jsx'
import * as resourcesService from '../services/resourcesService'
import * as homeService from '../services/homeService'
import { INITIAL_PLATFORM_STATS } from '../data/homeData'

function renderPage(initialEntries = ['/how-it-works']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <HowItWorksPage />
      </MemoryRouter>
    </AppProvider>
  )
}

function renderNavFlow(initialEntries = ['/']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/login" element={<div>Member Login Screen</div>} />
        </Routes>
      </MemoryRouter>
    </AppProvider>
  )
}

describe('Module 3 - How It Works Page & Navigation', () => {
  let consoleErrorSpy

  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValue([])
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: INITIAL_PLATFORM_STATS,
      source: 'default',
      unavailable: false,
    })
    vi.spyOn(homeService, 'fetchSupportPreview').mockResolvedValue({
      items: [],
      unavailable: false,
    })
  })

  afterEach(() => {
    cleanup()
    expect(consoleErrorSpy).not.toHaveBeenCalled()
  })

  it('TC-HIW-02: Hero section renders heading, description, primary CTAs, and 4-stage user journey', async () => {
    renderPage()

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    const h1 = screen.getByRole('heading', { level: 1, name: 'Your Safety Journey Starts Here' })
    expect(h1).toBeInTheDocument()

    const heroSection = h1.closest('section')
    expect(
      within(heroSection).getByText(
        /makes it easier to understand safety concerns, access practical guidance/i
      )
    ).toBeInTheDocument()

    const exploreLinks = within(heroSection).getAllByRole('link', {
      name: /Explore Safety Resources/i,
    })
    expect(exploreLinks[0]).toHaveAttribute('href', '/safety-resources')
    expect(within(heroSection).getByRole('link', { name: /Get Help Now/i })).toHaveAttribute(
      'href',
      '/get-help'
    )
    expect(within(heroSection).getByText('SafeConnect User Journey')).toBeInTheDocument()
    expect(within(heroSection).getByText('4 Clear Stages')).toBeInTheDocument()
    expect(within(heroSection).getAllByText('Public')).toHaveLength(3)
    expect(within(heroSection).getByText('Account')).toBeInTheDocument()

    await act(async () => {})
  })

  it('TC-HIW-03: Four-step How SafeConnect Works renders all 4 steps and links cleanly', async () => {
    renderPage()

    const heading = screen.getByRole('heading', { level: 2, name: 'How SafeConnect Works' })
    const section = heading.closest('section')

    expect(within(section).getByRole('link', { name: /Go to Home/i })).toHaveAttribute('href', '/')
    expect(within(section).getByRole('link', { name: /Browse Resources/i })).toHaveAttribute(
      'href',
      '/safety-resources'
    )
    expect(within(section).getByRole('link', { name: /Open Get Help/i })).toHaveAttribute(
      'href',
      '/get-help'
    )
    expect(within(section).getByRole('link', { name: /Visit SakhiCircle/i })).toHaveAttribute(
      'href',
      '/sakhicircle'
    )
    expect(
      within(section).getByText(/Explore the platform freely without creating an account\./i)
    ).toBeInTheDocument()

    await act(async () => {})
  })

  it('TC-HIW-04: Explore Features - Safety Resources renders 6 public items without registration requirement', async () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 3, name: /Educational & Practical Safety Library/i })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Open Safety Resources/i })).toHaveAttribute(
      'href',
      '/safety-resources'
    )

    const resourceRoutes = [
      ['Safety Topics', '/safety-resources/topics'],
      ['Interactive Learning Modules', '/safety-resources/learning'],
      ['Safety Guides', '/safety-resources/guides'],
      ['Emergency Helplines', '/safety-resources/helplines'],
      ['Awareness Articles', '/safety-resources/articles'],
      ['Downloadable Resources', '/safety-resources/downloads'],
    ]

    for (const [title, href] of resourceRoutes) {
      expect(screen.getByRole('heading', { level: 4, name: title }).closest('a')).toHaveAttribute(
        'href',
        href
      )
    }

    await act(async () => {})
  })

  it('TC-HIW-05: Explore Features - Get Help renders all 6 tools, when-to-use notes, and SafeConnect disclaimer', async () => {
    renderPage()

    const exploreSection = screen
      .getByRole('heading', { level: 2, name: 'Explore Our Features' })
      .closest('section')

    expect(
      within(exploreSection).getByRole('link', { name: /^Open Get Help$/i })
    ).toHaveAttribute('href', '/get-help')

    const toolNames = [
      'Complaint Draft Generator',
      'Official Government Portals',
      'Emergency Assistance',
      'Evidence Preservation Guide',
      'Learn About Your Problem',
      'NGO & Support Directory',
    ]

    for (const tool of toolNames) {
      expect(
        within(exploreSection).getByRole('heading', { level: 4, name: tool })
      ).toBeInTheDocument()
    }

    const toolLinks = within(exploreSection)
      .getAllByRole('link', { name: /Open Tool/i })
      .map((el) => el.getAttribute('href'))
    expect(toolLinks).toEqual([
      '/complaint-draft',
      '/get-help/official-portals',
      '/get-help/emergency',
      '/get-help/evidence-guide',
      '/get-help/problems',
      '/support',
    ])

    expect(
      within(exploreSection).getByText(
        /does not directly submit complaints, investigate cases, or provide emergency rescue services/i
      )
    ).toBeInTheDocument()

    await act(async () => {})
  })

  it('TC-HIW-06: Explore Features - Support Directory and SakhiCircle display public vs member access rules', async () => {
    renderPage()

    const exploreSection = screen
      .getByRole('heading', { level: 2, name: 'Explore Our Features' })
      .closest('section')

    expect(
      within(exploreSection).getByRole('link', { name: /Browse Support Directory/i })
    ).toHaveAttribute('href', '/support')
    expect(
      within(exploreSection).getByText(
        /view their available phone numbers, email addresses, locations, and website links without logging in/i
      )
    ).toBeInTheDocument()

    const communityFeatures = [
      'Community Feed',
      'Share a Story',
      'Ask a Question',
      'Like and Comment',
      'Anonymous Posting',
      'Save Posts',
      'Notifications',
      'My Profile',
    ]
    for (const feat of communityFeatures) {
      expect(within(exploreSection).getByText(feat)).toBeInTheDocument()
    }

    expect(
      within(exploreSection).getByText(
        /Users must register and log in to participate in community activities\./i
      )
    ).toBeInTheDocument()
    expect(
      within(exploreSection).getByRole('link', { name: /Register for SakhiCircle/i })
    ).toHaveAttribute('href', '/register')
    expect(
      within(exploreSection).getByRole('link', { name: /Member Login/i })
    ).toHaveAttribute('href', '/login')

    await act(async () => {})
  })

  it('TC-HIW-07: Login vs No Login comparison renders open links, community login items, and Admin boundary', async () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 2, name: 'When Do You Need to Register or Login?' })
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Explore safety information freely\. Create an account only when you want to participate in the SakhiCircle community\./i
      )
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'NO LOGIN REQUIRED' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'LOGIN REQUIRED' })).toBeInTheDocument()
    expect(screen.getByText('ADMIN ACCESS')).toBeInTheDocument()
    expect(
      screen.getByText(/Regular member accounts cannot access admin functionality\./i)
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Complaint Draft Preparation and Download' })
    ).toHaveAttribute('href', '/complaint-draft')
    expect(screen.getByRole('link', { name: 'Evidence Preservation Guides' })).toHaveAttribute(
      'href',
      '/get-help/evidence-guide'
    )

    await act(async () => {})
  })

  it('TC-HIW-08: Registration and Login process renders 6 registration steps and 4 login steps with links', async () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 2, name: 'Registration and Login Process' })
    ).toBeInTheDocument()
    expect(screen.getByText('Click Register.')).toBeInTheDocument()
    expect(screen.getByText('Confirm Password.')).toBeInTheDocument()
    expect(screen.getByText('Create Account.')).toBeInTheDocument()
    expect(screen.getByText('Click Login.')).toBeInTheDocument()
    expect(screen.getByText('Access your account.')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /Go to Register/i })).toHaveAttribute(
      'href',
      '/register'
    )
    expect(screen.getByRole('link', { name: /Go to Login/i })).toHaveAttribute('href', '/login')

    await act(async () => {})
  })

  it('TC-HIW-09: Emergency Helplines section loads live verified helplines, call links, portals, and notice', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValue([
      {
        id: 1,
        name: 'National Emergency Response Support System (ERSS)',
        number: '112',
        telHref: 'tel:112',
        authority: 'Government of India',
        availability: '24x7 Toll-Free',
        description: 'Police, Fire, and Ambulance.',
        portalUrl: null,
        portalLabel: null,
      },
      {
        id: 2,
        name: 'National Cyber Crime Helpline',
        number: '1930',
        telHref: 'tel:1930',
        authority: 'Ministry of Home Affairs (I4C)',
        availability: '24x7 Toll-Free',
        description: 'Report financial fraud.',
        portalUrl: 'https://cybercrime.gov.in',
        portalLabel: 'cybercrime.gov.in',
      },
    ])

    renderPage()

    await waitFor(() => {
      expect(screen.getByText('112')).toBeInTheDocument()
    })
    expect(screen.getByText('1930')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Call 112/i })).toHaveAttribute('href', 'tel:112')
    expect(screen.getByRole('link', { name: /Call 1930/i })).toHaveAttribute('href', 'tel:1930')

    const portalLink = screen.getByRole('link', { name: /cybercrime\.gov\.in/i })
    expect(portalLink).toHaveAttribute('href', 'https://cybercrime.gov.in')
    expect(portalLink).toHaveAttribute('rel', 'noopener noreferrer')

    expect(
      screen.getByText(
        /In an immediate emergency, contact the appropriate official emergency service directly\. SafeConnect is an information and support platform, not an emergency response agency\./i
      )
    ).toBeInTheDocument()
  })

  it('TC-HIW-10: Emergency Helplines handles empty, non-array, and failed API responses safely', async () => {
    const spy = vi.spyOn(resourcesService, 'fetchPublishedHelplines')

    spy.mockResolvedValueOnce([])
    const view1 = renderPage()
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /View Emergency Assistance/i })).toHaveAttribute(
        'href',
        '/get-help/emergency'
      )
    })
    view1.unmount()

    spy.mockResolvedValueOnce({ unexpected: true })
    const view2 = renderPage()
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /View Emergency Assistance/i })).toBeInTheDocument()
    })
    view2.unmount()

    spy.mockRejectedValueOnce(new Error('Service Unavailable'))
    renderPage()
    await waitFor(() => {
      expect(
        screen.getByText(/Verified emergency helplines load live from SafeConnect’s backend service\./i)
      ).toBeInTheDocument()
    })
  })

  it('TC-HIW-11: Emergency Helplines aborts fetch cleanly when unmounted before completion', async () => {
    let resolveFn
    let capturedSignal
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockImplementation((signal) => {
      capturedSignal = signal
      return new Promise((resolve) => {
        resolveFn = resolve
      })
    })

    const { unmount } = renderPage()
    expect(capturedSignal.aborted).toBe(false)

    unmount()
    expect(capturedSignal.aborted).toBe(true)

    await act(async () => {
      resolveFn([])
    })
  })

  it('TC-HIW-12: FAQ accordion expands first item by default and toggles items on click', async () => {
    renderPage()

    const firstBtn = screen.getByRole('button', { name: 'Do I need to register to use SafeConnect?' })
    const sixthBtn = screen.getByRole('button', { name: 'Can I post anonymously in SakhiCircle?' })

    expect(firstBtn).toHaveAttribute('aria-expanded', 'true')
    expect(sixthBtn).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(sixthBtn)
    expect(sixthBtn).toHaveAttribute('aria-expanded', 'true')
    expect(firstBtn).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.getByText(
        /Create Post composer includes an option to publish posts or questions anonymously/i
      )
    ).toBeInTheDocument()

    fireEvent.click(sixthBtn)
    expect(sixthBtn).toHaveAttribute('aria-expanded', 'false')

    await act(async () => {})
  })

  it('TC-HIW-13: Clicking Navbar How It Works on desktop and mobile navigates to /how-it-works', async () => {
    renderNavFlow(['/'])

    // Desktop Navbar click
    const initialDesktopHow = document.querySelector('header nav a[href="/how-it-works"]')
    expect(initialDesktopHow).toBeInTheDocument()
    fireEvent.click(initialDesktopHow)

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Your Safety Journey Starts Here' })
      ).toBeInTheDocument()
    })
    const activeDesktopHow = document.querySelector('header nav a[href="/how-it-works"]')
    expect(activeDesktopHow).toHaveAttribute('aria-current', 'page')

    // Mobile drawer click from Home
    fireEvent.click(document.querySelector('header nav a[href="/"]'))
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: /Your Safety Matters\./i })
      ).toBeInTheDocument()
    })

    const menuBtn = screen.getByRole('button', { name: 'Toggle navigation menu' })
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menuBtn)
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true')

    const drawerLinks = document.querySelectorAll('header a[href="/how-it-works"]')
    fireEvent.click(drawerLinks[drawerLinks.length - 1])

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Your Safety Journey Starts Here' })
      ).toBeInTheDocument()
    })
    expect(
      screen.getByRole('button', { name: 'Toggle navigation menu' })
    ).toHaveAttribute('aria-expanded', 'false')

    // Logged-out SakhiCircle nav link points to /login cleanly
    const sakhiNavLink = document.querySelector('header nav a[href="/login"]')
    expect(sakhiNavLink).toBeInTheDocument()

    await act(async () => {})
  })

  it('TC-HIW-14: Responsive desktop connector and mobile/tablet grid classes are rendered cleanly', async () => {
    const { container } = renderPage()

    expect(container.querySelector('.lg\\:grid-cols-12')).toBeInTheDocument()
    expect(container.querySelector('.md\\:grid-cols-2.lg\\:grid-cols-4')).toBeInTheDocument()
    expect(container.querySelector('.overflow-x-clip')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    await act(async () => {})
  })
})
