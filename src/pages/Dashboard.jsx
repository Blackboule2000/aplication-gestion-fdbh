import { Link } from 'react-router-dom'
import { useStore } from '../utils/storage'
import {
  SEED_VOLUNTEERS, SEED_ASSIGNMENTS, SEED_STOCK, SEED_BUDGET, SEED_ARTISTS,
  ZONES, SLOTS, FESTIVAL,
} from '../data/seed'
import { euros, sum, pct } from '../utils/format'
import { useAuth } from '../auth/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [volunteers] = useStore('volunteers', SEED_VOLUNTEERS)
  const [assignments] = useStore('assignments', SEED_ASSIGNMENTS)
  const [stock] = useStore('stock', SEED_STOCK)
  const [budget] = useStore('budget', SEED_BUDGET)
  const [artists] = useStore('artists', SEED_ARTISTS)

  const totalSlots = ZONES.length * SLOTS.length
  const filled = assignments.filter(a => a.volunteerIds.length >= 2).length
  const criticalStock = stock.filter(i => i.qty <= i.threshold)

  const depActual = sum(budget.filter(r => r.type === 'depense'), 'actual')
  const recActual = sum(budget.filter(r => r.type === 'recette'), 'actual')
  const solde = recActual - depActual
  const envelopeUsed = pct(depActual, FESTIVAL.budgetTotal)

  const headliner = artists.find(a => a.headliner)

  return (
    <div className="stack">
      <div>
        <h1>Bienvenue, <span className="green">{user?.name}</span></h1>
        <p className="subtitle">{FESTIVAL.name} — {FESTIVAL.place} · {FESTIVAL.dates.join(' & ')}</p>
      </div>

      {headliner && (
        <Link to={`/artistes/${headliner.id}`} className="spotlight" style={{ display: 'block' }}>
          <h2 style={{ color: 'var(--green)', fontSize: '1.6rem' }}>{headliner.name}</h2>
          <p className="muted">{headliner.genre} · {headliner.stage}</p>
          <div className="row mt-sm">
            <span className="badge badge-green">Set : {headliner.setDay} · {headliner.setStart}–{headliner.setEnd}</span>
            <span className="badge">Balances : {headliner.balanceStart}</span>
          </div>
        </Link>
      )}

      <div className="grid grid-4">
        <Link to="/benevoles" className="card kpi">
          <span className="kpi-label">Bénévoles</span>
          <span className="kpi-value">{volunteers.length}</span>
          <span className="kpi-sub">{filled}/{totalSlots} créneaux complets</span>
        </Link>
        <Link to="/stock" className="card kpi">
          <span className="kpi-label">Stock</span>
          <span className="kpi-value">{stock.length}</span>
          <span className={`kpi-sub ${criticalStock.length > 0 ? 'amber' : ''}`}>
            {criticalStock.length} alerte{criticalStock.length > 1 ? 's' : ''}
          </span>
        </Link>
        <Link to="/budget" className="card kpi">
          <span className="kpi-label">Budget — solde</span>
          <span className={`kpi-value ${solde >= 0 ? 'green' : 'red'}`}>{euros(solde)}</span>
          <span className="kpi-sub">enveloppe : {envelopeUsed}% consommée</span>
        </Link>
        <Link to="/artistes" className="card kpi">
          <span className="kpi-label">Artistes</span>
          <span className="kpi-value">{artists.length}</span>
          <span className="kpi-sub">{artists.filter(a => a.status === 'valide').length} Code Vert</span>
        </Link>
      </div>

      {criticalStock.length > 0 && (
        <div className="card">
          <h2>⚠ Alertes stock</h2>
          {criticalStock.slice(0, 4).map(i => (
            <div key={i.id} className={`alert ${i.qty === 0 ? 'alert-red' : 'alert-amber'}`}>
              <strong>{i.name}</strong>
              <span>— {i.qty} {i.unit} (seuil {i.threshold})</span>
            </div>
          ))}
          {criticalStock.length > 4 && (
            <Link to="/stock" className="btn btn-sm mt">Voir toutes les alertes →</Link>
          )}
        </div>
      )}

      <div className="card">
        <h2>Accès rapides</h2>
        <div className="row mt-sm">
          <Link to="/benevoles" className="btn">Planning bénévoles</Link>
          <Link to="/stock" className="btn">Inventaire</Link>
          <Link to="/budget" className="btn">Budget</Link>
          <Link to="/artistes" className="btn">Feuilles de route</Link>
        </div>
      </div>
    </div>
  )
}
