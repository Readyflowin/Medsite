import { Navigate } from 'react-router-dom'

import { site } from '../lib/site'

export function AuditPage() {
  return <Navigate to={site.auditOptionPath} replace />
}
