import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { updateCredentials } from '../api/authService'
import { useToast } from '../hooks/useToast'
import { ToastContainer } from '../components/ui/Toast'
import { formatDateTime } from '../utils/formatters'

const PASSWORD_RULES = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[+\-,<>#@=]).{15,}$/

export default function CredencialesPage() {
  const { token, accountId, connectedAt } = useAuth()
  const [currentAuth, setCurrentAuth] = useState('')
  const [newAuth, setNewAuth]         = useState('')
  const [confirmAuth, setConfirmAuth] = useState('')
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState(null)
  const { toasts, addToast, removeToast } = useToast()

  const validate = () => {
    if (!currentAuth || !newAuth || !confirmAuth) return 'Todos los campos son requeridos'
    if (newAuth !== confirmAuth) return 'Las contraseñas nuevas no coinciden'
    if (!PASSWORD_RULES.test(newAuth)) {
      return 'La contraseña debe tener mínimo 15 caracteres, una letra, un número y un carácter especial (+, -, ,, <, >, #, @, =)'
    }
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validate()
    if (validationError) { setError(validationError); return }
    setError(null)
    setLoading(true)
    try {
      await updateCredentials(token, accountId, currentAuth, newAuth)
      addToast({ type: 'success', message: 'Credenciales actualizadas', description: 'La nueva clave está activa.' })
      setCurrentAuth(''); setNewAuth(''); setConfirmAuth('')
    } catch (err) {
      setError(err.message)
      addToast({ type: 'error', message: 'Error al actualizar', description: err.message })
    } finally {
      setLoading(false)
    }
  }

  const passwordStrength = (pwd) => {
    if (!pwd) return null
    let score = 0
    if (pwd.length >= 15) score++
    if (/[a-zA-Z]/.test(pwd)) score++
    if (/\d/.test(pwd)) score++
    if (/[+\-,<>#@=]/.test(pwd)) score++
    if (score <= 1) return { label: 'Débil', color: 'var(--status-error)', width: '25%' }
    if (score === 2) return { label: 'Regular', color: 'var(--status-expired)', width: '50%' }
    if (score === 3) return { label: 'Buena', color: 'var(--gold-400)', width: '75%' }
    return { label: 'Fuerte', color: 'var(--status-used)', width: '100%' }
  }

  const strength = passwordStrength(newAuth)

  return (
    <main className="page-container animate-in" id="credenciales-page">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Info card */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-icon">👤</div>
          <div>
            <div className="card-title">Sesión activa</div>
            <div className="card-subtitle">Información de la sesión actual</div>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-key">Account ID</span>
            <span className="detail-value" style={{ color: 'var(--gold-400)', fontWeight: 700 }}>
              {accountId || '—'}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-key">Conectado desde</span>
            <span className="detail-value">{formatDateTime(connectedAt)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-key">Servidor</span>
            <span className="detail-value mono">test.bnb.com.bo</span>
          </div>
          <div className="detail-item">
            <span className="detail-key">Token activo</span>
            <span className="detail-value" style={{ color: 'var(--status-used)' }}>✅ Sí</span>
          </div>
        </div>
      </div>

      {/* Update credentials card */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon">🔑</div>
          <div>
            <div className="card-title">Actualizar Authorization ID</div>
            <div className="card-subtitle">
              Requerido la primera vez o cuando el banco lo solicite
            </div>
          </div>
        </div>

        <div className="alert alert-info" style={{ marginBottom: 24 }}>
          <span className="alert-icon">ℹ️</span>
          <div style={{ fontSize: 13 }}>
            La nueva clave debe tener <strong>mínimo 15 caracteres</strong>, incluir al menos
            una <strong>letra</strong>, un <strong>número</strong> y un <strong>carácter especial</strong>
            {' '}(+, -, ,, &lt;, &gt;, #, @, =).
          </div>
        </div>

        <form id="form-update-credentials" onSubmit={handleSubmit} noValidate>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="currentAuth">
                Authorization ID actual
              </label>
              <input
                id="currentAuth"
                type="password"
                className="form-input"
                placeholder="Tu contraseña actual"
                value={currentAuth}
                onChange={(e) => setCurrentAuth(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <div className="divider" />

            <div className="form-group">
              <label className="form-label" htmlFor="newAuth">
                Nueva Authorization ID
              </label>
              <input
                id="newAuth"
                type="password"
                className="form-input"
                placeholder="Mínimo 15 caracteres"
                value={newAuth}
                onChange={(e) => setNewAuth(e.target.value)}
                autoComplete="new-password"
              />
              {strength && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Fortaleza</span>
                    <span style={{ fontSize: 11, color: strength.color, fontWeight: 600 }}>
                      {strength.label}
                    </span>
                  </div>
                  <div style={{
                    height: 4, background: 'var(--bg-hover)', borderRadius: 2, overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%', width: strength.width,
                      background: strength.color, borderRadius: 2,
                      transition: 'width 0.3s ease, background 0.3s ease',
                    }} />
                  </div>
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="confirmAuth">
                Confirmar nueva Authorization ID
              </label>
              <input
                id="confirmAuth"
                type="password"
                className="form-input"
                placeholder="Repite la nueva contraseña"
                value={confirmAuth}
                onChange={(e) => setConfirmAuth(e.target.value)}
                autoComplete="new-password"
                style={{
                  borderColor: confirmAuth && newAuth !== confirmAuth
                    ? 'var(--status-error)'
                    : confirmAuth && newAuth === confirmAuth
                    ? 'var(--status-used)'
                    : undefined
                }}
              />
              {confirmAuth && newAuth !== confirmAuth && (
                <p style={{ fontSize: 12, color: 'var(--status-error)', marginTop: 4 }}>
                  Las contraseñas no coinciden
                </p>
              )}
            </div>

            {error && (
              <div className="alert alert-error">
                <span className="alert-icon">❌</span>
                <div>
                  <strong>Error de validación</strong>
                  <p style={{ marginTop: 4, fontSize: 13 }}>{error}</p>
                </div>
              </div>
            )}

            <button
              id="btn-update-credentials"
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              style={{ alignSelf: 'flex-start', minWidth: 200 }}
            >
              {loading
                ? <><span className="loader" style={{ width: 18, height: 18 }} /> Actualizando…</>
                : '🔑 Actualizar credenciales'
              }
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
