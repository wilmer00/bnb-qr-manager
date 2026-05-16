import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { generateToken } from '../api/authService'

const AuthContext = createContext(null)

const SESSION_KEY = 'bnb_session'

export function AuthProvider({ children }) {
  const [token, setToken]       = useState(null)
  const [accountId, setAccountId] = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)
  const [connectedAt, setConnectedAt] = useState(null)

  // Restore session from sessionStorage on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed.token && parsed.accountId) {
          setToken(parsed.token)
          setAccountId(parsed.accountId)
          setConnectedAt(parsed.connectedAt)
        }
      }
    } catch {
      // ignore
    }
  }, [])

  const login = useCallback(async (accId, authId) => {
    setLoading(true)
    setError(null)
    try {
      const jwt = await generateToken(accId, authId)
      const now = new Date().toISOString()
      setToken(jwt)
      setAccountId(accId)
      setConnectedAt(now)
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        token: jwt,
        accountId: accId,
        connectedAt: now,
      }))
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setAccountId('')
    setConnectedAt(null)
    setError(null)
    sessionStorage.removeItem(SESSION_KEY)
  }, [])

  return (
    <AuthContext.Provider value={{
      token,
      accountId,
      connectedAt,
      isAuthenticated: !!token,
      loading,
      error,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
