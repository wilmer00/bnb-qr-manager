import { useState } from 'react'
import { useQR } from '../hooks/useQR'
import { Loader } from '../components/ui/Loader'

export default function CancelQRPage() {
  const [qrId, setQrId] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const { cancelResult, cancelLoading, cancelError, cancelQRById, resetCancel } = useQR()

  const handleCancel = async () => {
    if (!qrId.trim()) return
    setConfirmed(true)
    await cancelQRById(qrId.trim())
  }

  const handleReset = () => {
    setQrId('')
    setConfirmed(false)
    resetCancel()
  }

  return (
    <main className="page-container animate-in" id="cancel-page">
      {/* Info banner */}
      <div className="alert alert-error" style={{ marginBottom: 24 }}>
        <span className="alert-icon">⚠️</span>
        <div>
          <strong>Zona de cancelación</strong>
          <p style={{ marginTop: 4, fontSize: 13 }}>
            Esta acción anulará el QR de forma permanente. Solo se pueden cancelar QRs de uso único con estado <em>No Usado</em>.
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}>
            ❌
          </div>
          <div>
            <div className="card-title">Cancelar QR por ID</div>
            <div className="card-subtitle">
              Ingresa el QR ID que deseas anular
            </div>
          </div>
        </div>

        {!cancelResult && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="qrIdCancel">QR ID</label>
              <input
                id="qrIdCancel"
                type="text"
                className="form-input"
                placeholder="Ej. QR-2024-001234"
                value={qrId}
                onChange={(e) => { setQrId(e.target.value); setConfirmed(false); resetCancel() }}
                disabled={cancelLoading}
                autoComplete="off"
              />
            </div>

            {/* Confirmation warning */}
            {qrId.trim() && !confirmed && (
              <div className="alert alert-error animate-in">
                <span className="alert-icon">🔴</span>
                <div>
                  <strong>¿Confirmas la cancelación?</strong>
                  <p style={{ marginTop: 4, fontSize: 13 }}>
                    Vas a anular el QR: <code style={{ color: 'var(--gold-400)' }}>{qrId}</code>
                  </p>
                </div>
              </div>
            )}

            {/* Error */}
            {cancelError && (
              <div className="alert alert-error animate-in">
                <span className="alert-icon">❌</span>
                <div>
                  <strong>Error al cancelar</strong>
                  <p style={{ marginTop: 4, fontSize: 13 }}>{cancelError}</p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                id="btn-cancel-qr"
                className="btn btn-danger btn-lg"
                onClick={handleCancel}
                disabled={cancelLoading || !qrId.trim()}
              >
                {cancelLoading
                  ? <><span className="loader" style={{ width: 18, height: 18 }} /> Cancelando…</>
                  : '🗑 Cancelar QR'
                }
              </button>
              {qrId && (
                <button
                  type="button"
                  className="btn btn-ghost btn-lg"
                  onClick={handleReset}
                  disabled={cancelLoading}
                >
                  Limpiar
                </button>
              )}
            </div>

            {cancelLoading && <Loader text="Anulando QR en el servidor…" />}
          </div>
        )}

        {/* Success */}
        {cancelResult && !cancelLoading && (
          <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="alert alert-success">
              <span className="alert-icon">✅</span>
              <div>
                <strong>QR cancelado exitosamente</strong>
                <p style={{ marginTop: 4, fontSize: 13 }}>
                  {cancelResult.message ?? 'El QR ha sido anulado permanentemente.'}
                </p>
              </div>
            </div>

            <div className="detail-item">
              <span className="detail-key">QR anulado</span>
              <span className="detail-value mono">{qrId}</span>
            </div>

            {cancelResult && (
              <details>
                <summary style={{ cursor: 'pointer', fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>
                  Ver respuesta del servidor
                </summary>
                <pre style={{
                  marginTop: 10, padding: 14, background: 'var(--bg-surface)',
                  borderRadius: 8, fontSize: 12, color: 'var(--text-secondary)',
                  overflow: 'auto', fontFamily: 'monospace',
                }}>
                  {JSON.stringify(cancelResult, null, 2)}
                </pre>
              </details>
            )}

            <div>
              <button
                id="btn-cancel-another"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                ↩ Cancelar otro QR
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
