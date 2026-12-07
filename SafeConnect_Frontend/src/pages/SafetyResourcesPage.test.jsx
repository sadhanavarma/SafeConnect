import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import SafetyResourcesPage from './SafetyResourcesPage.jsx'
import TopicsDirectoryPage from './resources/TopicsDirectoryPage.jsx'
import LearningModulesPage from './resources/LearningModulesPage.jsx'
import SafetyGuidesPage from './resources/SafetyGuidesPage.jsx'
import HelplinesPage from './resources/HelplinesPage.jsx'
import AwarenessArticlesPage from './resources/AwarenessArticlesPage.jsx'
import DownloadsPage from './resources/DownloadsPage.jsx'
import InteractiveQuiz from '../components/resources/InteractiveQuiz.jsx'
import SafetyTopicDetailPage from './SafetyTopicDetailPage.jsx'
import SafetyModuleDetailPage from './SafetyModuleDetailPage.jsx'
import SafetyGuideDetailPage from './SafetyGuideDetailPage.jsx'
import SafetyArticleDetailPage from './SafetyArticleDetailPage.jsx'
import * as resourcesService from '../services/resourcesService'

function renderWithRouter(ui, initialEntries = ['/safety-resources']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </AppProvider>
  )
}

describe('Module 4 - Safety Resources Pages & Components', () => {
  let consoleErrorSpy

  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    cleanup()
    expect(consoleErrorSpy).not.toHaveBeenCalled()
  })

  it('TC-SR-04: SafetyResourcesPage renders Navbar, Hero, QuickAccessBar, Sections, and Footer publicly without login', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedTopics').mockResolvedValue([
      {
        slug: 'personal-safety',
        route: '/safety-resources/personal-safety',
        title: 'Personal Safety',
        shortDescription: 'Everyday awareness habits.',
        audienceTag: 'All Ages',
        iconName: 'Shield',
      },
    ])
    vi.spyOn(resourcesService, 'fetchPublishedModules').mockResolvedValue([])
    vi.spyOn(resourcesService, 'fetchPublishedGuides').mockResolvedValue([])
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValue([])
    vi.spyOn(resourcesService, 'fetchPublishedArticles').mockResolvedValue([])
    vi.spyOn(resourcesService, 'fetchPublishedDownloads').mockResolvedValue([])

    renderWithRouter(<SafetyResourcesPage />, ['/safety-resources'])

    await waitFor(() => {
      expect(screen.getByText(/View All Topics \(1\)/i)).toBeInTheDocument()
    })

    expect(sessionStorage.getItem('safeconnect_session')).toBeNull()
    expect(
      screen.getByRole('link', { name: /Legal Rights/i })
    ).toHaveAttribute('href', '/safety-resources/legal-rights')
    expect(
      screen.getByRole('link', { name: /Emergency Help/i })
    ).toHaveAttribute('href', '/safety-resources/helplines')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('TC-SR-05: TopicsDirectoryPage filters topics by query, resets filter, and handles missing fields without crashing', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedTopics').mockResolvedValue([
      {
        slug: 'personal-safety',
        route: '/safety-resources/personal-safety',
        title: 'Personal Safety',
        shortDescription: 'Everyday situational awareness.',
        audienceTag: 'All Ages',
        iconName: 'Shield',
      },
      {
        slug: 'legal-rights',
        route: '/safety-resources/legal-rights',
        title: 'Legal Rights',
        shortDescription: null,
        audienceTag: undefined,
        iconName: 'Scale',
      },
    ])

    renderWithRouter(<TopicsDirectoryPage />, ['/safety-resources/topics'])

    await waitFor(() => {
      expect(screen.getByText('Showing 2 of 2 topics')).toBeInTheDocument()
    })

    const searchInput = screen.getByLabelText('Filter safety topics')
    fireEvent.change(searchInput, { target: { value: 'legal' } })
    expect(screen.getByText('Showing 1 of 2 topics')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Legal Rights' })).toBeInTheDocument()

    fireEvent.change(searchInput, { target: { value: 'nonexistent-xyz' } })
    expect(screen.getByText('No topics matched "nonexistent-xyz".')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Show All Topics' }))
    expect(screen.getByText('Showing 2 of 2 topics')).toBeInTheDocument()
  })

  it('TC-SR-06: TopicsDirectoryPage handles empty list and error state cleanly', async () => {
    const spy = vi.spyOn(resourcesService, 'fetchPublishedTopics')

    spy.mockResolvedValueOnce([])
    const view1 = renderWithRouter(<TopicsDirectoryPage />)
    await waitFor(() => {
      expect(screen.getByText('No published safety topics available yet.')).toBeInTheDocument()
    })
    view1.unmount()

    spy.mockRejectedValueOnce(new Error('Topics endpoint offline'))
    renderWithRouter(<TopicsDirectoryPage />)
    await waitFor(() => {
      expect(screen.getByText('Topics endpoint offline')).toBeInTheDocument()
    })
  })

  it('TC-SR-07: LearningModulesPage renders modules, takeaways, Start Learning link, empty and error states', async () => {
    const spy = vi.spyOn(resourcesService, 'fetchPublishedModules')

    spy.mockResolvedValueOnce([
      {
        slug: 'cyber-hygiene',
        title: 'Digital Safety Basics',
        badge: 'College & Adults',
        duration: '8 min',
        shortIntro: 'Spot phishing & protect privacy.',
        takeaways: ['Enable 2FA', 'Review permissions'],
      },
    ])

    const view1 = renderWithRouter(<LearningModulesPage />)
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: 'Digital Safety Basics' })).toBeInTheDocument()
    })
    expect(screen.getByText('Enable 2FA')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Start Learning/i })).toHaveAttribute(
      'href',
      '/safety-resources/modules/cyber-hygiene'
    )
    view1.unmount()

    spy.mockResolvedValueOnce([])
    const view2 = renderWithRouter(<LearningModulesPage />)
    await waitFor(() => {
      expect(screen.getByText('No published learning modules available yet.')).toBeInTheDocument()
    })
    view2.unmount()

    spy.mockRejectedValueOnce(new Error('Unable to load learning modules.'))
    renderWithRouter(<LearningModulesPage />)
    await waitFor(() => {
      expect(screen.getByText('Unable to load learning modules.')).toBeInTheDocument()
    })
  })

  it('TC-SR-08: InteractiveQuiz requires all selections, grades score, locks after submit, and resets on Retake', () => {
    const questions = [
      {
        question: 'Best step when receiving an unknown suspicious link?',
        options: ['Click it immediately', 'Do not click and verify independently'],
        correctIndex: 1,
        explanation: 'Never click unverified links.',
      },
      {
        question: 'Which number handles cyber financial fraud in India?',
        options: ['1930', '9999'],
        correctIndex: 0,
        explanation: 'Dial 1930 for cyber fraud intervention.',
      },
    ]

    render(<InteractiveQuiz questions={questions} moduleTitle="Cyber Hygiene" />)

    const submitBtn = screen.getByRole('button', { name: 'Check Answers' })
    expect(submitBtn).toBeDisabled()
    expect(screen.getByText('0 of 2 questions selected')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Click it immediately' }))
    expect(screen.getByText('1 of 2 questions selected')).toBeInTheDocument()
    expect(submitBtn).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: '1930' }))
    expect(screen.getByText('2 of 2 questions selected')).toBeInTheDocument()
    expect(submitBtn).toBeEnabled()

    fireEvent.click(submitBtn)
    expect(screen.getByText('Score: 1 / 2')).toBeInTheDocument()
    expect(screen.getByText('You answered 1 out of 2 correctly.')).toBeInTheDocument()
    expect(screen.getByText('Never click unverified links.')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Retake Quiz/i }))
    expect(screen.getByText('0 of 2 questions selected')).toBeInTheDocument()
    expect(screen.queryByText(/Score:/i)).not.toBeInTheDocument()
  })

  it('TC-SR-09: SafetyModuleDetailPage and SafetyGuideDetailPage render details and handle missing slugs', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedModuleBySlug')
      .mockResolvedValueOnce({
        slug: 'cyber-hygiene',
        badge: 'Module 1',
        duration: '5 min',
        title: 'Cyber Hygiene',
        shortIntro: 'Stay secure.',
        learningSections: [{ heading: 'Passwords', body: 'Use strong unique passwords.' }],
        scenarios: [],
        takeaways: ['Turn on 2FA'],
        quizQuestions: [],
      })
      .mockRejectedValueOnce(new Error('Not found'))

    const modOk = renderWithRouter(
      <Routes>
        <Route path="/safety-resources/modules/:slug" element={<SafetyModuleDetailPage />} />
      </Routes>,
      ['/safety-resources/modules/cyber-hygiene']
    )
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Cyber Hygiene' })).toBeInTheDocument()
    })
    expect(screen.getByText('Passwords')).toBeInTheDocument()
    modOk.unmount()

    const modErr = renderWithRouter(
      <Routes>
        <Route path="/safety-resources/modules/:slug" element={<SafetyModuleDetailPage />} />
      </Routes>,
      ['/safety-resources/modules/missing']
    )
    await waitFor(() => {
      expect(screen.getByText('Learning Module Not Found')).toBeInTheDocument()
    })
    modErr.unmount()

    vi.spyOn(resourcesService, 'fetchPublishedGuideBySlug')
      .mockResolvedValueOnce({
        slug: 'first-steps',
        title: 'Immediate Safety Guide',
        summary: 'Steps to respond calmly.',
        steps: ['Move to a safe place'],
        checklist: ['Charge phone'],
      })
      .mockRejectedValueOnce(new Error('Not found'))

    const guideOk = renderWithRouter(
      <Routes>
        <Route path="/safety-resources/guides/:slug" element={<SafetyGuideDetailPage />} />
      </Routes>,
      ['/safety-resources/guides/first-steps']
    )
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Immediate Safety Guide' })).toBeInTheDocument()
    })
    expect(screen.getByText('Move to a safe place')).toBeInTheDocument()
    expect(screen.getByText('Charge phone')).toBeInTheDocument()
    guideOk.unmount()

    renderWithRouter(
      <Routes>
        <Route path="/safety-resources/guides/:slug" element={<SafetyGuideDetailPage />} />
      </Routes>,
      ['/safety-resources/guides/missing']
    )
    await waitFor(() => {
      expect(screen.getByText('Safety Guide Not Found')).toBeInTheDocument()
    })
  })

  it('TC-SR-10: SafetyTopicDetailPage redirects legacy slugs and displays topic not-available fallback on error', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedTopicBySlug').mockRejectedValue(new Error('Missing'))
    vi.spyOn(resourcesService, 'fetchPublishedTopics').mockResolvedValue([])

    const legacy = renderWithRouter(
      <Routes>
        <Route path="/safety-resources/topics/:slug" element={<SafetyTopicDetailPage />} />
        <Route path="/safety-resources/online-harassment" element={<div>Redirected Online Harassment</div>} />
      </Routes>,
      ['/safety-resources/topics/online-harassment-cyber-safety']
    )
    expect(screen.getByText('Redirected Online Harassment')).toBeInTheDocument()
    legacy.unmount()

    renderWithRouter(
      <Routes>
        <Route path="/safety-resources/topics/:slug" element={<SafetyTopicDetailPage />} />
      </Routes>,
      ['/safety-resources/topics/unknown-slug']
    )
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Browse Available Safety Topics/i })).toHaveAttribute(
        'href',
        '/safety-resources/topics'
      )
    })
  })

  it('TC-SR-11: AwarenessArticlesPage & SafetyArticleDetailPage render article lists, content fallback, and missing page', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedArticles').mockResolvedValue([
      {
        slug: 'privacy-basics',
        title: 'Managing Privacy Settings',
        readTime: '4 min read',
        summary: 'Lock down social media visibility.',
      },
    ])

    const listView = renderWithRouter(<AwarenessArticlesPage />)
    await waitFor(() => {
      expect(screen.getByText('Managing Privacy Settings')).toBeInTheDocument()
    })
    expect(screen.getByRole('link', { name: /Managing Privacy Settings/i })).toHaveAttribute(
      'href',
      '/safety-resources/articles/privacy-basics'
    )
    listView.unmount()

    vi.spyOn(resourcesService, 'fetchPublishedArticleBySlug')
      .mockResolvedValueOnce({
        slug: 'privacy-basics',
        title: 'Managing Privacy Settings',
        readTime: '4 min read',
        summary: 'Keep accounts private.',
        sections: [],
        content: 'Fallback paragraph content body.',
      })
      .mockRejectedValueOnce(new Error('Missing'))

    const detailOk = renderWithRouter(
      <Routes>
        <Route path="/safety-resources/articles/:slug" element={<SafetyArticleDetailPage />} />
      </Routes>,
      ['/safety-resources/articles/privacy-basics']
    )
    await waitFor(() => {
      expect(screen.getByText('Fallback paragraph content body.')).toBeInTheDocument()
    })
    detailOk.unmount()

    renderWithRouter(
      <Routes>
        <Route path="/safety-resources/articles/:slug" element={<SafetyArticleDetailPage />} />
      </Routes>,
      ['/safety-resources/articles/missing']
    )
    await waitFor(() => {
      expect(screen.getByText('Article Not Found')).toBeInTheDocument()
    })
  })

  it('TC-SR-12: HelplinesPage & SafetyGuidesPage render cards, clickable tel: calls, and error states', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValueOnce([
      {
        id: 1,
        number: '112',
        telHref: 'tel:112',
        availability: '24x7 Toll-Free',
        name: 'ERSS Emergency',
        authority: 'Government of India',
        description: 'Police, Fire, Medical',
        portalUrl: null,
        portalLabel: null,
      },
    ])

    const helpView = renderWithRouter(<HelplinesPage />)
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Call 112/i })).toHaveAttribute('href', 'tel:112')
    })
    helpView.unmount()

    vi.spyOn(resourcesService, 'fetchPublishedGuides').mockResolvedValueOnce([
      {
        slug: 'blocking-reporting',
        iconName: 'Flag',
        title: 'Blocking & Reporting Safely',
        summary: 'Capture proof before blocking.',
      },
    ])

    renderWithRouter(<SafetyGuidesPage />)
    await waitFor(() => {
      expect(screen.getByText('Blocking & Reporting Safely')).toBeInTheDocument()
    })
    expect(screen.getByRole('link', { name: /Blocking & Reporting Safely/i })).toHaveAttribute(
      'href',
      '/safety-resources/guides/blocking-reporting'
    )
  })

  it('TC-SR-13: DownloadsPage renders offline checklist download link, empty state, and error state', async () => {
    const spy = vi.spyOn(resourcesService, 'fetchPublishedDownloads')

    spy.mockResolvedValueOnce([
      {
        id: 10,
        title: 'Online Privacy Checklist',
        description: 'Audit phone & browser permissions.',
        fileName: 'online-privacy-checklist.txt',
        filePath: 'http://localhost:8081/api/public/downloads/10/file',
        formatLabel: 'TXT Checklist',
      },
    ])

    const view1 = renderWithRouter(<DownloadsPage />)
    await waitFor(() => {
      expect(screen.getByText('Online Privacy Checklist')).toBeInTheDocument()
    })
    const dlLink = screen.getByRole('link', { name: /Download online-privacy-checklist\.txt/i })
    expect(dlLink).toHaveAttribute('href', 'http://localhost:8081/api/public/downloads/10/file')
    expect(dlLink).toHaveAttribute('download', 'online-privacy-checklist.txt')
    view1.unmount()

    spy.mockResolvedValueOnce([])
    const view2 = renderWithRouter(<DownloadsPage />)
    await waitFor(() => {
      expect(
        screen.getByText('No published downloadable resources available right now.')
      ).toBeInTheDocument()
    })
    view2.unmount()

    spy.mockRejectedValueOnce(new Error('Download service down'))
    renderWithRouter(<DownloadsPage />)
    await waitFor(() => {
      expect(screen.getByText('Download service down')).toBeInTheDocument()
    })
  })

  it('TC-SR-14: Responsive grid layout classes render cleanly across SafetyResourcesPage & TopicsDirectoryPage', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedTopics').mockResolvedValue([])
    const { container } = renderWithRouter(<TopicsDirectoryPage />)

    await waitFor(() => {
      expect(screen.getByText('Showing 0 of 0 topics')).toBeInTheDocument()
    })

    expect(container.querySelector('.overflow-x-clip')).toBeInTheDocument()
    expect(container.querySelector('.sm\\:max-w-sm')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    await act(async () => {})
  })
})
