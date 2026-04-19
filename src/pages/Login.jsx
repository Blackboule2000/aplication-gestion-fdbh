import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Login() {
  const { user, login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('admin@fdbh.fr')
  const [password, setPassword] = useState('admin')
  const [error, setError] = useState(null)

  if (user) return <Navigate to="/" replace />

  const submit = (e) => {
    e.preventDefault()
    const r = login(email.trim(), password)
    if (!r.ok) setError(r.error)
    else nav('/')
  }

  return (
    <div style={{ maxWidth: 400, margin: '4rem auto' }}>
      <div className="card">
        <h1 className="green">FDBH 2026</h1>
        <p className="subtitle">La Fête du Bout du Haut — Console de gestion</p>
        <form onSubmit={submit}>
          <div className="field">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
          </div>
          <div className="field">
            <label>Mot de passe</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
          </div>
          {error && <div className="alert alert-red">{error}</div>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Connexion</button>
        </form>
        <div className="mt muted" style={{ fontSize: '.8rem' }}>
          <strong>Comptes de démo :</strong>
          <ul style={{ marginTop: '.4rem', paddingLeft: '1.2rem' }}>
            <li>admin@fdbh.fr / admin</li>
            <li>pole@fdbh.fr / pole</li>
            <li>benevole@fdbh.fr / benevole</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
