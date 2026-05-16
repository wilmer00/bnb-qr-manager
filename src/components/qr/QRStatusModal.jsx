import { Modal } from '../ui/Modal'
import { QRStatusBadge } from './QRStatusBadge'
import { Loader } from '../ui/Loader'
import { formatDateTime, formatAmount } from '../../utils/formatters'

export function QRStatusModal({ qrId, status, loading, error, onClose }) {
  return (
    <Modal
      id="qr-status-modal"
      title="Estado del QR"
      subtitle={`ID: ${qrId}`}
      onClose={onClose}
      footer={
        <button className="btn btn-secondary" onClick={onClose}>
          Cerrar
        </button>
      }
    >
      {loading && <Loader text="Consultando estado…" />}

      {error && !loading && (
        <div className="alert alert-error">
          <span className="alert-icon">❌</span>
          <div>
            <strong>Error</strong>
            <p style={{ marginTop: 4, fontSize: 13 }}>{error}</p>
          </div>
        </div>
      )}

      {status && !loading && (
        <div className="animate-in">
          <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
            <QRStatusBadge statusId={status.statusId ?? status.StatusId} />
          </div>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-key">QR ID</span>
              <span className="detail-value mono">{status.qrId ?? status.QRId ?? qrId}</span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Monto</span>
              <span className="detail-value">
                {formatAmount(status.amount ?? status.Amount, status.currency ?? status.Currency)}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Descripción</span>
              <span className="detail-value">{status.gloss ?? status.Gloss ?? '—'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Uso único</span>
              <span className="detail-value">
                {(status.singleUse ?? status.SingleUse) ? 'Sí' : 'No'}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Generado</span>
              <span className="detail-value">
                {formatDateTime(status.generationDate ?? status.GenerationDate)}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-key">Expiración</span>
              <span className="detail-value">
                {formatDateTime(status.expirationDate ?? status.ExpirationDate)}
              </span>
            </div>
            {(status.usedDate ?? status.UsedDate) && (
              <div className="detail-item">
                <span className="detail-key">Fecha de uso</span>
                <span className="detail-value">
                  {formatDateTime(status.usedDate ?? status.UsedDate)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
