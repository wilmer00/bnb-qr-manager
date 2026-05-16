import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Sidebar } from './components/layout/Sidebar'
import { TopBar } from './components/layout/TopBar'
import LoginPage from './pages/LoginPage'
import QRListPage from './pages/QRListPage'
import QRStatusPage from './pages/QRStatusPage'
import CancelQRPage from './pages/CancelQRPage'
import CredencialesPage from './pages/CredencialesPage'
import './index.css'

/** Redirige a /login si no hay sesión activa */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

/** Shell principal con sidebar + topbar */
function AppShell() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar pathname={location.pathname} />
        <Routes>
          <Route path="/dashboard"    element={<QRListPage />} />
          <Route path="/estado"       element={<QRStatusPage />} />
          <Route path="/cancelar"     element={<CancelQRPage />} />
          <Route path="/credenciales" element={<CredencialesPage />} />
          <Route path="*"             element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
