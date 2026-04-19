import { createContext, useContext, useEffect, useState } from 'react'

const AuthCtx = createContext(null)
const KEY = 'fdbh_session'

export const ROLES = {
  ADMIN: 'admin',
  POLE: 'pole',
  BENEVOLE: 'benevole',
}

const ROLE_LABELS = {
  admin: 'Administrateur',
  pole: 'Responsable de pôle',
  benevole: 'Bénévole',
}

// Comptes de démo - en prod, remplacer par Supabase Auth / Lucia Auth.
const DEMO_USERS = [
  { email: 'admin@fdbh.fr', password: 'admin', role: ROLES.ADMIN, name: 'Admin FDBH' },
  { email: 'pole@fdbh.fr', password: 'pole', role: ROLES.POLE, name: 'Resp. Buvette' },
  { email: 'benevole@fdbh.fr', password: 'benevole', role: ROLES.BENEVOLE, name: 'Bénévole' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {}
    setReady(true)
  }, [])

  const login = (email, password) => {
    const u = DEMO_USERS.find(x => x.email === email && x.password === password)
    if (!u) return { ok: false, error: 'Identifiants invalides' }
    const session = { email: u.email, role: u.role, name: u.name }
    localStorage.setItem(KEY, JSON.stringify(session))
    setUser(session)
    return { ok: true }
  }

  const logout = () => {
    localStorage.removeItem(KEY)
    setUser(null)
  }

  const can = (allowedRoles) => {
    if (!user) return false
    if (!allowedRoles || allowedRoles.length === 0) return true
    return allowedRoles.includes(user.role)
  }

  return (
    <AuthCtx.Provider value={{ user, ready, login, logout, can, roleLabel: user ? ROLE_LABELS[user.role] : null }}>
      {children}
    </AuthCtx.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthCtx)
  if (!ctx) throw new Error('useAuth hors AuthProvider')
  return ctx
}
