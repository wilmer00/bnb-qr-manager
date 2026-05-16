/** Diccionario statusId → { label, cssClass, dotClass, icon } */
export const STATUS_MAP = {
  1: { label: 'No Usado',  cssClass: 'badge-unused',  dotClass: 'dot-unused',  icon: '🔵' },
  2: { label: 'Usado',     cssClass: 'badge-used',    dotClass: 'dot-used',    icon: '🟢' },
  3: { label: 'Expirado',  cssClass: 'badge-expired', dotClass: 'dot-expired', icon: '🟡' },
  4: { label: 'Con Error', cssClass: 'badge-error',   dotClass: 'dot-error',   icon: '🔴' },
}

export function getStatus(statusId) {
  return STATUS_MAP[statusId] ?? { label: `Estado ${statusId}`, cssClass: 'badge-error', dotClass: 'dot-error', icon: '❓' }
}
