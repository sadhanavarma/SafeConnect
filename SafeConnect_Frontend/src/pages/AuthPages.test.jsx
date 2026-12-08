import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import Navbar from '../components/Navbar.jsx'
import RegisterPage from './RegisterPage.jsx'
import LoginPage from './LoginPage.jsx'
import * as authService from '../services/authService.js'

function renderWithRouter(initialEntry) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sakhicircle" element={<div><Navbar /><div>SakhiCircle Page</div></div>} />
          <Route path="/admin" element={<div><Navbar /><div>Admin Dashboard Target</div></div>} />
        </Routes>
      </MemoryRouter>
    </AppProvider>
  )
}

describe('Username-based RegisterPage and LoginPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    sessionStorage.clear()
    window.scrollTo = vi.fn()
  })

  afterEach(() => {
    cleanup()
  })

  it('renders registration fields in exact order and validates username and passwords', async () => {
    const checkSpy = vi
      .spyOn(authService, 'checkUsernameAvailability')
      .mockResolvedValue({ username: 'aanya_12', available: true, message: 'Username is available.' })
    const registerSpy = vi
      .spyOn(authService, 'registerUserAccount')
      .mockResolvedValue({ message: 'Account created successfully! Redirecting to Login...' })

    renderWithRouter('/register')

    const inputs = Array.from(document.querySelectorAll('form input')).map((el) => el.id)
    expect(inputs).toEqual([
      'register-fullname',
      'register-username',
      'register-email',
      'register-password',
      'register-confirm-password',
    ])

    const submitButton = screen.getByRole('button', { name: /create account/i })
    expect(submitButton).toBeInTheDocument()

    // Invalid username rejected before API submit
    fireEvent.change(screen.getByLabelText(/^Full Name$/i), { target: { value: 'Aanya Sharma' } })
    fireEvent.change(screen.getByLabelText(/^Username$/i), { target: { value: 'bad@user' } })
    fireEvent.change(screen.getByLabelText(/^Email Address$/i), { target: { value: 'aanya@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'StrongPass123' } })
    fireEvent.change(screen.getByLabelText(/^Confirm Password$/i), { target: { value: 'StrongPass123' } })
    fireEvent.click(submitButton)

    expect(
      screen.getByText(/use only letters, numbers, dots, or underscores/i)
    ).toBeInTheDocument()
    expect(registerSpy).not.toHaveBeenCalled()

    // Valid username checks availability on blur and submits
    fireEvent.change(screen.getByLabelText(/^Username$/i), { target: { value: 'Aanya_12' } })
    fireEvent.blur(screen.getByLabelText(/^Username$/i))

    await waitFor(() => {
      expect(checkSpy).toHaveBeenCalledWith('Aanya_12')
      expect(screen.getByText(/username is available/i)).toBeInTheDocument()
    })

    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(registerSpy).toHaveBeenCalledWith({
        fullName: 'Aanya Sharma',
        username: 'Aanya_12',
        email: 'aanya@example.com',
        password: 'StrongPass123',
      })
      expect(
        screen.getByText(/account created successfully! redirecting to login/i)
      ).toBeInTheDocument()
    })
  })

  it('displays duplicate username error from availability check and blocks submission', async () => {
    vi.spyOn(authService, 'checkUsernameAvailability').mockResolvedValue({
      username: 'member_1',
      available: false,
      message: 'This username is already taken. Please choose another.',
    })
    const registerSpy = vi.spyOn(authService, 'registerUserAccount')

    renderWithRouter('/register')

    fireEvent.change(screen.getByLabelText(/^Full Name$/i), { target: { value: 'Member Two' } })
    fireEvent.change(screen.getByLabelText(/^Username$/i), { target: { value: 'member_1' } })
    fireEvent.blur(screen.getByLabelText(/^Username$/i))

    await waitFor(() => {
      expect(
        screen.getByText(/this username is already taken\. please choose another\./i)
      ).toBeInTheDocument()
    })

    fireEvent.change(screen.getByLabelText(/^Email Address$/i), { target: { value: 'm2@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'StrongPass123' } })
    fireEvent.change(screen.getByLabelText(/^Confirm Password$/i), { target: { value: 'StrongPass123' } })
    fireEvent.click(screen.getByRole('button', { name: /create account/i }))

    expect(registerSpy).not.toHaveBeenCalled()
  })

  it('renders username login form and redirects USER and ADMIN accounts properly', async () => {
    const loginSpy = vi.spyOn(authService, 'loginWithCredentials')
      .mockResolvedValueOnce({
        token: 'user-jwt',
        role: 'USER',
        user: {
          id: 1,
          name: 'sadhana varma',
          username: 'member_1',
          email: 'sadhana.verma@fitwear.com',
          role: 'USER',
        },
      })
      .mockResolvedValueOnce({
        token: 'admin-jwt',
        role: 'ADMIN',
        user: {
          id: 2,
          name: 'SafeConnect Admin',
          username: 'admin',
          email: 'admin@safeconnect.local',
          role: 'ADMIN',
        },
      })

    const view1 = renderWithRouter('/login')

    expect(screen.getByLabelText(/^Username$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument()
    expect(screen.queryByLabelText(/email address/i)).not.toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/^Username$/i), { target: { value: 'member_1' } })
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'UserSecret123' } })
    fireEvent.click(screen.getByRole('button', { name: /^login$/i }))

    await waitFor(() => {
      expect(loginSpy).toHaveBeenCalledWith({ username: 'member_1', password: 'UserSecret123' })
      expect(screen.getByText('SakhiCircle Page')).toBeInTheDocument()
    })
    view1.unmount()

    sessionStorage.clear()
    renderWithRouter('/login')

    fireEvent.change(screen.getByLabelText(/^Username$/i), { target: { value: 'admin' } })
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'AdminSecret123' } })
    fireEvent.click(screen.getByRole('button', { name: /^login$/i }))

    await waitFor(() => {
      expect(loginSpy).toHaveBeenLastCalledWith({ username: 'admin', password: 'AdminSecret123' })
      expect(screen.getByText('Admin Dashboard Target')).toBeInTheDocument()
    })
  })
})
