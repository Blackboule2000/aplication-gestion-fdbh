import { useMemo, useState } from 'react'
import { useStore } from '../utils/storage'
import { SEED_STOCK } from '../data/seed'
import { euros } from '../utils/format'
import { useAuth } from '../auth/AuthContext'

const CATEGORIES = ['Toutes', 'Boissons', 'Nourriture', 'Consommables', 'Merchandising']

export default function Stock() {
  const { can } = useAuth()
  const editable = can(['admin', 'pole'])
  const [items, setItems] = useStore('stock', SEED_STOCK)
  const [filter, setFilter] = useState('Toutes')

  const filtered = filter === 'Toutes' ? items : items.filter(i => i.category === filter)
  const critical = useMemo(() => items.filter(i => i.qty <= i.threshold), [items])
  const totalValue = useMemo(() => items.reduce((t, i) => t + i.qty * i.price, 0), [items])

  const statusOf = (i) => {
    if (i.qty === 0) return { cls: 'badge-red', label: 'Rupture' }
    if (i.qty <= i.threshold) return { cls: 'badge-amber', label: 'Seuil critique' }
    return { cls: 'badge-green', label: 'OK' }
  }

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, qty: Math.max(0, it.qty + delta) } : it))
  }
  const removeItem = (id) => setItems(prev => prev.filter(it => it.id !== id))
  const addItem = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setItems(prev => [...prev, {
      id: 'st_' + Date.now(),
      name: f.get('name'),
      category: f.get('category'),
      qty: Number(f.get('qty')) || 0,
      unit: f.get('unit') || 'u',
      threshold: Number(f.get('threshold')) || 0,
      price: Number(f.get('price')) || 0,
    }])
    e.currentTarget.reset()
  }

  return (
    <div className="stack">
      <div>
        <h1>Stock & marchandises</h1>
        <p className="subtitle">Suivi temps réel — boissons, nourriture, consommables, merchandising</p>
      </div>

      <div className="grid grid-4">
        <div className="card kpi"><span className="kpi-label">Références</span><span className="kpi-value">{items.length}</span></div>
        <div className="card kpi"><span className="kpi-label">Valeur stock</span><span className="kpi-value">{euros(totalValue)}</span></div>
        <div className="card kpi"><span className="kpi-label">Alertes</span><span className="kpi-value amber">{critical.length}</span></div>
        <div className="card kpi"><span className="kpi-label">Ruptures</span><span className="kpi-value red">{items.filter(i => i.qty === 0).length}</span></div>
      </div>

      {critical.length > 0 && (
        <div className="card">
          <h2>⚠ Alertes seuil critique</h2>
          {critical.map(i => (
            <div key={i.id} className={`alert ${i.qty === 0 ? 'alert-red' : 'alert-amber'}`}>
              <strong>{i.name}</strong>
              <span>— {i.qty} {i.unit} (seuil {i.threshold})</span>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="between mb">
          <h2>Inventaire</h2>
          <div className="row">
            {CATEGORIES.map(c => (
              <button key={c} type="button" className={`btn btn-sm ${filter === c ? 'btn-primary' : ''}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead><tr>
              <th>Article</th><th>Cat.</th><th>Qté</th><th>Seuil</th><th>P.U.</th><th>Valeur</th><th>Statut</th>{editable && <th></th>}
            </tr></thead>
            <tbody>
              {filtered.map(i => {
                const s = statusOf(i)
                return (
                  <tr key={i.id}>
                    <td>{i.name}</td>
                    <td><span className="badge">{i.category}</span></td>
                    <td>
                      {editable ? (
                        <div className="row" style={{ gap: '.25rem' }}>
                          <button type="button" className="btn btn-sm" onClick={() => updateQty(i.id, -1)}>−</button>
                          <strong style={{ minWidth: 40, textAlign: 'center' }}>{i.qty} {i.unit}</strong>
                          <button type="button" className="btn btn-sm" onClick={() => updateQty(i.id, +1)}>+</button>
                        </div>
                      ) : `${i.qty} ${i.unit}`}
                    </td>
                    <td>{i.threshold}</td>
                    <td>{euros(i.price)}</td>
                    <td>{euros(i.qty * i.price)}</td>
                    <td><span className={`badge ${s.cls}`}>{s.label}</span></td>
                    {editable && <td><button type="button" className="btn btn-sm btn-ghost red" onClick={() => removeItem(i.id)}>Suppr.</button></td>}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {editable && (
          <form onSubmit={addItem} className="mt">
            <h3>Ajouter un article</h3>
            <div className="grid grid-3">
              <div className="field"><label>Nom</label><input name="name" required /></div>
              <div className="field"><label>Catégorie</label>
                <select name="category">{CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}</select>
              </div>
              <div className="field"><label>Quantité</label><input name="qty" type="number" min="0" defaultValue="0" /></div>
              <div className="field"><label>Unité</label><input name="unit" defaultValue="u" /></div>
              <div className="field"><label>Seuil critique</label><input name="threshold" type="number" min="0" defaultValue="0" /></div>
              <div className="field"><label>Prix unitaire (€)</label><input name="price" type="number" min="0" step="0.01" defaultValue="0" /></div>
            </div>
            <button className="btn btn-primary" type="submit">Ajouter</button>
          </form>
        )}
      </div>
    </div>
  )
}
