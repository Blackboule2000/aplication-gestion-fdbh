import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAdherents, deleteAdherent } from '../utils/storage'

const s = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1rem 0' },
  title: { fontSize: '1.4rem', fontWeight: '700', color: '#1e3a8a' },
  btn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#1e40af',
    color: '#fff',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: '600',
    textDecoration: 'none',
  },
  search: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '10px',
    border: '1px solid #e5e7eb',
    fontSize: '1rem',
    marginBottom: '1rem',
    backgroundColor: '#fff',
    outline: 'none',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '1rem',
    marginBottom: '0.75rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontWeight: '600', fontSize: '1rem' },
  meta: { fontSize: '0.82rem', color: '#6b7280', marginTop: '0.2rem' },
  badge: {
    padding: '0.2rem 0.6rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  actions: { display: 'flex', gap: '0.5rem', marginTop: '0.75rem' },
  editBtn: {
    padding: '0.4rem 0.8rem',
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    borderRadius: '6px',
    fontSize: '0.82rem',
    fontWeight: '500',
  },
  deleteBtn: {
    padding: '0.4rem 0.8rem',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    borderRadius: '6px',
    fontSize: '0.82rem',
    fontWeight: '500',
  },
  empty: { textAlign: 'center', color: '#9ca3af', padding: '3rem 1rem' },
}

export default function Members() {
  const [adherents, setAdherents] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    setAdherents(getAdherents())
  }, [])

  function handleDelete(id, nom, prenom) {
    if (confirm(`Supprimer ${prenom} ${nom} ?`)) {
      deleteAdherent(id)
      setAdherents(getAdherents())
    }
  }

  const filtered = adherents.filter(a =>
    `${a.prenom} ${a.nom} ${a.email} ${a.club}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div style={s.header}>
        <h1 style={s.title}>Adhérents</h1>
        <Link to="/adherents/nouveau" style={s.btn}>+ Nouveau</Link>
      </div>

      <input
        style={s.search}
        placeholder="Rechercher un adhérent..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <div style={s.empty}>
          {adherents.length === 0
            ? 'Aucun adhérent enregistré.\nAjoutez votre premier adhérent !'
            : 'Aucun résultat pour cette recherche.'}
        </div>
      ) : (
        filtered.map(a => (
          <div key={a.id} style={s.card}>
            <div style={{ flex: 1 }}>
              <Link to={`/adherents/${a.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={s.name}>{a.prenom} {a.nom}</div>
                <div style={s.meta}>{a.club && `${a.club} · `}{a.email}</div>
              </Link>
              <div style={s.actions}>
                <Link to={`/adherents/${a.id}/modifier`} style={s.editBtn}>Modifier</Link>
                <button style={s.deleteBtn} onClick={() => handleDelete(a.id, a.nom, a.prenom)}>
                  Supprimer
                </button>
              </div>
            </div>
            <span style={{
              ...s.badge,
              backgroundColor: a.statut === 'actif' ? '#dcfce7' : '#f3f4f6',
              color: a.statut === 'actif' ? '#16a34a' : '#6b7280',
            }}>
              {a.statut === 'actif' ? 'Actif' : 'Inactif'}
            </span>
          </div>
        ))
      )}
    </div>
  )
}
