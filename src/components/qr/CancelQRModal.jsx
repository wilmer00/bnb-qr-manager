import { Modal } from '../ui/Modal'
import { Loader } from '../ui/Loader'

export function CancelQRModal({ qrId, loading, error, result, onConfirm, onClose }) {
  const isDone = !!result

  return (
    <Modal
      id="cancel-qr-modal"
      title={isDone ? 'QR Cancelado' : 'Confirmar Cancelación'}
      subtitle={isDone ? undefined : `¿Estás seguro de que deseas anular el QR?`}
      onClose={onClose}
      footer={
        isDone ? (
          <button className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        ) : (
          <>
            <button className="btn btn-ghost" onClick={onClose} disabled={loading}>
              Cancelar
            </button>
            <button
              className="btn btn-danger"
              id="btn-confirm-cancel"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? <><span className="loader" style={{ width: 16, height: 16 }} /> Anulando…</> : '🗑 Sí, cancelar QR'}
            </button>
          </>
        )
      }
    >
      {loading && <Loader text="Procesando…" />}

      {error && !loading && (
        <div className="alert alert-error">
          <span className="alert-icon">❌</span>
          <div>
            <strong>Error al cancelar</strong>
            <p style={{ marginTop: 4, fontSize: 13 }}>{error}</p>
          </div>
        </div>
      )}

      {!loading && !error && !isDone && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            <div>
              <strong>Esta acción no se puede deshacer</strong>
              <p style={{ marginTop: 4, fontSize: 13 }}>
                El QR quedará anulado y no podrá ser utilizado para ningún pago.
              </p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-key">QR ID a cancelar</span>
            <span className="detail-value mono">{qrId}</span>
          </div>
        </div>
      )}

      {isDone && !loading && (
        <div className="animate-in">
          <div className="alert alert-success">
            <span className="alert-icon">✅</span>
            <div>
              <strong>QR cancelado exitosamente</strong>
              <p style={{ marginTop: 4, fontSize: 13 }}>
                {result.message ?? 'El QR ha sido anulado en el sistema del BNB.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
