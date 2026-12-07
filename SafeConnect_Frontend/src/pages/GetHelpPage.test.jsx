import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import GetHelpLayout from '../components/gethelp/GetHelpLayout.jsx'
import GetHelpPage from './GetHelpPage.jsx'
import ComplaintDraftPage from './gethelp/ComplaintDraftPage.jsx'
import OfficialPortalsPage from './gethelp/OfficialPortalsPage.jsx'
import EmergencyAssistancePage from './gethelp/EmergencyAssistancePage.jsx'
import EvidenceGuidePage from './gethelp/EvidenceGuidePage.jsx'
import ProblemsDirectoryPage from './gethelp/ProblemsDirectoryPage.jsx'
import ProblemDetailPage from './gethelp/ProblemDetailPage.jsx'
import * as resourcesService from '../services/resourcesService'
import * as complaintPdf from '../utils/complaintPdf'

function renderWithRouter(ui, initialEntries = ['/get-help']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </AppProvider>
  )
}

describe('Module 5 - Get Help Pages, Layout & Public Services', () => {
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

  it('TC-GH-03: GetHelpPage renders Navbar, Hero, 4 triage pathways, 6 feature tools, live helpline tel: links, and Footer without login', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValue([
      {
        id: 1,
        name: 'National Emergency Helpline',
        number: '112',
        telHref: 'tel:112',
        description: '24x7 immediate emergency police, fire and medical dispatch.',
        category: 'Emergency',
      },
      {
        id: 2,
        name: 'National Cyber Crime Helpline',
        number: '1930',
        telHref: 'tel:1930',
        description: 'Report financial fraud and online cyber threats immediately.',
        category: 'Cyber Safety',
      },
      {
        id: 3,
        name: 'Women Helpline',
        number: '181',
        telHref: 'tel:181',
        description: 'Round-the-clock support for women in distress.',
        category: 'Women Safety',
      },
      {
        id: 4,
        name: 'CHILDLINE India',
        number: '1098',
        telHref: 'tel:1098',
        description: 'Emergency support for children.',
        category: 'Child Protection',
      },
      {
        id: 5,
        name: 'Extra Helpline',
        number: '14416',
        telHref: 'tel:14416',
        description: 'Mental health counseling.',
        category: 'Mental Health',
      },
    ])

    renderWithRouter(<GetHelpPage />, ['/get-help'])

    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /structured help when something feels wrong/i })
    ).toBeInTheDocument()

    // Immediate 4 triage pathway links
    expect(screen.getByRole('link', { name: /immediate danger\?/i })).toHaveAttribute(
      'href',
      '/get-help/emergency'
    )
    expect(screen.getByRole('link', { name: /documenting proof\?/i })).toHaveAttribute(
      'href',
      '/get-help/evidence-guide'
    )
    expect(screen.getByRole('link', { name: /ready to report\?/i })).toHaveAttribute(
      'href',
      '/complaint-draft'
    )
    expect(screen.getByRole('link', { name: /need ongoing care\?/i })).toHaveAttribute(
      'href',
      '/support'
    )

    // Six numbered Get Help tools
    expect(screen.getByRole('link', { name: /open draft builder/i })).toHaveAttribute(
      'href',
      '/complaint-draft'
    )
    expect(screen.getByRole('link', { name: /browse portals/i })).toHaveAttribute(
      'href',
      '/get-help/official-portals'
    )
    expect(screen.getByRole('link', { name: /get emergency contacts/i })).toHaveAttribute(
      'href',
      '/get-help/emergency'
    )
    expect(screen.getByRole('link', { name: /read evidence guide/i })).toHaveAttribute(
      'href',
      '/get-help/evidence-guide'
    )
    expect(screen.getByRole('link', { name: /explore problem guides/i })).toHaveAttribute(
      'href',
      '/get-help/problems'
    )
    expect(screen.getByRole('link', { name: /browse ngo directory/i })).toHaveAttribute(
      'href',
      '/support'
    )

    // Live helpline strip caps at 4 entries and renders clickable tel: links
    await waitFor(() => {
      const tel112 = screen
        .getAllByRole('link', { name: /112/i })
        .find((el) => el.getAttribute('href') === 'tel:112')
      expect(tel112).toBeDefined()
    })
    const tel1930 = screen
      .getAllByRole('link', { name: /1930/i })
      .find((el) => el.getAttribute('href') === 'tel:1930')
    expect(tel1930).toBeDefined()
    expect(screen.queryByRole('link', { name: /14416/i })).not.toBeInTheDocument()
    expect(screen.getByText(/important transparency note:/i)).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('TC-GH-04: GetHelpPage handles empty helplines and helpline API failure without crashing or logging errors', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockRejectedValue(
      new Error('Network down')
    )

    renderWithRouter(<GetHelpPage />, ['/get-help'])

    await waitFor(() => {
      expect(resourcesService.fetchPublishedHelplines).toHaveBeenCalled()
    })
    expect(
      screen.getByRole('heading', { name: /structured help when something feels wrong/i })
    ).toBeInTheDocument()
    expect(screen.queryByText(/verified 24x7 helplines/i)).not.toBeInTheDocument()
  })

  it('TC-GH-05: ComplaintDraftPage enforces required Step 2 fields and prevents skipping directly to Step 4 without validation', async () => {
    renderWithRouter(<ComplaintDraftPage />, ['/get-help/complaint-draft'])

    // Step 1 category guidance updates dynamically
    const categorySelect = screen.getByRole('combobox')
    fireEvent.change(categorySelect, { target: { value: 'Financial / UPI Cyber Fraud' } })
    expect(screen.getByText(/guidance for financial \/ upi cyber fraud/i)).toBeInTheDocument()
    expect(screen.getByText(/call 1930 immediately/i)).toBeInTheDocument()

    // Try jumping straight to Step 4 before completing Step 2 -> redirects to Step 2 with error
    fireEvent.click(screen.getByRole('button', { name: /4.*preview, edit & pdf/i }))
    expect(
      screen.getByText(/complete step 2 \(incident details\) before previewing your draft/i)
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /step 2: enter incident details/i })).toBeInTheDocument()

    // Test empty required submission directly on Step 2
    fireEvent.click(screen.getByRole('button', { name: /next step/i }))
    expect(
      screen.getByText(
        /please enter the incident date, involved platform\/person, and incident description before continuing/i
      )
    ).toBeInTheDocument()
  })

  it('TC-GH-06: ComplaintDraftPage completes full 4-step wizard, supports preview/edit, clipboard copy, PDF export, and Clear Form', async () => {
    const pdfSpy = vi
      .spyOn(complaintPdf, 'downloadComplaintDraftPdf')
      .mockImplementation(() => {})
    const writeTextMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    })

    renderWithRouter(<ComplaintDraftPage />, ['/get-help/complaint-draft'])

    // Step 1 optional contact info
    fireEvent.change(screen.getByPlaceholderText(/full name \(or leave blank\)/i), {
      target: { value: 'Ananya Rao' },
    })
    fireEvent.click(screen.getByRole('button', { name: /next step/i }))

    // Step 2 required fields
    const dateInput = document.querySelector('input[type="date"]')
    fireEvent.change(dateInput, { target: { value: '2026-10-15' } })
    fireEvent.change(screen.getByPlaceholderText(/https:\/\/instagram\.com/i), {
      target: { value: 'https://instagram.com/harasser_id' },
    })
    fireEvent.change(screen.getByPlaceholderText(/describe each event clearly/i), {
      target: { value: 'Sent repeated threatening direct messages over three nights.' },
    })
    fireEvent.click(screen.getByRole('button', { name: /next step/i }))

    // Step 3 evidence checkboxes & action requested
    expect(
      screen.getByRole('heading', { name: /step 3: document available evidence/i })
    ).toBeInTheDocument()
    const screenshotCheckbox = screen.getByRole('checkbox', {
      name: /uncropped screenshots showing sender username/i,
    })
    fireEvent.click(screenshotCheckbox)
    expect(screenshotCheckbox).toBeChecked()

    fireEvent.click(screen.getByRole('button', { name: /generate draft & preview/i }))

    // Step 4 preview & controls
    expect(
      screen.getByRole('heading', { name: /step 4: preview, edit & download pdf/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Ananya Rao/)).toBeInTheDocument()
    expect(screen.getByText(/https:\/\/instagram\.com\/harasser_id/)).toBeInTheDocument()

    // Edit mode & Refresh from Form
    fireEvent.click(screen.getByRole('button', { name: /^edit$/i }))
    const editableArea = screen.getByLabelText('Editable complaint draft text')
    fireEvent.change(editableArea, { target: { value: 'Custom edited complaint draft text' } })
    expect(editableArea.value).toBe('Custom edited complaint draft text')

    // Copy Draft
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /copy draft/i }))
    })
    expect(writeTextMock).toHaveBeenCalledWith('Custom edited complaint draft text')
    expect(screen.getByRole('button', { name: /copied!/i })).toBeInTheDocument()

    // Download PDF
    fireEvent.click(screen.getByRole('button', { name: /download pdf/i }))
    expect(pdfSpy).toHaveBeenCalledWith({
      category: 'Cyberbullying',
      draftText: 'Custom edited complaint draft text',
    })

    // Refresh from Form restores generated structure
    fireEvent.click(screen.getByRole('button', { name: /refresh from form/i }))
    expect(screen.getByText(/Subject: Formal Complaint Regarding Cyberbullying/)).toBeInTheDocument()

    // Go back to Step 1 and Clear Form
    fireEvent.click(screen.getByRole('button', { name: /category & basic info/i }))
    fireEvent.click(screen.getByRole('button', { name: /clear form/i }))
    expect(screen.getByPlaceholderText(/full name \(or leave blank\)/i).value).toBe('')
  })

  it('TC-GH-07: OfficialPortalsPage loads verified .gov.in portals grouped by category, links to /support NGOs, and filters by category and search', async () => {
    vi.spyOn(resourcesService, 'fetchOfficialPortals').mockResolvedValue([
      {
        id: 1,
        name: 'National Cyber Crime Reporting Portal',
        authority: 'Ministry of Home Affairs',
        category: 'Cybercrime',
        description: 'Report online harassment, cyberbullying, and financial fraud.',
        whenToUse: 'Use immediately after preserving screenshots and transaction IDs.',
        problemCategories: ['Cyberbullying', 'UPI Fraud'],
        officialUrl: 'https://cybercrime.gov.in',
      },
      {
        id: 2,
        name: 'SHe-Box Portal',
        authority: 'Ministry of Women & Child Development',
        category: 'Workplace Safety',
        description: 'File workplace sexual harassment complaints under the POSH Act.',
        whenToUse: 'Use for workplace complaints involving ICC/LCC.',
        problemCategories: ['Workplace POSH'],
        officialUrl: 'https://shebox.wcd.gov.in',
      },
    ])

    renderWithRouter(<OfficialPortalsPage />, ['/get-help/portals'])

    // Loading state skeleton appears before fetch resolves
    expect(document.querySelectorAll('.animate-pulse').length).toBeGreaterThan(0)

    await waitFor(() => {
      expect(screen.getByText('National Cyber Crime Reporting Portal')).toBeInTheDocument()
    })

    expect(screen.getByText('SHe-Box Portal')).toBeInTheDocument()
    expect(screen.getAllByText('Verified .gov.in')).toHaveLength(2)
    expect(screen.getByRole('link', { name: /go to ngo & support directory/i })).toHaveAttribute(
      'href',
      '/support'
    )

    // Filter by category button
    fireEvent.click(screen.getByRole('button', { name: 'Workplace Safety' }))
    expect(screen.getByText('SHe-Box Portal')).toBeInTheDocument()
    expect(screen.queryByText('National Cyber Crime Reporting Portal')).not.toBeInTheDocument()

    // Reset to All and search by keyword + zero match state
    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    const searchInput = screen.getByLabelText('Filter official portals')
    fireEvent.change(searchInput, { target: { value: 'UPI Fraud' } })
    expect(screen.getByText('National Cyber Crime Reporting Portal')).toBeInTheDocument()
    expect(screen.queryByText('SHe-Box Portal')).not.toBeInTheDocument()

    fireEvent.change(searchInput, { target: { value: 'zzzz-unknown-portal' } })
    expect(screen.getByText('No official portals matched your search filter.')).toBeInTheDocument()
  })

  it('TC-GH-08: OfficialPortalsPage displays error message when portal API request fails and empty state when API returns []', async () => {
    vi.spyOn(resourcesService, 'fetchOfficialPortals').mockRejectedValueOnce(
      new Error('Failed to fetch portals')
    )

    const { unmount } = renderWithRouter(<OfficialPortalsPage />, ['/get-help/portals'])

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch portals')).toBeInTheDocument()
    })
    unmount()

    vi.spyOn(resourcesService, 'fetchOfficialPortals').mockResolvedValueOnce([])
    renderWithRouter(<OfficialPortalsPage />, ['/get-help/portals'])

    await waitFor(() => {
      expect(screen.getByText('No official portals matched your search filter.')).toBeInTheDocument()
    })
  })

  it('TC-GH-09: EmergencyAssistancePage displays immediate safety checklist, urgent 112/1930 dispatch, categorized helplines, and API error fallback', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValueOnce([
      {
        id: 10,
        name: 'Emergency Response Support System',
        authority: 'Ministry of Home Affairs',
        number: '112',
        telHref: 'tel:112',
        description: 'All-in-one emergency police/medical response.',
        category: 'Emergency',
        availability: '24x7',
      },
      {
        id: 11,
        name: 'Cyber Fraud Helpline',
        authority: 'I4C / MHA',
        number: '1930',
        telHref: 'tel:1930',
        description: 'Freeze fraudulent UPI/bank transfers rapidly.',
        category: 'Cyber Safety',
        availability: '24x7',
      },
      {
        id: 12,
        name: 'NCW Helpline',
        authority: 'National Commission for Women',
        number: '7827170170',
        telHref: 'tel:7827170170',
        description: '24x7 helpline for women facing violence.',
        category: 'Women Safety',
        availability: '24x7',
      },
    ])

    const { unmount } = renderWithRouter(<EmergencyAssistancePage />, ['/get-help/emergency'])

    expect(
      screen.getByRole('heading', { name: /immediate safety steps & calling guidance/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/move immediately to a bright, populated space/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText('Emergency Response Support System')).toBeInTheDocument()
    })
    const call112Links = screen.getAllByRole('link', { name: 'Call 112' })
    expect(call112Links.length).toBeGreaterThanOrEqual(1)
    call112Links.forEach((link) => expect(link).toHaveAttribute('href', 'tel:112'))

    const call1930Links = screen.getAllByRole('link', { name: 'Call 1930' })
    expect(call1930Links.length).toBeGreaterThanOrEqual(1)
    call1930Links.forEach((link) => expect(link).toHaveAttribute('href', 'tel:1930'))
    expect(screen.getByRole('link', { name: 'Call 7827170170' })).toHaveAttribute(
      'href',
      'tel:7827170170'
    )
    expect(screen.getByRole('link', { name: /open ngo directory/i })).toHaveAttribute(
      'href',
      '/support'
    )
    unmount()

    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockRejectedValueOnce(
      new Error('Helplines service unavailable')
    )
    renderWithRouter(<EmergencyAssistancePage />, ['/get-help/emergency'])
    await waitFor(() => {
      expect(screen.getByText('Helplines service unavailable')).toBeInTheDocument()
    })
  })

  it('TC-GH-10: EvidenceGuidePage renders 6 evidence pillars, fetched steps with rejection fallback, and interactive checklist counter', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedGuideBySlug').mockResolvedValue({
      title: 'Preserve Digital Evidence',
      summary: 'Step-by-step collection guidance.',
      steps: ['Take full-screen captures showing URL bar.', 'Record transaction UTR codes.'],
    })
    vi.spyOn(resourcesService, 'fetchPublishedTopicBySlug').mockRejectedValue(
      new Error('Topic optional')
    )

    renderWithRouter(<EvidenceGuidePage />, ['/get-help/evidence-guide'])

    expect(screen.getByText('Capture Uncropped Screenshots')).toBeInTheDocument()
    expect(screen.getByText('Do Not Delete or Alter Originals')).toBeInTheDocument()
    expect(screen.getByText("Best Practices (Do's)")).toBeInTheDocument()
    expect(screen.getByText("Common Mistakes to Avoid (Don'ts)")).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText('Take full-screen captures showing URL bar.')).toBeInTheDocument()
    })

    // Interactive checklist counter updates when toggling checkboxes
    expect(screen.getByText('0 / 6 Ready')).toBeInTheDocument()
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    fireEvent.click(checkboxes[2])
    expect(screen.getByText('2 / 6 Ready')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /open complaint draft generator/i })).toHaveAttribute(
      'href',
      '/complaint-draft'
    )
  })

  it('TC-GH-11: ProblemsDirectoryPage filters problem guides by domain tab and search query, and renders error/empty states', async () => {
    vi.spyOn(resourcesService, 'fetchHelpProblems').mockResolvedValueOnce([
      {
        id: 1,
        slug: 'cyberbullying',
        title: 'Cyberbullying & Threats',
        shortSummary: 'Handle repeated online harassment safely.',
        categoryTag: 'Online Abuse',
        safetyDomain: 'Online Safety',
        iconName: 'MessageSquareWarning',
      },
      {
        id: 2,
        slug: 'stalking-safety',
        title: 'Physical Stalking Safety',
        shortSummary: 'Practical precautions for persistent following.',
        categoryTag: 'Personal Threat',
        safetyDomain: 'Personal Safety',
        iconName: 'Footprints',
      },
    ])

    const { unmount } = renderWithRouter(<ProblemsDirectoryPage />, ['/get-help/problems'])

    await waitFor(() => {
      expect(screen.getByText('Cyberbullying & Threats')).toBeInTheDocument()
    })
    expect(screen.getByText('Physical Stalking Safety')).toBeInTheDocument()

    // Filter by Personal Safety tab
    fireEvent.click(screen.getByRole('button', { name: 'Personal Safety' }))
    expect(screen.getByText('Physical Stalking Safety')).toBeInTheDocument()
    expect(screen.queryByText('Cyberbullying & Threats')).not.toBeInTheDocument()

    // Back to All + search query + zero results message
    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    const filterInput = screen.getByLabelText('Filter problem guides')
    fireEvent.change(filterInput, { target: { value: 'harassment' } })
    expect(screen.getByText('Cyberbullying & Threats')).toBeInTheDocument()
    expect(screen.queryByText('Physical Stalking Safety')).not.toBeInTheDocument()

    fireEvent.change(filterInput, { target: { value: 'nonexistent-topic' } })
    expect(screen.getByText('No problem guides matched your search filter.')).toBeInTheDocument()
    unmount()

    vi.spyOn(resourcesService, 'fetchHelpProblems').mockRejectedValueOnce(
      new Error('Directory unavailable')
    )
    renderWithRouter(<ProblemsDirectoryPage />, ['/get-help/problems'])
    await waitFor(() => {
      expect(screen.getByText('Directory unavailable')).toBeInTheDocument()
    })
  })

  it('TC-GH-12: ProblemDetailPage renders complete 6-section guide, assistance links, related guides, and handles missing slug gracefully', async () => {
    vi.spyOn(resourcesService, 'fetchHelpProblemBySlug').mockResolvedValueOnce({
      id: 1,
      slug: 'cyberbullying',
      title: 'Cyberbullying & Threats',
      shortSummary: 'Repeated hostility using social or messaging apps.',
      safetyDomain: 'Online Safety',
      categoryTag: 'Digital Safety',
      whatIsIt: 'Targeted online abuse designed to intimidate.',
      signsAndExamples: ['Repeated abusive messages', 'Impersonation accounts'],
      realLifeExamples: [
        {
          title: 'Campus Group Harassment',
          scenario: 'Morphed screenshots shared in group chats.',
          response: 'Capture uncropped proof and report to cybercrime.gov.in.',
        },
      ],
      whyHarmful: 'Can escalate into anxiety and privacy compromise.',
      stepsToTake: ['Preserve all uncropped chats', 'File report via 1930 or cybercrime.gov.in'],
      whereToSeekHelp: [
        { label: 'Emergency Police', detail: '24x7 rapid help', tel: '112' },
        { label: 'Cyber Crime Portal', detail: 'Online reporting', url: 'https://cybercrime.gov.in' },
        { label: 'Draft Statement', detail: 'Prepare PDF draft', to: '/get-help/complaint-draft' },
      ],
    })
    vi.spyOn(resourcesService, 'fetchHelpProblems').mockResolvedValue([
      { id: 1, slug: 'cyberbullying', title: 'Cyberbullying & Threats' },
      { id: 2, slug: 'online-blackmail', title: 'Online Blackmail', shortSummary: 'Stop extortion.' },
    ])

    const { unmount } = renderWithRouter(
      <Routes>
        <Route path="/get-help/problems/:slug" element={<ProblemDetailPage />} />
      </Routes>,
      ['/get-help/problems/cyberbullying']
    )

    await waitFor(() => {
      expect(screen.getByText('Targeted online abuse designed to intimidate.')).toBeInTheDocument()
    })
    expect(screen.getByText('Common Warning Signs')).toBeInTheDocument()
    expect(screen.getByText('Campus Group Harassment')).toBeInTheDocument()
    expect(screen.getByText('Why It Is Harmful')).toBeInTheDocument()
    expect(screen.getByText('Preserve all uncropped chats')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /call 112/i })).toHaveAttribute('href', 'tel:112')
    expect(screen.getByRole('link', { name: /visit official portal/i })).toHaveAttribute(
      'href',
      'https://cybercrime.gov.in'
    )
    expect(screen.getByRole('link', { name: /open resource/i })).toHaveAttribute(
      'href',
      '/get-help/complaint-draft'
    )
    expect(screen.getByText('Online Blackmail')).toBeInTheDocument()
    unmount()

    vi.spyOn(resourcesService, 'fetchHelpProblemBySlug').mockRejectedValueOnce(
      new Error('Not found')
    )
    renderWithRouter(
      <Routes>
        <Route path="/get-help/problems/:slug" element={<ProblemDetailPage />} />
      </Routes>,
      ['/get-help/problems/unknown-slug']
    )

    await waitFor(() => {
      expect(screen.getByText('Problem Guide Not Available')).toBeInTheDocument()
    })
    expect(screen.getByRole('link', { name: /browse all 8 guides/i })).toHaveAttribute(
      'href',
      '/get-help/problems'
    )
  })

  it('TC-GH-13: resourcesService Get Help loaders handle API success, non-array fallback, and rejection', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 1, name: 'Cyber Portal' }],
    })
    await expect(resourcesService.fetchOfficialPortals()).resolves.toEqual([
      { id: 1, name: 'Cyber Portal' },
    ])

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ invalid: true }),
    })
    await expect(resourcesService.fetchHelpProblems()).resolves.toEqual([])

    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({ message: 'Help problem guide not found.' }),
    })
    await expect(resourcesService.fetchHelpProblemBySlug('missing')).rejects.toThrow(
      'Help problem guide not found.'
    )
  })

  it('TC-GH-14: GetHelpLayout renders responsive header, breadcrumb navigation, back link, and privacy notice', () => {
    renderWithRouter(
      <GetHelpLayout
        badge="Priority Tool"
        title="Custom Help Tool"
        description="Step-by-step support section."
        breadcrumbLabel="Custom Tool"
      >
        <div>Tool body content</div>
      </GetHelpLayout>,
      ['/get-help/portals']
    )

    const breadcrumb = screen.getByLabelText('Breadcrumb')
    expect(within(breadcrumb).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(within(breadcrumb).getByRole('link', { name: 'Get Help' })).toHaveAttribute(
      'href',
      '/get-help'
    )
    expect(within(breadcrumb).getByText('Custom Tool')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /back to get help/i })).toHaveAttribute(
      'href',
      '/get-help'
    )
    expect(screen.getByText('Tool body content')).toBeInTheDocument()
    expect(screen.getByText(/important notice/i)).toBeInTheDocument()
  })
})
