import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function ProtectedRoute({ children, roles }) {
  const { user, ready, can } = useAuth()
  if (!ready) return null
  if (!user) return <Navigate to="/login" replace />
  if (roles && !can(roles)) {
    return (
      <div className="card">
        <h2>Accès refusé</h2>
        <p className="muted">Votre rôle ne permet pas d'accéder à cette page.</p>
      </div>
    )
  }
  return children
}
