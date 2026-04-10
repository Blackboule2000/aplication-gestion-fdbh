import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const s = {
  form: { backgroundColor: '#fff', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
  group: { marginBottom: '1rem' },
  label: { display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.4rem' },
  input: {
    width: '100%',
    padding: '0.75rem',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '1rem',
    outline: 'none',
    backgroundColor: '#f9fafb',
    transition: 'border-color 0.15s',
  },
  select: {
    width: '100%',
    padding: '0.75rem',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '1rem',
    outline: 'none',
    backgroundColor: '#f9fafb',
    appearance: 'none',
  },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' },
  btnRow: { display: 'flex', gap: '0.75rem', marginTop: '1.5rem' },
  submit: {
    flex: 1,
    padding: '0.85rem',
    backgroundColor: '#1e40af',
    color: '#fff',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
  },
  cancel: {
    flex: 1,
    padding: '0.85rem',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
  },
}

const EMPTY = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  dateNaissance: '',
  adresse: '',
  club: '',
  licence: '',
  statut: 'actif',
  notes: '',
}

export default function MemberForm({ initial = EMPTY, onSubmit, submitLabel = 'Enregistrer' }) {
  const [form, setForm] = useState(initial)
  const navigate = useNavigate()

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form style={s.form} onSubmit={handleSubmit}>
      <div style={s.row}>
        <div style={s.group}>
          <label style={s.label}>Prénom *</label>
          <input style={s.input} required value={form.prenom} onChange={e => set('prenom', e.target.value)} />
        </div>
        <div style={s.group}>
          <label style={s.label}>Nom *</label>
          <input style={s.input} required value={form.nom} onChange={e => set('nom', e.target.value)} />
        </div>
      </div>

      <div style={s.group}>
        <label style={s.label}>Email</label>
        <input style={s.input} type="email" value={form.email} onChange={e => set('email', e.target.value)} />
      </div>

      <div style={s.group}>
        <label style={s.label}>Téléphone</label>
        <input style={s.input} type="tel" value={form.telephone} onChange={e => set('telephone', e.target.value)} />
      </div>

      <div style={s.group}>
        <label style={s.label}>Date de naissance</label>
        <input style={s.input} type="date" value={form.dateNaissance} onChange={e => set('dateNaissance', e.target.value)} />
      </div>

      <div style={s.group}>
        <label style={s.label}>Adresse</label>
        <input style={s.input} value={form.adresse} onChange={e => set('adresse', e.target.value)} />
      </div>

      <div style={s.row}>
        <div style={s.group}>
          <label style={s.label}>Club</label>
          <input style={s.input} value={form.club} onChange={e => set('club', e.target.value)} />
        </div>
        <div style={s.group}>
          <label style={s.label}>N° Licence</label>
          <input style={s.input} value={form.licence} onChange={e => set('licence', e.target.value)} />
        </div>
      </div>

      <div style={s.group}>
        <label style={s.label}>Statut</label>
        <select style={s.select} value={form.statut} onChange={e => set('statut', e.target.value)}>
          <option value="actif">Actif</option>
          <option value="inactif">Inactif</option>
        </select>
      </div>

      <div style={s.group}>
        <label style={s.label}>Notes</label>
        <textarea
          style={{ ...s.input, resize: 'vertical', minHeight: '80px' }}
          value={form.notes}
          onChange={e => set('notes', e.target.value)}
        />
      </div>

      <div style={s.btnRow}>
        <button type="button" style={s.cancel} onClick={() => navigate(-1)}>Annuler</button>
        <button type="submit" style={s.submit}>{submitLabel}</button>
      </div>
    </form>
  )
}
