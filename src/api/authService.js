import axios from 'axios'

const authClient = axios.create({
  baseURL: '/auth-api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

/**
 * Genera un Bearer Token con las credenciales del BNB.
 * @param {string} accountId
 * @param {string} authorizationId
 * @returns {Promise<string>} El token JWT
 */
export async function generateToken(accountId, authorizationId) {
  const { data } = await authClient.post('/api/v1/auth/token', {
    accountId,
    authorizationId,
  })

  if (!data.success) {
    throw new Error(data.message || 'Error al generar el token')
  }

  // El mensaje contiene el token JWT directamente
  return data.message
}

/**
 * Actualiza las credenciales de autorización.
 * @param {string} token
 * @param {string} accountId
 * @param {string} currentAuthorizationId
 * @param {string} newAuthorizationId
 */
export async function updateCredentials(token, accountId, currentAuthorizationId, newAuthorizationId) {
  const { data } = await authClient.post(
    '/api/v1/auth/UpdateCredentials',
    { accountId, currentAuthorizationId, newAuthorizationId },
    { headers: { Authorization: `Bearer ${token}` } }
  )

  if (!data.success) {
    throw new Error(data.message || 'Error al actualizar credenciales')
  }

  return data
}
