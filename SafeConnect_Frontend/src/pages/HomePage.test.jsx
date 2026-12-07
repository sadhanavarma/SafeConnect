import { MemoryRouter } from 'react-router-dom'
import { act, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import HeroSection from '../components/HeroSection.jsx'
import FeatureCards from '../components/FeatureCards.jsx'
import StatsSection from '../components/StatsSection.jsx'
import LearningPreviewSection from '../components/LearningPreviewSection.jsx'
import SupportPreviewSection from '../components/SupportPreviewSection.jsx'
import AboutHowItWorksSection from '../components/AboutHowItWorksSection.jsx'
import BottomBanner from '../components/BottomBanner.jsx'
import HomePage from './HomePage.jsx'
import * as homeService from '../services/homeService'
import { INITIAL_PLATFORM_STATS } from '../data/homeData'

function renderWithProviders(ui, initialEntries = ['/']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </AppProvider>
  )
}

describe('Module 1 - Home Page Components & Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('TC-HM-06: HeroSection renders heading, description, right-side hero image, CTAs, and no How We Help card', () => {
    renderWithProviders(<HeroSection />)

    expect(
      screen.getByRole('heading', { level: 1, name: /Your Safety Matters\./i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Your Voice Matters\./i)).toBeInTheDocument()
    expect(
      screen.getByText(/dedicated digital safety and student support platform/i)
    ).toBeInTheDocument()

    const heroImg = screen.getByAltText(
      /Three confident Indian students and young women standing together/i
    )
    expect(heroImg).toHaveAttribute('src', '/images/hero-girls-safety.jpg')

    expect(screen.getByRole('link', { name: /Get Help Now/i })).toHaveAttribute('href', '/get-help')
    expect(screen.getByRole('link', { name: /Explore Safety Learning/i })).toHaveAttribute(
      'href',
      '/learning'
    )
    expect(screen.queryByText(/HOW WE HELP/i)).not.toBeInTheDocument()
  })

  it('TC-HM-07: FeatureCards renders all 5 core platform cards with valid routes', () => {
    renderWithProviders(<FeatureCards />)

    const expected = [
      ['Get Help', '/get-help'],
      ['Safety Learning', '/learning'],
      ['Complaint Draft Generator', '/complaint-draft'],
      ['Support Directory', '/support'],
      ['Digital Safety Resources', '/learning'],
    ]

    for (const [title, href] of expected) {
      const heading = screen.getByRole('heading', { level: 2, name: title })
      expect(heading.closest('a')).toHaveAttribute('href', href)
    }
  })

  it('TC-HM-08: StatsSection renders live counts and sync message when backend succeeds', async () => {
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: [
        { key: 'registeredUsers', label: 'Registered Users', value: 12, iconName: 'Users' },
        { key: 'partnerNgos', label: 'Partner NGOs', value: 4, iconName: 'Handshake' },
        { key: 'issuesReported', label: 'Issues Reported', value: 3, iconName: 'FileCheck2' },
        { key: 'casesResolved', label: 'Cases Resolved', value: 0, iconName: 'ShieldCheck' },
      ],
      source: 'api',
      unavailable: false,
    })

    renderWithProviders(<StatsSection />)

    await waitFor(() => {
      expect(screen.getByText('12')).toBeInTheDocument()
    })
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('Live counts synchronized from SafeConnect database.')).toBeInTheDocument()
  })

  it('TC-HM-09: StatsSection renders fallback note when backend stats are unavailable', async () => {
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: INITIAL_PLATFORM_STATS,
      source: 'default',
      unavailable: true,
    })

    renderWithProviders(<StatsSection />)

    await waitFor(() => {
      expect(
        screen.getByText('Live backend metrics unavailable — displaying initial database count (0).')
      ).toBeInTheDocument()
    })
    expect(screen.getAllByText('0')).toHaveLength(4)
  })

  it('TC-HM-10: LearningPreviewSection renders all 3 audience categories and audience query links', () => {
    renderWithProviders(<LearningPreviewSection />)

    expect(screen.getByRole('link', { name: /View All Learning/i })).toHaveAttribute(
      'href',
      '/learning'
    )
    expect(
      screen.getByRole('heading', { level: 3, name: 'School Students' }).closest('a')
    ).toHaveAttribute('href', '/learning?audience=school')
    expect(
      screen.getByRole('heading', { level: 3, name: 'College Students' }).closest('a')
    ).toHaveAttribute('href', '/learning?audience=college')
    expect(
      screen.getByRole('heading', { level: 3, name: 'Working Professionals' }).closest('a')
    ).toHaveAttribute('href', '/learning?audience=professional')
  })

  it('TC-HM-11: SupportPreviewSection renders published NGOs, empty state, and unavailable state cleanly', async () => {
    const spy = vi.spyOn(homeService, 'fetchSupportPreview')

    spy.mockResolvedValueOnce({
      items: [
        {
          id: 101,
          name: 'Sakhi Help Trust',
          category: 'Legal Support',
          focus: 'Cyber & workplace harassment',
          location: 'New Delhi',
          contactPhone: '+91 98765 43210',
          officialWebsite: 'https://sakhi.example.org',
        },
      ],
      unavailable: false,
    })

    const { unmount } = renderWithProviders(<SupportPreviewSection />)
    await waitFor(() => {
      expect(screen.getByText('Sakhi Help Trust')).toBeInTheDocument()
    })
    const telLink = screen.getByRole('link', { name: /\+91 98765 43210/i })
    expect(telLink).toHaveAttribute('href', 'tel:+919876543210')
    expect(screen.getByRole('link', { name: /Website/i })).toHaveAttribute(
      'href',
      'https://sakhi.example.org'
    )
    unmount()

    spy.mockResolvedValueOnce({ items: [], unavailable: false })
    const emptyView = renderWithProviders(<SupportPreviewSection />)
    await waitFor(() => {
      expect(screen.getByText('No Published NGOs Listed Yet')).toBeInTheDocument()
    })
    emptyView.unmount()

    spy.mockResolvedValueOnce({ items: [], unavailable: true })
    renderWithProviders(<SupportPreviewSection />)
    await waitFor(() => {
      expect(screen.getByText('Support Directory Temporarily Unavailable')).toBeInTheDocument()
    })
  })

  it('TC-HM-12: AboutHowItWorksSection renders #about and #how-it-works sections with all 3 steps', () => {
    const { container } = renderWithProviders(<AboutHowItWorksSection />)

    expect(container.querySelector('#about')).toBeInTheDocument()
    expect(container.querySelector('#how-it-works')).toBeInTheDocument()
    expect(screen.getByText('Learn & Prevent')).toBeInTheDocument()
    expect(screen.getByText('Respond Safely')).toBeInTheDocument()
    expect(screen.getByText('Prepare & Connect')).toBeInTheDocument()
  })

  it('TC-HM-13: BottomBanner renders headline and Get Help CTA route', () => {
    renderWithProviders(<BottomBanner />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Together, We Can Build a Safer Digital World\./i,
      })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Get Help$/i })).toHaveAttribute('href', '/get-help')
  })

  it('TC-HM-14: HomePage integrates Navbar, all sections, Footer, and handles hash/non-hash scroll', async () => {
    vi.useFakeTimers()
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: INITIAL_PLATFORM_STATS,
      source: 'default',
      unavailable: false,
    })
    vi.spyOn(homeService, 'fetchSupportPreview').mockResolvedValue({
      items: [],
      unavailable: false,
    })

    const { unmount } = renderWithProviders(<HomePage />, ['/'])
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    expect(screen.getByRole('heading', { level: 1, name: /Your Safety Matters\./i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Explore Safety Learning/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Find the Right Support/i })).toBeInTheDocument()
    await act(async () => {})
    unmount()

    const scrollSpy = vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(() => {})
    renderWithProviders(<HomePage />, ['/#how-it-works'])
    await act(async () => {
      vi.advanceTimersByTime(100)
    })
    expect(scrollSpy).toHaveBeenCalled()
    vi.useRealTimers()
  })
})
