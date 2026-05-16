import { QRStatusBadge } from './QRStatusBadge'
import { formatDateTime, formatAmount, truncate } from '../../utils/formatters'
import { Loader } from '../ui/Loader'

export function QRTable({ data = [], loading, error, onViewStatus, onCancel }) {
  if (loading) return <Loader text="Cargando QRs…" />

  if (error) {
    return (
      <div className="alert alert-error">
        <span className="alert-icon">❌</span>
        <div>
          <strong>Error al cargar QRs</strong>
          <p style={{ marginTop: 4, fontSize: 13 }}>{error}</p>
        </div>
      </div>
    )
  }

  if (!data.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <p className="empty-title">Sin resultados</p>
        <p className="empty-desc">
          No se encontraron QRs en el rango de fechas seleccionado.
        </p>
      </div>
    )
  }

  return (
    <div className="table-wrapper animate-in">
      <table>
        <thead>
          <tr>
            <th>QR ID</th>
            <th>Descripción</th>
            <th>Monto</th>
            <th>Moneda</th>
            <th>Estado</th>
            <th>Generado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map((qr, idx) => (
            <tr key={qr.qrId ?? qr.QRId ?? idx}>
              <td>
                <span className="td-mono">
                  {truncate(qr.qrId ?? qr.QRId, 18)}
                </span>
              </td>
              <td>{truncate(qr.gloss ?? qr.Gloss, 28)}</td>
              <td>
                <strong>{formatAmount(qr.amount ?? qr.Amount, '')}</strong>
              </td>
              <td>
                <span style={{ color: 'var(--gold-400)', fontWeight: 600 }}>
                  {qr.currency ?? qr.Currency ?? '—'}
                </span>
              </td>
              <td>
                <QRStatusBadge statusId={qr.statusId ?? qr.StatusId ?? 1} />
              </td>
              <td>
                <span className="td-mono">
                  {formatDateTime(qr.generationDate ?? qr.GenerationDate)}
                </span>
              </td>
              <td>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    id={`btn-status-${idx}`}
                    onClick={() => onViewStatus?.(qr.qrId ?? qr.QRId)}
                    title="Ver estado"
                  >
                    🔍
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    id={`btn-cancel-${idx}`}
                    onClick={() => onCancel?.(qr.qrId ?? qr.QRId)}
                    title="Cancelar QR"
                    disabled={(qr.statusId ?? qr.StatusId) !== 1}
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
