import { useState, useCallback } from 'react'
import { getQRList, getQRStatus, cancelQR } from '../api/qrService'
import { useAuth } from '../context/AuthContext'

/**
 * Hook centralizado para todas las operaciones QR.
 * Maneja loading, error y datos por cada operación.
 */
export function useQR() {
  const { token } = useAuth()

  // --- Lista de QRs ---
  const [qrList, setQrList]           = useState([])
  const [listLoading, setListLoading] = useState(false)
  const [listError, setListError]     = useState(null)

  const fetchQRList = useCallback(async (startDate, endDate) => {
    if (!token) return
    setListLoading(true)
    setListError(null)
    try {
      const result = await getQRList(token, startDate, endDate)
      // Normaliza a array siempre
      setQrList(Array.isArray(result) ? result : [result])
    } catch (err) {
      setListError(err.message)
      setQrList([])
    } finally {
      setListLoading(false)
    }
  }, [token])

  // --- Estado de QR ---
  const [qrStatus, setQrStatus]           = useState(null)
  const [statusLoading, setStatusLoading] = useState(false)
  const [statusError, setStatusError]     = useState(null)

  const fetchQRStatus = useCallback(async (qrId) => {
    if (!token) return
    setStatusLoading(true)
    setStatusError(null)
    setQrStatus(null)
    try {
      const result = await getQRStatus(token, qrId)
      setQrStatus(result)
    } catch (err) {
      setStatusError(err.message)
    } finally {
      setStatusLoading(false)
    }
  }, [token])

  // --- Cancelar QR ---
  const [cancelResult, setCancelResult]   = useState(null)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [cancelError, setCancelError]     = useState(null)

  const cancelQRById = useCallback(async (qrId) => {
    if (!token) return false
    setCancelLoading(true)
    setCancelError(null)
    setCancelResult(null)
    try {
      const result = await cancelQR(token, qrId)
      setCancelResult(result)
      return true
    } catch (err) {
      setCancelError(err.message)
      return false
    } finally {
      setCancelLoading(false)
    }
  }, [token])

  const resetCancel = useCallback(() => {
    setCancelResult(null)
    setCancelError(null)
  }, [])

  const resetStatus = useCallback(() => {
    setQrStatus(null)
    setStatusError(null)
  }, [])

  return {
    // Lista
    qrList, listLoading, listError, fetchQRList,
    // Estado
    qrStatus, statusLoading, statusError, fetchQRStatus, resetStatus,
    // Cancelar
    cancelResult, cancelLoading, cancelError, cancelQRById, resetCancel,
  }
}
