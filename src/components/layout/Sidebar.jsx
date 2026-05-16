import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { formatDateTime } from '../../utils/formatters'

const NAV_ITEMS = [
  { to: '/dashboard',  icon: '📋', label: 'Lista de QRs' },
  { to: '/estado',     icon: '🔍', label: 'Estado de QR' },
  { to: '/cancelar',   icon: '❌', label: 'Cancelar QR' },
]

export function Sidebar() {
  const { accountId, connectedAt, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="sidebar" role="navigation" aria-label="Menú principal">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-badge">
          <div className="logo-icon">B</div>
          <div className="logo-text">
            <span className="logo-title">BNB QR Manager</span>
            <span className="logo-sub">Api Market 2026</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <span className="nav-section-label">Gestión QR</span>
        {NAV_ITEMS.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            id={`nav-${to.replace('/', '')}`}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{icon}</span>
            {label}
          </NavLink>
        ))}

        <div className="divider" style={{ margin: '12px 0' }} />
        <span className="nav-section-label">Sesión</span>

        <NavLink
          to="/credenciales"
          id="nav-credenciales"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <span className="nav-icon">🔑</span>
          Credenciales
        </NavLink>

        <button
          className="nav-link"
          id="btn-logout"
          onClick={handleLogout}
          style={{ color: 'var(--status-error)' }}
        >
          <span className="nav-icon">🚪</span>
          Cerrar sesión
        </button>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="session-info">
          <p>
            <span className={`session-dot ${isAuthenticated ? 'connected' : 'disconnected'}`} />
            {isAuthenticated ? 'Conectado' : 'Sin sesión'}
          </p>
          {accountId && (
            <p style={{ marginTop: 6, color: 'var(--gold-400)', fontWeight: 600 }}>
              {accountId}
            </p>
          )}
          {connectedAt && (
            <p style={{ marginTop: 4, fontSize: 11 }}>
              Desde: {formatDateTime(connectedAt)}
            </p>
          )}
        </div>
      </div>
    </aside>
  )
}
