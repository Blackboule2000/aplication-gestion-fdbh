import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAdherents } from '../utils/storage'

const s = {
  title: { fontSize: '1.4rem', fontWeight: '700', margin: '1rem 0', color: '#1e3a8a' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '1.2rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  cardNum: { fontSize: '2rem', fontWeight: '800', color: '#1e40af' },
  cardLabel: { fontSize: '0.85rem', color: '#6b7280', marginTop: '0.25rem' },
  section: { backgroundColor: '#fff', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '1rem' },
  sectionTitle: { fontWeight: '600', marginBottom: '0.75rem', color: '#374151' },
  btn: {
    display: 'block',
    width: '100%',
    padding: '0.85rem',
    backgroundColor: '#1e40af',
    color: '#fff',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: '1rem',
  },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #f3f4f6' },
  name: { fontWeight: '500' },
  date: { fontSize: '0.8rem', color: '#9ca3af' },
  empty: { color: '#9ca3af', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' },
}

export default function Dashboard() {
  const [adherents, setAdherents] = useState([])

  useEffect(() => {
    setAdherents(getAdherents())
  }, [])

  const actifs = adherents.filter(a => a.statut === 'actif').length
  const recents = [...adherents]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  return (
    <div>
      <h1 style={s.title}>Tableau de bord</h1>

      <div style={s.grid}>
        <div style={s.card}>
          <div style={s.cardNum}>{adherents.length}</div>
          <div style={s.cardLabel}>Total adhérents</div>
        </div>
        <div style={s.card}>
          <div style={{ ...s.cardNum, color: '#16a34a' }}>{actifs}</div>
          <div style={s.cardLabel}>Actifs</div>
        </div>
      </div>

      <div style={s.section}>
        <div style={s.sectionTitle}>Derniers adhérents inscrits</div>
        {recents.length === 0 ? (
          <div style={s.empty}>Aucun adhérent enregistré</div>
        ) : (
          recents.map(a => (
            <Link to={`/adherents/${a.id}`} key={a.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={s.row}>
                <span style={s.name}>{a.prenom} {a.nom}</span>
                <span style={s.date}>{new Date(a.createdAt).toLocaleDateString('fr-FR')}</span>
              </div>
            </Link>
          ))
        )}
      </div>

      <Link to="/adherents/nouveau" style={s.btn}>
        + Nouvel adhérent
      </Link>
    </div>
  )
}
