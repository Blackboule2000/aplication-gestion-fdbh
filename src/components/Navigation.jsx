import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const LINKS = [
  { to: '/', label: 'Tableau de bord', end: true },
  { to: '/benevoles', label: 'Bénévoles' },
  { to: '/stock', label: 'Stock' },
  { to: '/budget', label: 'Budget', roles: ['admin', 'pole'] },
  { to: '/artistes', label: 'Artistes' },
]

export default function Navigation() {
  const { user, logout, roleLabel, can } = useAuth()
  if (!user) return null

  return (
    <nav className="nav">
      <div className="nav-inner">
        <span className="nav-brand">FDBH 2026<small>25 & 26 juillet · Gremevilliers</small></span>
        {LINKS.filter(l => can(l.roles)).map(l => (
          <NavLink key={l.to} to={l.to} end={l.end}
            className={({ isActive }) => isActive ? 'active' : ''}>
            {l.label}
          </NavLink>
        ))}
        <div className="nav-user">
          <span>{user.name} <span className="badge badge-green">{roleLabel}</span></span>
          <button type="button" className="btn btn-sm btn-ghost" onClick={logout}>Déconnexion</button>
        </div>
      </div>
    </nav>
  )
}
