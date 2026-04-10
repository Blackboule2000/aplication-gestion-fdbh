import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getAdherentById, deleteAdherent } from '../utils/storage'

const s = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1rem 0' },
  title: { fontSize: '1.4rem', fontWeight: '700', color: '#1e3a8a' },
  back: { color: '#1e40af', fontSize: '0.9rem', fontWeight: '500' },
  card: { backgroundColor: '#fff', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', marginBottom: '1rem' },
  avatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#1e40af',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: '700',
    marginBottom: '0.75rem',
  },
  name: { fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.25rem' },
  badge: {
    display: 'inline-block',
    padding: '0.2rem 0.7rem',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
  },
  field: { marginBottom: '0.75rem' },
  fieldLabel: { fontSize: '0.8rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' },
  fieldValue: { fontSize: '0.95rem', color: '#111827' },
  divider: { height: '1px', backgroundColor: '#f3f4f6', margin: '0.75rem 0' },
  btnRow: { display: 'flex', gap: '0.75rem' },
  editBtn: {
    flex: 1,
    padding: '0.85rem',
    backgroundColor: '#1e40af',
    color: '#fff',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    textAlign: 'center',
  },
  deleteBtn: {
    flex: 1,
    padding: '0.85rem',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
  },
}

function Field({ label, value }) {
  if (!value) return null
  return (
    <div style={s.field}>
      <div style={s.fieldLabel}>{label}</div>
      <div style={s.fieldValue}>{value}</div>
    </div>
  )
}

export default function MemberDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [adherent, setAdherent] = useState(null)

  useEffect(() => {
    setAdherent(getAdherentById(id))
  }, [id])

  function handleDelete() {
    if (confirm(`Supprimer ${adherent.prenom} ${adherent.nom} ?`)) {
      deleteAdherent(id)
      navigate('/adherents')
    }
  }

  if (!adherent) {
    return <div style={{ textAlign: 'center', color: '#9ca3af', padding: '3rem 1rem' }}>Adhérent introuvable.</div>
  }

  const initials = `${adherent.prenom?.[0] || ''}${adherent.nom?.[0] || ''}`.toUpperCase()
  const isActif = adherent.statut === 'actif'
  const dateNaiss = adherent.dateNaissance
    ? new Date(adherent.dateNaissance).toLocaleDateString('fr-FR')
    : null

  return (
    <div>
      <div style={s.header}>
        <Link to="/adherents" style={s.back}>← Retour</Link>
      </div>

      <div style={s.card}>
        <div style={s.avatar}>{initials}</div>
        <div style={s.name}>{adherent.prenom} {adherent.nom}</div>
        <span style={{
          ...s.badge,
          backgroundColor: isActif ? '#dcfce7' : '#f3f4f6',
          color: isActif ? '#16a34a' : '#6b7280',
        }}>
          {isActif ? 'Actif' : 'Inactif'}
        </span>

        <div style={s.divider} />

        <Field label="Email" value={adherent.email} />
        <Field label="Téléphone" value={adherent.telephone} />
        <Field label="Date de naissance" value={dateNaiss} />
        <Field label="Adresse" value={adherent.adresse} />
        <Field label="Club" value={adherent.club} />
        <Field label="N° Licence" value={adherent.licence} />
        {adherent.notes && (
          <>
            <div style={s.divider} />
            <Field label="Notes" value={adherent.notes} />
          </>
        )}
      </div>

      <div style={s.btnRow}>
        <Link to={`/adherents/${id}/modifier`} style={s.editBtn}>Modifier</Link>
        <button style={s.deleteBtn} onClick={handleDelete}>Supprimer</button>
      </div>
    </div>
  )
}
