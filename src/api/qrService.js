import axios from 'axios'

const qrClient = axios.create({
  baseURL: '/qr-api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
})

/** Inyecta el Authorization header */
function authHeader(token) {
  return { headers: { Authorization: `Bearer ${token}` } }
}

/**
 * Obtiene la lista de QRs generados en un rango de fechas.
 * @param {string} token
 * @param {string} startDate - ISO date "YYYY-MM-DD"
 * @param {string} endDate   - ISO date "YYYY-MM-DD"
 * @returns {Promise<Array>}
 */
export async function getQRList(token, startDate, endDate) {
  const { data } = await qrClient.post(
    '/api/v1/main/getQRbyGenerationDateAsync',
    { startDate, endDate },
    authHeader(token)
  )

  if (!data.success && data.success !== undefined) {
    throw new Error(data.message || 'Error al obtener la lista de QRs')
  }

  // Puede venir en data.data o directamente como array
  return data.data ?? data.message ?? data ?? []
}

/**
 * Consulta el estado actual de un QR por su ID.
 * @param {string} token
 * @param {string} qrId
 * @returns {Promise<Object>}
 */
export async function getQRStatus(token, qrId) {
  const { data } = await qrClient.post(
    '/api/v1/main/getQRStatusAsync',
    { qrId },
    authHeader(token)
  )

  if (!data.success && data.success !== undefined) {
    throw new Error(data.message || 'Error al obtener estado del QR')
  }

  return data.data ?? data.message ?? data
}

/**
 * Cancela un QR de uso único antes de ser utilizado.
 * @param {string} token
 * @param {string} qrId
 * @returns {Promise<Object>}
 */
export async function cancelQR(token, qrId) {
  const { data } = await qrClient.post(
    '/api/v1/main/CancelQRByIdAsync',
    { qrId },
    authHeader(token)
  )

  if (!data.success && data.success !== undefined) {
    throw new Error(data.message || 'Error al cancelar el QR')
  }

  return data
}
