import { API_BASE_URL } from './apiClient'

function normalizeRole(rawRole, rolesArray) {
  const candidates = []
  if (typeof rawRole === 'string') {
    candidates.push(rawRole)
  }
  if (Array.isArray(rolesArray)) {
    candidates.push(...rolesArray.filter((r) => typeof r === 'string'))
  }

  const upper = candidates.map((r) => r.toUpperCase())
  if (upper.some((r) => r === 'ADMIN' || r === 'ROLE_ADMIN')) {
    return 'ADMIN'
  }
  if (upper.some((r) => r === 'USER' || r === 'ROLE_USER')) {
    return 'USER'
  }
  return null
}

export async function checkUsernameAvailability(username) {
  const trimmed = typeof username === 'string' ? username.trim().toLowerCase() : ''
  if (!trimmed) {
    return { username: '', available: false, message: 'Please choose a username.' }
  }

  let response
  try {
    response = await fetch(
      `${API_BASE_URL}/auth/check-username?username=${encodeURIComponent(trimmed)}`
    )
  } catch {
    throw new Error('Unable to verify username availability right now.')
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(data?.message || 'Unable to verify username availability right now.')
  }

  return {
    username: data?.username ?? trimmed,
    available: Boolean(data?.available),
    message: data?.message || '',
  }
}

/**
 * Authenticates a user or admin against the Spring Boot backend.
 * Never simulates authentication or stores passwords on the client.
 */
export async function loginWithCredentials({ username, password }) {
  const normalizedUsername = typeof username === 'string' ? username.trim().toLowerCase() : ''
  let response
  try {
    response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: normalizedUsername,
        password,
      }),
    })
  } catch {
    throw new Error(
      'Unable to reach the SafeConnect authentication server. Please ensure the backend service is running and try again.'
    )
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        data?.message || 'Invalid username or password. Please check your credentials.'
      )
    }
    throw new Error(
      data?.message || `Authentication failed (status ${response.status}). Please try again.`
    )
  }

  const token = data?.token || data?.accessToken || null
  const role = normalizeRole(data?.role || data?.user?.role, data?.roles || data?.user?.roles)

  if (!token || !role) {
    throw new Error('Unexpected authentication response from server. Missing token or user role.')
  }

  const user = {
    id: data?.user?.id ?? data?.id ?? null,
    name: data?.user?.name ?? data?.name ?? null,
    username: data?.user?.username ?? data?.username ?? normalizedUsername,
    email: data?.user?.email ?? data?.email ?? null,
    role,
  }

  return { token, role, user }
}

/**
 * Registers a normal USER account via the Spring Boot backend.
 * Role assignment and BCrypt password hashing are enforced on the server.
 * Never allows public ADMIN registration or fakes success when offline.
 */
export async function registerUserAccount({ fullName, username, email, password }) {
  const normalizedUsername = typeof username === 'string' ? username.trim().toLowerCase() : ''
  let response
  try {
    response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: fullName.trim(),
        username: normalizedUsername,
        email: email.trim().toLowerCase(),
        password,
      }),
    })
  } catch {
    throw new Error(
      'Unable to reach the SafeConnect registration server. The backend API is not running or not ready yet.'
    )
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    if (response.status === 409) {
      const err = new Error(
        data?.message || 'This username or email address is already registered.'
      )
      err.status = 409
      throw err
    }
    if (response.status === 400) {
      const err = new Error(
        data?.message || 'Please check your registration details and try again.'
      )
      err.status = 400
      throw err
    }
    throw new Error(
      data?.message || `Registration failed (status ${response.status}). Please try again.`
    )
  }

  return {
    message: data?.message || 'Account created successfully! Redirecting to Login...',
  }
}
