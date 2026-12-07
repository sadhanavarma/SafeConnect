import fs from 'node:fs'
import path from 'node:path'
import { MemoryRouter } from 'react-router-dom'
import { act, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import AboutHero from '../components/about/AboutHero.jsx'
import MissionVisionSection from '../components/about/MissionVisionSection.jsx'
import WhySafeConnectSection from '../components/about/WhySafeConnectSection.jsx'
import CoreValuesSection from '../components/about/CoreValuesSection.jsx'
import QuoteSection from '../components/about/QuoteSection.jsx'
import AboutStatsStrip from '../components/about/AboutStatsStrip.jsx'
import AboutPage from './AboutPage.jsx'
import * as homeService from '../services/homeService'
import { INITIAL_PLATFORM_STATS } from '../data/homeData'

function renderWithProviders(ui, initialEntries = ['/about']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </AppProvider>
  )
}

describe('Module 2 - About Us Page & Components', () => {
  let consoleErrorSpy

  beforeEach(() => {
    vi.clearAllMocks()
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    expect(consoleErrorSpy).not.toHaveBeenCalled()
  })

  it('TC-AB-02: AboutHero renders heading, badge, description, captions, and hero banner images', () => {
    const { container } = renderWithProviders(<AboutHero />)

    expect(screen.getByText('ABOUT US')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /Together for a Safer Tomorrow/i })
    ).toBeInTheDocument()
    expect(
      screen.getByText(/SafeConnect is a digital safety and student support platform/i)
    ).toBeInTheDocument()

    const imgs = container.querySelectorAll('img[src="/images/about-hero-banner.jpg"]')
    expect(imgs).toHaveLength(2)

    const mobileImg = screen.getByAltText(/Confident young Indian woman in purple jacket/i)
    expect(mobileImg).toHaveAttribute('src', '/images/about-hero-banner.jpg')
    expect(mobileImg.closest('.lg\\:hidden')).toBeInTheDocument()
    expect(container.querySelector('.hidden.lg\\:block')).toBeInTheDocument()
    expect(screen.getAllByText(/Safe Digital Spaces/i)).toHaveLength(2)
  })

  it('TC-AB-03: MissionVisionSection renders Our Mission and Our Vision cards completely', () => {
    renderWithProviders(<MissionVisionSection />)

    expect(screen.getByRole('heading', { level: 2, name: 'Our Mission' })).toBeInTheDocument()
    expect(
      screen.getByText(/To create safer digital experiences by helping people understand online risks/i)
    ).toBeInTheDocument()

    expect(screen.getByRole('heading', { level: 2, name: 'Our Vision' })).toBeInTheDocument()
    expect(
      screen.getByText(/A future where every student and professional can use digital platforms confidently/i)
    ).toBeInTheDocument()
  })

  it('TC-AB-04: WhySafeConnectSection renders heading, body content, and safety tagline', () => {
    const { container } = renderWithProviders(<WhySafeConnectSection />)

    expect(
      screen.getByRole('heading', { level: 2, name: /Why SafeConnect\?/i })
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Online problems can be confusing and stressful/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Because everyone deserves to feel safe online\./i)
    ).toBeInTheDocument()
    expect(container.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('TC-AB-05: CoreValuesSection renders all 6 core values from aboutData.js', () => {
    renderWithProviders(<CoreValuesSection />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Our Core Values' })
    ).toBeInTheDocument()

    const expectedValues = [
      ['Safety First', 'Promoting safer digital habits.'],
      ['Empowerment', 'Helping users make informed decisions.'],
      ['Trust & Transparency', 'Providing clear and reliable guidance.'],
      ['Inclusivity', 'Supporting different age groups.'],
      ['Awareness', 'Building digital safety knowledge.'],
      ['Privacy', 'Respecting personal information.'],
    ]

    for (const [title, desc] of expectedValues) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
      expect(screen.getByText(desc)).toBeInTheDocument()
    }
  })

  it('TC-AB-07: QuoteSection renders quote, unity illustration, and Stronger Together pill', () => {
    renderWithProviders(<QuoteSection />)

    expect(
      screen.getByText(/Your safety is not a privilege, it's your right\./i)
    ).toBeInTheDocument()
    const img = screen.getByAltText(/Four women standing together shoulder-to-shoulder/i)
    expect(img).toHaveAttribute('src', '/images/about-unity-quote.jpg')
    expect(screen.getByText(/Stronger Together/i)).toBeInTheDocument()
  })

  it('TC-AB-08: AboutStatsStrip renders synchronized stats when backend returns data', async () => {
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: [
        { key: 'registeredUsers', label: 'Registered Users', value: 18, iconName: 'Users' },
        { key: 'partnerNgos', label: 'Partner NGOs', value: 5, iconName: 'Handshake' },
        { key: 'issuesReported', label: 'Issues Reported', value: 2, iconName: 'FileCheck2' },
        { key: 'casesResolved', label: 'Cases Resolved', value: 1, iconName: 'ShieldCheck' },
      ],
      source: 'api',
      unavailable: false,
    })

    renderWithProviders(<AboutStatsStrip />)

    await waitFor(() => {
      expect(screen.getByText('18')).toBeInTheDocument()
    })
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.queryByText('Awaiting live database metrics')).not.toBeInTheDocument()
  })

  it('TC-AB-09: AboutStatsStrip renders fallback zeros and unavailable note on API failure, plus icon fallback', async () => {
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: [
        ...INITIAL_PLATFORM_STATS.slice(0, 3),
        { key: 'casesResolved', label: 'Cases Resolved', value: 0, iconName: 'InvalidIcon' },
      ],
      source: 'default',
      unavailable: true,
    })

    renderWithProviders(<AboutStatsStrip />)

    await waitFor(() => {
      expect(screen.getByText('Awaiting live database metrics')).toBeInTheDocument()
    })
    expect(screen.getAllByText('0')).toHaveLength(4)
  })

  it('TC-AB-10: AboutStatsStrip aborts fetch cleanly when unmounted before resolution', async () => {
    let resolvePromise
    const pendingPromise = new Promise((resolve) => {
      resolvePromise = resolve
    })
    let receivedSignal
    vi.spyOn(homeService, 'fetchPlatformStats').mockImplementation((signal) => {
      receivedSignal = signal
      return pendingPromise
    })

    const { unmount } = renderWithProviders(<AboutStatsStrip />)
    expect(receivedSignal.aborted).toBe(false)

    unmount()
    expect(receivedSignal.aborted).toBe(true)

    await act(async () => {
      resolvePromise({ stats: INITIAL_PLATFORM_STATS, source: 'default', unavailable: true })
    })
  })

  it('TC-AB-11: AboutPage integrates Navbar (active About Us), all sections, Footer, and scrolls top', async () => {
    vi.spyOn(homeService, 'fetchPlatformStats').mockResolvedValue({
      stats: INITIAL_PLATFORM_STATS,
      source: 'api',
      unavailable: false,
    })

    renderWithProviders(<AboutPage />, ['/about'])

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    expect(
      screen.getByRole('heading', { level: 1, name: /Together for a Safer Tomorrow/i })
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Mission' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Why SafeConnect\?/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Core Values' })).toBeInTheDocument()
    expect(
      screen.getByText(/Your safety is not a privilege, it's your right\./i)
    ).toBeInTheDocument()

    const aboutNavLinks = screen.getAllByRole('link', { name: /About Us/i })
    const activeNavLink = aboutNavLinks.find((link) => link.getAttribute('aria-current') === 'page')
    expect(activeNavLink).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    await act(async () => {})
  })

  it('TC-AB-12: Required About Us public image assets exist on disk', () => {
    const publicDir = path.resolve(process.cwd(), 'public', 'images')
    const heroBanner = path.join(publicDir, 'about-hero-banner.jpg')
    const unityQuote = path.join(publicDir, 'about-unity-quote.jpg')

    expect(fs.existsSync(heroBanner)).toBe(true)
    expect(fs.statSync(heroBanner).size).toBeGreaterThan(0)
    expect(fs.existsSync(unityQuote)).toBe(true)
    expect(fs.statSync(unityQuote).size).toBeGreaterThan(0)
  })
})
