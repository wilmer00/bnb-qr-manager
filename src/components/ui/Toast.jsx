const ICONS = {
  success: '✅',
  error:   '❌',
  info:    'ℹ️',
  warn:    '⚠️',
}

export function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null

  return (
    <div className="toast-container" role="region" aria-label="Notificaciones">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`toast ${toast.type}`}
          role="alert"
          onClick={() => onRemove(toast.id)}
          style={{ cursor: 'pointer' }}
        >
          <span className="toast-icon">{ICONS[toast.type]}</span>
          <div>
            <p className="toast-message">{toast.message}</p>
            {toast.description && (
              <p className="toast-desc">{toast.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
