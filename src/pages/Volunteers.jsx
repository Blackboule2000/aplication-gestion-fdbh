import { useMemo, useState } from 'react'
import { useStore } from '../utils/storage'
import { ZONES, SLOTS, SEED_VOLUNTEERS, SEED_ASSIGNMENTS } from '../data/seed'
import { useAuth } from '../auth/AuthContext'

const TARGET_PER_SLOT = 2 // seuil "complet"

export default function Volunteers() {
  const { can } = useAuth()
  const editable = can(['admin', 'pole'])

  const [volunteers, setVolunteers] = useStore('volunteers', SEED_VOLUNTEERS)
  const [assignments, setAssignments] = useStore('assignments', SEED_ASSIGNMENTS)
  const [activeCell, setActiveCell] = useState(null) // { zoneId, slotId }

  const assignMap = useMemo(() => {
    const m = {}
    for (const a of assignments) m[`${a.zoneId}|${a.slotId}`] = a
    return m
  }, [assignments])

  const totalSlots = ZONES.length * SLOTS.length
  const filled = assignments.filter(a => a.volunteerIds.length >= TARGET_PER_SLOT).length
  const partial = assignments.filter(a => a.volunteerIds.length > 0 && a.volunteerIds.length < TARGET_PER_SLOT).length
  const empty = totalSlots - filled - partial

  const toggleAssign = (zoneId, slotId, volunteerId) => {
    if (!editable) return
    setAssignments(prev => {
      const key = `${zoneId}|${slotId}`
      const existing = prev.find(a => a.zoneId === zoneId && a.slotId === slotId)
      if (!existing) {
        return [...prev, { id: 'a_' + Date.now(), zoneId, slotId, volunteerIds: [volunteerId] }]
      }
      const has = existing.volunteerIds.includes(volunteerId)
      const nextIds = has
        ? existing.volunteerIds.filter(id => id !== volunteerId)
        : [...existing.volunteerIds, volunteerId]
      return prev.map(a => a.zoneId === zoneId && a.slotId === slotId ? { ...a, volunteerIds: nextIds } : a)
    })
  }

  const addVolunteer = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const v = {
      id: 'v_' + Date.now(),
      name: form.get('name'),
      phone: form.get('phone'),
      role: form.get('role') || 'Bénévole',
      zonePref: form.get('zonePref'),
    }
    setVolunteers(prev => [...prev, v])
    e.currentTarget.reset()
  }

  const cellClass = (a) => {
    if (!a || a.volunteerIds.length === 0) return 'cell slot-empty'
    if (a.volunteerIds.length >= TARGET_PER_SLOT) return 'cell slot-filled'
    return 'cell slot-partial'
  }

  return (
    <div className="stack">
      <div>
        <h1>Bénévoles</h1>
        <p className="subtitle">Planning par créneaux et zones — seuil : {TARGET_PER_SLOT} bénévoles/créneau</p>
      </div>

      <div className="grid grid-4">
        <div className="card kpi"><span className="kpi-label">Équipe</span><span className="kpi-value">{volunteers.length}</span><span className="kpi-sub">bénévoles inscrits</span></div>
        <div className="card kpi"><span className="kpi-label">Créneaux complets</span><span className="kpi-value green">{filled}</span><span className="kpi-sub">/ {totalSlots}</span></div>
        <div className="card kpi"><span className="kpi-label">Partiellement couverts</span><span className="kpi-value amber">{partial}</span></div>
        <div className="card kpi"><span className="kpi-label">À pourvoir</span><span className="kpi-value red">{empty}</span></div>
      </div>

      <div className="card">
        <div className="between mb">
          <h2>Planning 25 & 26 juillet 2026</h2>
          <div className="row" style={{ fontSize: '.8rem' }}>
            <span className="badge badge-green">Complet</span>
            <span className="badge badge-amber">Partiel</span>
            <span className="badge">Vide</span>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <div className="planning" style={{ '--slots': SLOTS.length }}>
            <div className="cell head">Zone</div>
            {SLOTS.map(s => (
              <div key={s.id} className="cell head">
                <div>{s.day}</div>
                <div>{s.label}</div>
              </div>
            ))}
            {ZONES.flatMap(z => [
              <div key={`h-${z.id}`} className="cell zone" style={{ color: z.color }}>{z.label}</div>,
              ...SLOTS.map(s => {
                const a = assignMap[`${z.id}|${s.id}`]
                const count = a?.volunteerIds.length || 0
                const isActive = activeCell?.zoneId === z.id && activeCell?.slotId === s.id
                return (
                  <button
                    key={z.id + s.id}
                    type="button"
                    onClick={() => setActiveCell(isActive ? null : { zoneId: z.id, slotId: s.id })}
                    className={cellClass(a)}
                    style={{ border: 0, color: 'inherit', textAlign: 'left', outline: isActive ? '2px solid var(--green)' : 'none' }}
                  >
                    {count > 0 ? `${count} / ${TARGET_PER_SLOT}` : '—'}
                  </button>
                )
              }),
            ])}
          </div>
        </div>

        {activeCell && (
          <div className="mt card" style={{ background: 'var(--bg-alt)' }}>
            <h3>
              {ZONES.find(z => z.id === activeCell.zoneId)?.label} —{' '}
              {SLOTS.find(s => s.id === activeCell.slotId)?.day}{' '}
              {SLOTS.find(s => s.id === activeCell.slotId)?.label}
            </h3>
            <p className="muted mb" style={{ fontSize: '.85rem' }}>
              {editable ? 'Cliquez pour assigner ou retirer un bénévole.' : 'Lecture seule — contactez un responsable pour modifier.'}
            </p>
            <div className="row">
              {volunteers.map(v => {
                const a = assignMap[`${activeCell.zoneId}|${activeCell.slotId}`]
                const assigned = a?.volunteerIds.includes(v.id)
                return (
                  <button
                    key={v.id}
                    type="button"
                    disabled={!editable}
                    className={`btn btn-sm ${assigned ? 'btn-primary' : ''}`}
                    onClick={() => toggleAssign(activeCell.zoneId, activeCell.slotId, v.id)}
                  >
                    {assigned ? '✓ ' : ''}{v.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h2>Équipe bénévole</h2>
        <table className="table">
          <thead><tr><th>Nom</th><th>Téléphone</th><th>Rôle</th><th>Zone préférée</th></tr></thead>
          <tbody>
            {volunteers.map(v => (
              <tr key={v.id}>
                <td>{v.name}</td>
                <td>{v.phone}</td>
                <td>{v.role}</td>
                <td>{ZONES.find(z => z.id === v.zonePref)?.label || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {editable && (
          <form onSubmit={addVolunteer} className="mt">
            <h3>Ajouter un bénévole</h3>
            <div className="grid grid-2">
              <div className="field"><label>Nom</label><input name="name" required /></div>
              <div className="field"><label>Téléphone</label><input name="phone" /></div>
              <div className="field"><label>Rôle</label>
                <select name="role"><option>Bénévole</option><option>Responsable</option></select>
              </div>
              <div className="field"><label>Zone préférée</label>
                <select name="zonePref">
                  {ZONES.map(z => <option key={z.id} value={z.id}>{z.label}</option>)}
                </select>
              </div>
            </div>
            <button className="btn btn-primary" type="submit">Ajouter</button>
          </form>
        )}
      </div>
    </div>
  )
}
