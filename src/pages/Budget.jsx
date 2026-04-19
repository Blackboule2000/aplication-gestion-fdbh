import { useMemo } from 'react'
import { useStore } from '../utils/storage'
import { SEED_BUDGET, FESTIVAL } from '../data/seed'
import { euros, sum, pct } from '../utils/format'
import { useAuth } from '../auth/AuthContext'

export default function Budget() {
  const { can } = useAuth()
  const editable = can(['admin'])
  const [rows, setRows] = useStore('budget', SEED_BUDGET)

  const depenses = rows.filter(r => r.type === 'depense')
  const recettes = rows.filter(r => r.type === 'recette')

  const depPlanned = sum(depenses, 'planned')
  const depActual = sum(depenses, 'actual')
  const recPlanned = sum(recettes, 'planned')
  const recActual = sum(recettes, 'actual')

  const soldePrev = recPlanned - depPlanned
  const soldeActuel = recActual - depActual
  const envelope = FESTIVAL.budgetTotal
  const envelopeUsed = pct(depActual, envelope)

  const barClass = (p) => p >= 95 ? 'bar danger' : p >= 80 ? 'bar warn' : 'bar'

  const updateActual = (id, value) => {
    if (!editable) return
    setRows(prev => prev.map(r => r.id === id ? { ...r, actual: Number(value) || 0 } : r))
  }

  const Section = ({ title, items, sign }) => (
    <div className="card">
      <h2>{title}</h2>
      <table className="table">
        <thead><tr>
          <th>Poste</th><th>Prévu</th><th>Réel</th><th style={{ width: 140 }}>Progression</th><th>Écart</th>
        </tr></thead>
        <tbody>
          {items.map(r => {
            const p = pct(r.actual, r.planned)
            const delta = sign * (r.actual - r.planned)
            return (
              <tr key={r.id}>
                <td>{r.category}</td>
                <td>{euros(r.planned)}</td>
                <td>
                  {editable ? (
                    <input type="number" value={r.actual} min="0"
                      onChange={e => updateActual(r.id, e.target.value)}
                      style={{ width: 100, background: 'var(--bg-alt)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 6, padding: '.3rem .5rem' }} />
                  ) : euros(r.actual)}
                </td>
                <td>
                  <div className={barClass(p)}><span style={{ width: Math.min(100, p) + '%' }} /></div>
                  <span className="muted" style={{ fontSize: '.75rem' }}>{p}%</span>
                </td>
                <td className={delta >= 0 ? 'green' : 'red'}>{delta >= 0 ? '+' : ''}{euros(delta)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="stack">
      <div>
        <h1>Budget — Suivi temps réel</h1>
        <p className="subtitle">Enveloppe globale : <strong className="green">{euros(envelope)}</strong> · {FESTIVAL.dates.join(' & ')}</p>
      </div>

      <div className="grid grid-4">
        <div className="card kpi">
          <span className="kpi-label">Dépenses (réel)</span>
          <span className="kpi-value red">{euros(depActual)}</span>
          <span className="kpi-sub">sur {euros(depPlanned)} prévu</span>
        </div>
        <div className="card kpi">
          <span className="kpi-label">Recettes (réel)</span>
          <span className="kpi-value green">{euros(recActual)}</span>
          <span className="kpi-sub">sur {euros(recPlanned)} prévu</span>
        </div>
        <div className="card kpi">
          <span className="kpi-label">Solde actuel</span>
          <span className={`kpi-value ${soldeActuel >= 0 ? 'green' : 'red'}`}>{euros(soldeActuel)}</span>
          <span className="kpi-sub">prévisionnel : {euros(soldePrev)}</span>
        </div>
        <div className="card kpi">
          <span className="kpi-label">Enveloppe consommée</span>
          <span className="kpi-value">{envelopeUsed}%</span>
          <div className={barClass(envelopeUsed)}><span style={{ width: Math.min(100, envelopeUsed) + '%' }} /></div>
        </div>
      </div>

      <Section title="Dépenses" items={depenses} sign={-1} />
      <Section title="Recettes" items={recettes} sign={1} />

      {!editable && <p className="muted" style={{ fontSize: '.85rem' }}>Modification réservée aux administrateurs.</p>}
    </div>
  )
}
