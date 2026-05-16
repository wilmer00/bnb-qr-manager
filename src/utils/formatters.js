/**
 * Formatea una fecha ISO a "DD/MM/YYYY HH:MM"
 */
export function formatDateTime(isoString) {
  if (!isoString) return '—'
  try {
    const d = new Date(isoString)
    return d.toLocaleString('es-BO', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  } catch {
    return isoString
  }
}

/**
 * Formatea un monto con su moneda
 */
export function formatAmount(amount, currency = 'BOB') {
  if (amount == null) return '—'
  return new Intl.NumberFormat('es-BO', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount) + ' ' + currency
}

/**
 * Trunca un string largo para mostrarlo en tabla
 */
export function truncate(str, max = 30) {
  if (!str) return '—'
  return str.length > max ? str.slice(0, max) + '…' : str
}

/**
 * Devuelve la fecha actual en formato YYYY-MM-DD
 */
export function todayISO() {
  return new Date().toISOString().split('T')[0]
}

/**
 * Devuelve hace N días en formato YYYY-MM-DD
 */
export function daysAgoISO(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}
