import { useState, useEffect } from 'react'
import { useQR } from '../hooks/useQR'
import { QRTable } from '../components/qr/QRTable'
import { QRStatusModal } from '../components/qr/QRStatusModal'
import { CancelQRModal } from '../components/qr/CancelQRModal'
import { ToastContainer } from '../components/ui/Toast'
import { useToast } from '../hooks/useToast'
import { todayISO, daysAgoISO } from '../utils/formatters'
import { STATUS_MAP } from '../utils/statusDictionary'

export default function QRListPage() {
  const [startDate, setStartDate] = useState(daysAgoISO(7))
  const [endDate, setEndDate]     = useState(todayISO())

  // Modals
  const [statusModal, setStatusModal] = useState(null) // qrId or null
  const [cancelModal, setCancelModal] = useState(null) // qrId or null

  const {
    qrList, listLoading, listError, fetchQRList,
    qrStatus, statusLoading, statusError, fetchQRStatus, resetStatus,
    cancelResult, cancelLoading, cancelError, cancelQRById, resetCancel,
  } = useQR()

  const { toasts, addToast, removeToast } = useToast()

  // Stats
  const stats = {
    total:    qrList.length,
    noUsado:  qrList.filter(q => (q.statusId ?? q.StatusId) === 1).length,
    usado:    qrList.filter(q => (q.statusId ?? q.StatusId) === 2).length,
    expirado: qrList.filter(q => (q.statusId ?? q.StatusId) === 3).length,
  }

  const handleSearch = () => {
    fetchQRList(startDate, endDate)
  }

  // Status modal
  const handleViewStatus = (qrId) => {
    setStatusModal(qrId)
    fetchQRStatus(qrId)
  }

  const handleCloseStatus = () => {
    setStatusModal(null)
    resetStatus()
  }

  // Cancel modal
  const handleCancelClick = (qrId) => {
    setCancelModal(qrId)
    resetCancel()
  }

  const handleConfirmCancel = async () => {
    const ok = await cancelQRById(cancelModal)
    if (ok) {
      addToast({ type: 'success', message: 'QR cancelado', description: `ID: ${cancelModal}` })
      // Refresh list
      fetchQRList(startDate, endDate)
    } else {
      addToast({ type: 'error', message: 'Error al cancelar', description: cancelError })
    }
  }

  const handleCloseCancel = () => {
    setCancelModal(null)
    resetCancel()
  }

  return (
    <main className="page-container animate-in" id="qrlist-page">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-label">Total QRs</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ filter: 'hue-rotate(200deg)' }}>🔵</div>
          <div className="stat-label">No Usados</div>
          <div className="stat-value" style={{ color: 'var(--status-unused)' }}>
            {stats.noUsado}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🟢</div>
          <div className="stat-label">Usados</div>
          <div className="stat-value" style={{ color: 'var(--status-used)' }}>
            {stats.usado}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🟡</div>
          <div className="stat-label">Expirados</div>
          <div className="stat-value" style={{ color: 'var(--status-expired)' }}>
            {stats.expirado}
          </div>
        </div>
      </div>

      {/* Search filters */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-icon">🗓</div>
          <div>
            <div className="card-title">Filtrar por fecha de generación</div>
            <div className="card-subtitle">Rango de búsqueda para los QRs emitidos</div>
          </div>
        </div>

        <div className="form-row" style={{ alignItems: 'flex-end', gap: 16 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="startDate">Desde</label>
            <input
              id="startDate"
              type="date"
              className="form-input"
              value={startDate}
              max={endDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="endDate">Hasta</label>
            <input
              id="endDate"
              type="date"
              className="form-input"
              value={endDate}
              min={startDate}
              max={todayISO()}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <button
            id="btn-search-qr"
            className="btn btn-primary"
            onClick={handleSearch}
            disabled={listLoading}
            style={{ height: 42, minWidth: 140 }}
          >
            {listLoading
              ? <><span className="loader" style={{ width: 16, height: 16 }} /> Buscando…</>
              : '🔍 Buscar QRs'
            }
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon">📊</div>
          <div>
            <div className="card-title">Resultados</div>
            <div className="card-subtitle">
              {qrList.length > 0
                ? `${qrList.length} QR${qrList.length !== 1 ? 's' : ''} encontrado${qrList.length !== 1 ? 's' : ''}`
                : 'Realiza una búsqueda para ver los QRs'
              }
            </div>
          </div>
        </div>

        <QRTable
          data={qrList}
          loading={listLoading}
          error={listError}
          onViewStatus={handleViewStatus}
          onCancel={handleCancelClick}
        />
      </div>

      {/* Status Modal */}
      {statusModal && (
        <QRStatusModal
          qrId={statusModal}
          status={qrStatus}
          loading={statusLoading}
          error={statusError}
          onClose={handleCloseStatus}
        />
      )}

      {/* Cancel Modal */}
      {cancelModal && (
        <CancelQRModal
          qrId={cancelModal}
          loading={cancelLoading}
          error={cancelError}
          result={cancelResult}
          onConfirm={handleConfirmCancel}
          onClose={handleCloseCancel}
        />
      )}
    </main>
  )
}
