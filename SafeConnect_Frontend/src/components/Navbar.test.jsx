import { MemoryRouter, Route, Routes, Link } from 'react-router-dom'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AppProvider, useAppContext } from '../context/AppContext.jsx'
import Navbar from './Navbar.jsx'

const USER_SESSION = {
  token: 'user-jwt-token',
  role: 'USER',
  user: { id: 10, name: 'Kavya Nair', email: 'kavya@example.com', role: 'USER' },
}

const ADMIN_SESSION = {
  token: 'admin-jwt-token',
  role: 'ADMIN',
  user: { id: 1, name: 'SafeConnect Admin', email: 'admin@safeconnect.local', role: 'ADMIN' },
}

function AuthTestHarness() {
  const { loginSession, authSession } = useAppContext()
  return (
    <div>
      <Navbar />
      <main>
        <div data-testid="auth-role">{authSession?.role || 'NONE'}</div>
        <button type="button" onClick={() => loginSession(USER_SESSION)}>
          Simulate User Login
        </button>
        <button type="button" onClick={() => loginSession(ADMIN_SESSION)}>
          Simulate Admin Login
        </button>
        <Link to="/support">Go Support</Link>
        <Link to="/sakhicircle">Go SakhiCircle</Link>
      </main>
    </div>
  )
}

function renderWithApp(initialEntries = ['/']) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/" element={<AuthTestHarness />} />
          <Route path="/support" element={<AuthTestHarness />} />
          <Route path="/sakhicircle" element={<AuthTestHarness />} />
          <Route path="/sakhicircle/profile" element={<div>Profile Screen</div>} />
          <Route path="/admin" element={<div>Admin Console Screen</div>} />
          <Route path="/login" element={<AuthTestHarness />} />
        </Routes>
      </MemoryRouter>
    </AppProvider>
  )
}

describe('Navbar global authentication state synchronization', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  afterEach(() => {
    cleanup()
  })

  it('shows Login and Register when logged out and hides them immediately on USER login without refresh', () => {
    renderWithApp(['/'])

    expect(screen.getByRole('link', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Register' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sign out' })).not.toBeInTheDocument()

    // Trigger global AppContext login without page reload
    fireEvent.click(screen.getByRole('button', { name: 'Simulate User Login' }))

    expect(screen.queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Register' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Open My Profile' })).toHaveAttribute(
      'href',
      '/sakhicircle/profile'
    )
    expect(screen.getByText('KN')).toBeInTheDocument()
    expect(screen.getByText('Kavya Nair')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()

    // Also verify mobile drawer hides Login/Register when authenticated
    fireEvent.click(screen.getByRole('button', { name: 'Toggle navigation menu' }))
    expect(screen.queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Register' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign out mobile' })).toBeInTheDocument()
  })

  it('restores Login and Register immediately after Logout and clears sessionStorage', async () => {
    sessionStorage.setItem('safeconnect_session', JSON.stringify(USER_SESSION))
    renderWithApp(['/sakhicircle'])

    expect(screen.queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }))

    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'Login' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Register' })).toBeInTheDocument()
    })
    expect(screen.queryByRole('button', { name: 'Sign out' })).not.toBeInTheDocument()
    expect(sessionStorage.getItem('safeconnect_session')).toBeNull()
  })

  it('persists authenticated Navbar across simulated browser refresh and page navigation', () => {
    sessionStorage.setItem('safeconnect_session', JSON.stringify(USER_SESSION))
    renderWithApp(['/sakhicircle'])

    expect(screen.getByText('Kavya Nair')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Go Support' }))
    expect(screen.getByText('Kavya Nair')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()
  })

  it('displays Admin badge and /admin link for ADMIN role while preserving Logout', () => {
    renderWithApp(['/'])
    fireEvent.click(screen.getByRole('button', { name: 'Simulate Admin Login' }))

    expect(screen.queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Register' })).not.toBeInTheDocument()
    const adminProfileLink = screen.getByRole('link', { name: 'Open Admin Dashboard' })
    expect(adminProfileLink).toHaveAttribute('href', '/admin')
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  })
})
