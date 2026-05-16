import { getStatus } from '../../utils/statusDictionary'

export function QRStatusBadge({ statusId }) {
  const status = getStatus(statusId)
  return (
    <span className={`badge ${status.cssClass}`}>
      <span className={`badge-dot ${status.dotClass}`} />
      {status.label}
    </span>
  )
}
