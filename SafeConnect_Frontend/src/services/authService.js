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

/**
 * Authenticates a user or admin against the Spring Boot backend.
 * Never simulates authentication or stores passwords on the client.
 */
export async function loginWithCredentials({ email, password }) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim(),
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
        data?.message || 'Invalid email address or password. Please check your credentials.'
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
    email: data?.user?.email ?? data?.email ?? email.trim(),
    role,
  }

  return { token, role, user }
}

/**
 * Registers a normal USER account via the Spring Boot backend.
 * Role assignment and BCrypt password hashing are enforced on the server.
 * Never allows public ADMIN registration or fakes success when offline.
 */
export async function registerUserAccount({ fullName, email, password }) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: fullName.trim(),
        email: email.trim(),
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
      throw new Error(
        data?.message || 'An account with this email address is already registered.'
      )
    }
    if (response.status === 400) {
      throw new Error(
        data?.message || 'Please check your registration details and try again.'
      )
    }
    throw new Error(
      data?.message || `Registration failed (status ${response.status}). Please try again.`
    )
  }

  return {
    message: data?.message || 'Account created successfully! Redirecting to Login...',
  }
}
