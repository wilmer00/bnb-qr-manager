import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()

  const [accountId, setAccountId]         = useState('')
  const [authorizationId, setAuthorizationId] = useState('')
  const [showPassword, setShowPassword]   = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!accountId.trim() || !authorizationId.trim()) return
    const ok = await login(accountId.trim(), authorizationId.trim())
    if (ok) navigate('/dashboard')
  }

  return (
    <div className="login-shell">
      <div className="login-bg" />

      <main className="login-card" role="main">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">B</div>
          <h1 className="login-title">BNB QR Manager</h1>
          <p className="login-subtitle">
            Ingresa tus credenciales del BNB Api Market 2026
          </p>
        </div>

        {/* Form */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
          id="login-form"
          noValidate
        >
          <div className="form-group">
            <label className="form-label" htmlFor="accountId">
              Account ID (Usuario)
            </label>
            <input
              id="accountId"
              type="text"
              className="form-input"
              placeholder="ej. empresa_001"
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="authorizationId">
              Authorization ID (Contraseña)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="authorizationId"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Min. 15 caracteres"
                value={authorizationId}
                onChange={(e) => setAuthorizationId(e.target.value)}
                autoComplete="current-password"
                required
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                id="btn-toggle-password"
                onClick={() => setShowPassword(v => !v)}
                style={{
                  position: 'absolute', right: 10, top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none', border: 'none',
                  color: 'var(--text-muted)', cursor: 'pointer',
                  fontSize: 16, padding: 4,
                }}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-error">
              <span className="alert-icon">❌</span>
              <div>
                <strong>Error de autenticación</strong>
                <p style={{ fontSize: 12, marginTop: 3 }}>{error}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            id="btn-login"
            className="btn btn-primary btn-lg btn-full"
            disabled={loading || !accountId || !authorizationId}
          >
            {loading ? (
              <><span className="loader" style={{ width: 18, height: 18 }} /> Conectando…</>
            ) : (
              '🔐 Conectar'
            )}
          </button>
        </form>

        {/* Info */}
        <div style={{
          marginTop: 28,
          padding: '14px 16px',
          background: 'var(--bg-input)',
          borderRadius: 8,
          fontSize: 12,
          color: 'var(--text-muted)',
          lineHeight: 1.6,
        }}>
          <strong style={{ color: 'var(--text-secondary)' }}>ℹ️ Entorno de prueba</strong><br />
          Las credenciales son otorgadas por el BNB.<br />
          Servidor: <code>test.bnb.com.bo</code>
        </div>
      </main>
    </div>
  )
}
