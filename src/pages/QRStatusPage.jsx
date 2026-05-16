import { useState } from 'react'
import { useQR } from '../hooks/useQR'
import { QRStatusBadge } from '../components/qr/QRStatusBadge'
import { Loader } from '../components/ui/Loader'
import { formatDateTime, formatAmount } from '../utils/formatters'

export default function QRStatusPage() {
  const [qrId, setQrId] = useState('')
  const { qrStatus, statusLoading, statusError, fetchQRStatus, resetStatus } = useQR()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!qrId.trim()) return
    fetchQRStatus(qrId.trim())
  }

  const handleClear = () => {
    setQrId('')
    resetStatus()
  }

  return (
    <main className="page-container animate-in" id="qrstatus-page">
      {/* Search form */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-icon">🔍</div>
          <div>
            <div className="card-title">Consultar Estado de QR</div>
            <div className="card-subtitle">
              Ingresa el ID del QR para obtener su estado actual
            </div>
          </div>
        </div>

        <form
          id="form-qr-status"
          onSubmit={handleSubmit}
          style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}
        >
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label" htmlFor="qrIdStatus">QR ID</label>
            <input
              id="qrIdStatus"
              type="text"
              className="form-input"
              placeholder="Ej. QR-2024-001234"
              value={qrId}
              onChange={(e) => setQrId(e.target.value)}
              autoComplete="off"
            />
          </div>
          <button
            id="btn-consult-status"
            type="submit"
            className="btn btn-primary"
            disabled={statusLoading || !qrId.trim()}
            style={{ height: 42, minWidth: 140 }}
          >
            {statusLoading
              ? <><span className="loader" style={{ width: 16, height: 16 }} /> Consultando…</>
              : '🔍 Consultar'
            }
          </button>
          {qrStatus && (
            <button
              type="button"
              id="btn-clear-status"
              className="btn btn-ghost"
              onClick={handleClear}
              style={{ height: 42 }}
            >
              Limpiar
            </button>
          )}
        </form>
      </div>

      {/* Loading */}
      {statusLoading && (
        <div className="card">
          <Loader text="Consultando estado del QR…" />
        </div>
      )}

      {/* Error */}
      {statusError && !statusLoading && (
        <div className="card">
          <div className="alert alert-error">
            <span className="alert-icon">❌</span>
            <div>
              <strong>No se pudo obtener el estado</strong>
              <p style={{ marginTop: 4, fontSize: 13 }}>{statusError}</p>
            </div>
          </div>
        </div>
      )}

      {/* Result */}
      {qrStatus && !statusLoading && (
        <div className="card animate-in">
          <div className="card-header">
            <div className="card-icon">📄</div>
            <div>
              <div className="card-title">Detalle del QR</div>
              <div className="card-subtitle">
                ID: <span style={{ fontFamily: 'monospace', color: 'var(--gold-400)' }}>
                  {qrStatus.qrId ?? qrStatus.QRId ?? qrId}
                </span>
              </div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <QRStatusBadge statusId={qrStatus.statusId ?? qrStatus.StatusId} />
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-key">Monto</span>
              <span className="detail-value" style={{ fontSize: 20, fontWeight: 800, color: 'var(--gold-400)' }}>
                {formatAmount(qrStatus.amount ?? qrStatus.Amount, qrStatus.currency ?? qrStatus.Currency)}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Moneda</span>
              <span className="detail-value">{qrStatus.currency ?? qrStatus.Currency ?? '—'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Descripción (Gloss)</span>
              <span className="detail-value">{qrStatus.gloss ?? qrStatus.Gloss ?? '—'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Uso único</span>
              <span className="detail-value">
                {(qrStatus.singleUse ?? qrStatus.SingleUse) ? '✅ Sí' : '🔁 No'}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Fecha de generación</span>
              <span className="detail-value">
                {formatDateTime(qrStatus.generationDate ?? qrStatus.GenerationDate)}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Fecha de expiración</span>
              <span className="detail-value">
                {formatDateTime(qrStatus.expirationDate ?? qrStatus.ExpirationDate)}
              </span>
            </div>
            {(qrStatus.usedDate ?? qrStatus.UsedDate) && (
              <div className="detail-item">
                <span className="detail-key">Fecha de uso</span>
                <span className="detail-value">
                  {formatDateTime(qrStatus.usedDate ?? qrStatus.UsedDate)}
                </span>
              </div>
            )}
            {(qrStatus.voucherId ?? qrStatus.VoucherId) && (
              <div className="detail-item">
                <span className="detail-key">Voucher ID</span>
                <span className="detail-value mono">
                  {qrStatus.voucherId ?? qrStatus.VoucherId}
                </span>
              </div>
            )}
          </div>

          {/* JSON raw */}
          <details style={{ marginTop: 20 }}>
            <summary style={{
              cursor: 'pointer',
              fontSize: 12,
              color: 'var(--text-muted)',
              fontWeight: 500,
              userSelect: 'none',
            }}>
              Ver respuesta completa (JSON)
            </summary>
            <pre style={{
              marginTop: 12,
              padding: 16,
              background: 'var(--bg-surface)',
              borderRadius: 8,
              fontSize: 12,
              color: 'var(--text-secondary)',
              overflow: 'auto',
              maxHeight: 300,
              fontFamily: 'monospace',
            }}>
              {JSON.stringify(qrStatus, null, 2)}
            </pre>
          </details>
        </div>
      )}

      {/* Empty state */}
      {!qrStatus && !statusLoading && !statusError && (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <p className="empty-title">Ingresa un QR ID para consultar</p>
            <p className="empty-desc">
              El sistema consultará el estado actual del QR en el servidor del BNB.
            </p>
          </div>
        </div>
      )}
    </main>
  )
}
