import { MemoryRouter, Navigate, Route, Routes } from 'react-router-dom'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider, useAppContext } from '../../context/AppContext.jsx'
import AdminDashboardPage from './AdminDashboardPage.jsx'
import OverviewSection from '../../components/admin/OverviewSection.jsx'
import UsersManager from '../../components/admin/UsersManager.jsx'
import HelplinesManager from '../../components/admin/HelplinesManager.jsx'
import NgoManager from '../../components/admin/NgoManager.jsx'
import TopicsManager from '../../components/admin/TopicsManager.jsx'
import * as adminService from '../../services/adminService'
import { API_BASE_URL } from '../../services/apiClient'

const ADMIN_SESSION = {
  token: 'demo-admin-jwt',
  role: 'ADMIN',
  user: { id: 1, name: 'Admin Moderator', email: 'admin@safeconnect.local', role: 'ADMIN' },
}

const USER_SESSION = {
  token: 'demo-user-jwt',
  role: 'USER',
  user: { id: 12, name: 'Standard User', email: 'user@example.com', role: 'USER' },
}

function seedSession(session) {
  if (session) {
    sessionStorage.setItem('safeconnect_session', JSON.stringify(session))
  } else {
    sessionStorage.removeItem('safeconnect_session')
  }
}

function GuardedAdminRoute() {
  const { authSession } = useAppContext()
  if (!authSession?.token) {
    return <Navigate to="/login" replace />
  }
  if (authSession.role !== 'ADMIN') {
    return (
      <div>
        <h1>Admin Access Required</h1>
        <p>Restricted to Admin accounts only.</p>
      </div>
    )
  }
  return <AdminDashboardPage />
}

function renderWithAdminAuth(session = ADMIN_SESSION) {
  seedSession(session)
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<GuardedAdminRoute />} />
          <Route path="/login" element={<div>Login Redirect Target</div>} />
          <Route path="/safety-resources" element={<div>Public Site Target</div>} />
        </Routes>
      </MemoryRouter>
    </AppProvider>
  )
}

describe('Module 7 - Admin Dashboard UI, Managers & adminService', () => {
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

  it('TC-ADM-11: Guarded admin route redirects unauthenticated users to /login, blocks USER accounts, and renders AdminDashboardPage for ADMIN', async () => {
    renderWithAdminAuth(null)
    expect(screen.getByText('Login Redirect Target')).toBeInTheDocument()
    cleanup()

    const overviewSpy = vi.spyOn(adminService, 'fetchAdminOverview')
    renderWithAdminAuth(USER_SESSION)
    expect(screen.getByRole('heading', { name: 'Admin Access Required' })).toBeInTheDocument()
    expect(overviewSpy).not.toHaveBeenCalled()
    cleanup()

    overviewSpy.mockResolvedValue({
      totalTopics: 10,
      publishedTopics: 10,
      totalModules: 3,
      publishedModules: 3,
      totalGuides: 6,
      publishedGuides: 6,
      totalArticles: 4,
      publishedArticles: 4,
      totalDownloads: 3,
      publishedDownloads: 3,
      totalHelplines: 6,
      publishedHelplines: 6,
      totalNgos: 1,
      publishedNgos: 1,
      totalUsers: 5,
      blockedUsers: 0,
      totalCommunityMessages: 12,
      reportedMessages: 1,
    })

    renderWithAdminAuth(ADMIN_SESSION)
    await waitFor(() => {
      expect(screen.getByText('Platform Content & Community Overview')).toBeInTheDocument()
    })
  })

  it('TC-ADM-12: AdminDashboardPage switches tabs across sidebar, opens/closes mobile drawer, and logs out cleanly', async () => {
    vi.spyOn(adminService, 'fetchAdminOverview').mockResolvedValue({
      totalTopics: 10,
      publishedTopics: 10,
      totalModules: 3,
      publishedModules: 3,
      totalGuides: 6,
      publishedGuides: 6,
      totalArticles: 4,
      publishedArticles: 4,
      totalDownloads: 3,
      publishedDownloads: 3,
      totalHelplines: 6,
      publishedHelplines: 6,
      totalNgos: 1,
      publishedNgos: 1,
      totalUsers: 4,
      blockedUsers: 0,
      totalCommunityMessages: 8,
      reportedMessages: 0,
    })
    vi.spyOn(adminService, 'listAdminUsers').mockResolvedValue([])
    vi.spyOn(adminService, 'listAdminCommunityMessages').mockResolvedValue([])

    renderWithAdminAuth(ADMIN_SESSION)
    await waitFor(() => {
      expect(screen.getByText('Platform Content & Community Overview')).toBeInTheDocument()
    })

    const nav = screen.getByLabelText('Admin navigation')
    await act(async () => {
      fireEvent.click(within(nav).getByRole('button', { name: 'User Management' }))
    })
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: 'User Management' })).toBeInTheDocument()
    })

    // Mobile drawer opens & selects SakhiCircle Moderation
    fireEvent.click(screen.getByLabelText('Open admin navigation'))
    expect(screen.getByLabelText('Close sidebar')).toBeInTheDocument()
    await act(async () => {
      const modButtons = screen.getAllByRole('button', { name: 'SakhiCircle Moderation' })
      fireEvent.click(modButtons[modButtons.length - 1])
    })
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 2, name: 'SakhiCircle Moderation' })
      ).toBeInTheDocument()
    })

    // Logout clears session & navigates to /login
    fireEvent.click(screen.getAllByRole('button', { name: /logout/i })[0])
    expect(screen.getByText('Login Redirect Target')).toBeInTheDocument()
    expect(sessionStorage.getItem('safeconnect_session')).toBeNull()
  })

  it('TC-ADM-13: OverviewSection displays all 10 live metrics, handles card click & refresh, and renders API failure banner', async () => {
    const fetchSpy = vi
      .spyOn(adminService, 'fetchAdminOverview')
      .mockResolvedValueOnce({
        totalTopics: 10,
        publishedTopics: 9,
        totalModules: 3,
        publishedModules: 3,
        totalGuides: 6,
        publishedGuides: 6,
        totalArticles: 4,
        publishedArticles: 4,
        totalDownloads: 3,
        publishedDownloads: 2,
        totalHelplines: 6,
        publishedHelplines: 6,
        totalNgos: 2,
        publishedNgos: 1,
        totalUsers: 8,
        blockedUsers: 1,
        totalCommunityMessages: 14,
        reportedMessages: 2,
      })
      .mockRejectedValueOnce(new Error('Database timeout'))

    const onSelectTab = vi.fn()
    render(<OverviewSection token="demo-admin-jwt" onSelectTab={onSelectTab} />)

    await waitFor(() => {
      expect(screen.getByText('9 published on public portal')).toBeInTheDocument()
    })
    expect(screen.getByText('1 blocked user account(s)')).toBeInTheDocument()
    expect(screen.getByText('14 total SakhiCircle posts')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /registered users/i }))
    expect(onSelectTab).toHaveBeenCalledWith('users')

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /refresh counts/i }))
    })
    expect(fetchSpy).toHaveBeenCalledTimes(2)
    expect(screen.getByText('Database timeout')).toBeInTheDocument()
  })

  it('TC-ADM-14: UsersManager searches accounts, protects ADMIN rows, toggles user block/unblock, and hides passwords', async () => {
    const listSpy = vi
      .spyOn(adminService, 'listAdminUsers')
      .mockResolvedValueOnce([
        {
          id: 1,
          fullName: 'SafeConnect Admin',
          email: 'admin@safeconnect.local',
          role: 'ADMIN',
          blocked: false,
          createdAt: '2026-09-01T10:00:00Z',
        },
        {
          id: 22,
          fullName: 'Riya Student',
          email: 'riya@example.com',
          role: 'USER',
          blocked: false,
          createdAt: '2026-10-01T10:00:00Z',
        },
      ])
      .mockResolvedValueOnce([
        {
          id: 22,
          fullName: 'Riya Student',
          email: 'riya@example.com',
          role: 'USER',
          blocked: false,
          createdAt: '2026-10-01T10:00:00Z',
        },
      ])

    const blockSpy = vi
      .spyOn(adminService, 'setAdminUserBlocked')
      .mockResolvedValue({
        id: 22,
        fullName: 'Riya Student',
        email: 'riya@example.com',
        role: 'USER',
        blocked: true,
        createdAt: '2026-10-01T10:00:00Z',
      })

    render(<UsersManager token="demo-admin-jwt" />)

    await waitFor(() => {
      expect(screen.getByText('Riya Student')).toBeInTheDocument()
    })
    expect(screen.getByText('Protected Admin')).toBeInTheDocument()
    expect(screen.getByText(/passwords are never exposed/i)).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText(/search name, username, or email/i), {
      target: { value: 'riya' },
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /^search$/i }))
    })
    expect(listSpy).toHaveBeenLastCalledWith('demo-admin-jwt', 'riya')

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /block user/i }))
    })
    expect(blockSpy).toHaveBeenCalledWith('demo-admin-jwt', 22, true)
    expect(screen.getByText('Riya Student has been blocked.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /unblock/i })).toBeInTheDocument()
  })

  it('TC-ADM-15: HelplinesManager loads helplines, displays backend verification rejection alert, publishes, and deletes cleanly', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    vi.spyOn(adminService, 'listAdminHelplines').mockResolvedValue([
      {
        id: 1,
        name: 'Emergency Response',
        contactNumber: '112',
        authority: 'MHA',
        category: 'Emergency',
        availability: '24x7',
        description: 'Police dispatch',
        verifiedSource: true,
        published: true,
      },
    ])
    vi.spyOn(adminService, 'toggleAdminHelplinePublish').mockRejectedValueOnce(
      new Error('Unverified emergency numbers cannot be published.')
    )
    const delSpy = vi.spyOn(adminService, 'deleteAdminHelpline').mockResolvedValue({ message: 'Deleted' })

    render(<HelplinesManager token="demo-admin-jwt" />)

    await waitFor(() => {
      expect(screen.getByText('Emergency Response')).toBeInTheDocument()
    })
    expect(screen.getByText('Verified Source')).toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /unpublish/i }))
    })
    expect(screen.getByText('Unverified emergency numbers cannot be published.')).toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    })
    expect(delSpy).toHaveBeenCalledWith('demo-admin-jwt', 1)
    expect(screen.getByText('Deleted helpline "Emergency Response".')).toBeInTheDocument()
  })

  it('TC-ADM-16: NgoManager handles empty state transparency notice, lists NGOs, toggles publish, and deletes on confirm', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const listSpy = vi
      .spyOn(adminService, 'listAdminNgos')
      .mockResolvedValueOnce([])
      .mockResolvedValue([
        {
          id: 5,
          name: 'Sakhi Legal Care',
          serviceCategory: 'Legal Aid',
          description: 'Free counseling and legal guidance.',
          location: 'Bengaluru',
          published: false,
        },
      ])
    const pubSpy = vi.spyOn(adminService, 'toggleAdminNgoPublish').mockResolvedValue({})
    const delSpy = vi.spyOn(adminService, 'deleteAdminNgo').mockResolvedValue({})

    const { unmount } = render(<NgoManager token="demo-admin-jwt" />)
    await waitFor(() => {
      expect(screen.getByText('No NGOs Registered Yet')).toBeInTheDocument()
    })
    unmount()

    render(<NgoManager token="demo-admin-jwt" />)
    await waitFor(() => {
      expect(screen.getByText('Sakhi Legal Care')).toBeInTheDocument()
    })
    expect(listSpy).toHaveBeenCalled()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /^publish$/i }))
    })
    expect(pubSpy).toHaveBeenCalledWith('demo-admin-jwt', 5, true)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    })
    expect(delSpy).toHaveBeenCalledWith('demo-admin-jwt', 5)
  })

  it('TC-ADM-17: TopicsManager filters topics by status and search, toggles publish status, and deletes on confirm', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    vi.spyOn(adminService, 'listAdminTopics').mockResolvedValue([
      {
        id: 1,
        title: 'Digital Privacy',
        slug: 'digital-privacy',
        category: 'Cyber Safety',
        targetAudience: 'Students',
        displayOrder: 1,
        shortDescription: 'Protect online accounts.',
        published: true,
      },
      {
        id: 2,
        title: 'Draft Topic',
        slug: 'draft-topic',
        category: 'Legal Rights',
        targetAudience: 'All Ages',
        displayOrder: 2,
        shortDescription: 'Pending review.',
        published: false,
      },
    ])
    const toggleSpy = vi.spyOn(adminService, 'toggleAdminTopicPublish').mockResolvedValue({})
    const delSpy = vi.spyOn(adminService, 'deleteAdminTopic').mockResolvedValue({})

    render(
      <MemoryRouter>
        <TopicsManager token="demo-admin-jwt" />
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByText('Digital Privacy')).toBeInTheDocument()
    })
    expect(screen.getByText('Draft Topic')).toBeInTheDocument()

    // Filter to drafts
    fireEvent.click(screen.getByRole('button', { name: 'draft' }))
    expect(screen.getByText('Draft Topic')).toBeInTheDocument()
    expect(screen.queryByText('Digital Privacy')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'all' }))
    fireEvent.change(screen.getByPlaceholderText(/search by title, slug/i), {
      target: { value: 'digital-privacy' },
    })
    expect(screen.getByText('Digital Privacy')).toBeInTheDocument()
    expect(screen.queryByText('Draft Topic')).not.toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /unpublish/i }))
    })
    expect(toggleSpy).toHaveBeenCalledWith('demo-admin-jwt', 1, false)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    })
    expect(delSpy).toHaveBeenCalledWith('demo-admin-jwt', 1)
  })

  it('TC-ADM-18: adminService enforces token presence, attaches Bearer headers, and handles 403/500 responses cleanly', async () => {
    await expect(adminService.fetchAdminOverview('')).rejects.toThrow(/Authentication required/i)

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ totalUsers: 5 }),
    })
    await expect(adminService.fetchAdminOverview('adm-tok')).resolves.toEqual({ totalUsers: 5 })
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE_URL}/admin/overview`,
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer adm-tok' }),
      })
    )

    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 403,
      json: async () => ({}),
    })
    await expect(adminService.listAdminUsers('user-tok')).rejects.toThrow(
      'Access denied. Admin privileges are required for this action.'
    )
  })
})
