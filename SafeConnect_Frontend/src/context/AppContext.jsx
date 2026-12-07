import { createContext, useContext, useState } from 'react'

const AUTH_STORAGE_KEY = 'safeconnect_session'
const AppContext = createContext(null)

function loadStoredSession() {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && parsed.token && parsed.role) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

export function AppProvider({ children }) {
  const [selectedAudience, setSelectedAudience] = useState('SCHOOL')
  const [authSession, setAuthSession] = useState(loadStoredSession)
  const [authNotice, setAuthNotice] = useState('')

  const loginSession = ({ token, role, user }) => {
    const safeSession = {
      token,
      role,
      user: {
        id: user?.id ?? null,
        name: user?.name ?? null,
        email: user?.email ?? null,
        role,
      },
    }
    setAuthNotice('')
    setAuthSession(safeSession)
    try {
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(safeSession))
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  const logoutSession = (notice = '') => {
    setAuthNotice(typeof notice === 'string' ? notice : '')
    setAuthSession(null)
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }

  const clearAuthNotice = () => {
    setAuthNotice('')
  }

  return (
    <AppContext.Provider
      value={{
        selectedAudience,
        setSelectedAudience,
        authSession,
        authNotice,
        loginSession,
        logoutSession,
        clearAuthNotice,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
