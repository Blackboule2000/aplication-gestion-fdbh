import { Link } from 'react-router-dom'
import { useStore } from '../utils/storage'
import { SEED_ARTISTS } from '../data/seed'

const STATUS_MAP = {
  valide: { label: 'Code Vert — validé', cls: 'badge-green' },
  attente: { label: 'En attente', cls: 'badge-amber' },
  refuse: { label: 'Refusé', cls: 'badge-red' },
}

export default function Artists() {
  const [artists] = useStore('artists', SEED_ARTISTS)

  const headliner = artists.find(a => a.headliner)
  const mainStage = artists.filter(a => a.stage === 'Scène principale' && !a.headliner)
  const family = artists.filter(a => a.stage.includes('Famille') || a.stage.includes('Déambulation'))
  const offstage = artists.filter(a => a.stage.includes('Off-stage'))

  const byDay = (list) => ({
    '25/07': list.filter(a => a.setDay === '25/07'),
    '26/07': list.filter(a => a.setDay === '26/07'),
  })

  return (
    <div className="stack">
      <div>
        <h1>Artistes — Feuilles de route</h1>
        <p className="subtitle">Programmation validée (Code Vert). Balances et catering par artiste.</p>
      </div>

      {headliner && (
        <Link to={`/artistes/${headliner.id}`} className="spotlight" style={{ display: 'block' }}>
          <h2 style={{ color: 'var(--green)', fontSize: '1.6rem' }}>{headliner.name}</h2>
          <p className="muted" style={{ marginBottom: '.4rem' }}>{headliner.genre} · {headliner.stage}</p>
          <div className="row">
            <span className="badge badge-green">{STATUS_MAP[headliner.status].label}</span>
            <span className="badge">Set : {headliner.setDay} {headliner.setStart}–{headliner.setEnd}</span>
            <span className="badge">Balances : {headliner.balanceStart}–{headliner.balanceEnd}</span>
          </div>
        </Link>
      )}

      <Group title="Scène principale" list={mainStage} />
      <Group title="Espace Famille / Déambulation" list={family} />
      <Group title="Off-stage" list={offstage} />
    </div>
  )
}

function Group({ title, list }) {
  if (list.length === 0) return null
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="grid grid-2">
        {list.map(a => (
          <Link key={a.id} to={`/artistes/${a.id}`} className="card" style={{ background: 'var(--bg-alt)', display: 'block' }}>
            <div className="between">
              <h3>{a.name}</h3>
              <span className={`badge ${STATUS_MAP[a.status].cls}`}>{STATUS_MAP[a.status].label}</span>
            </div>
            <p className="muted" style={{ fontSize: '.85rem' }}>{a.genre}</p>
            <div className="row mt-sm" style={{ fontSize: '.8rem' }}>
              <span className="badge">{a.setDay} · {a.setStart}–{a.setEnd}</span>
              {a.balanceStart !== '—' && <span className="badge">Balance {a.balanceStart}</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
