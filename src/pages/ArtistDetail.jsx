import { Link, useParams } from 'react-router-dom'
import { useStore } from '../utils/storage'
import { SEED_ARTISTS } from '../data/seed'

export default function ArtistDetail() {
  const { id } = useParams()
  const [artists] = useStore('artists', SEED_ARTISTS)
  const a = artists.find(x => x.id === id)

  if (!a) return (
    <div className="card">
      <p>Artiste introuvable.</p>
      <Link to="/artistes" className="btn mt">← Retour</Link>
    </div>
  )

  const Block = ({ label, value }) => (
    <div>
      <div className="muted" style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.04em' }}>{label}</div>
      <div style={{ fontSize: '1rem', fontWeight: 500 }}>{value}</div>
    </div>
  )

  return (
    <div className="stack">
      <div><Link to="/artistes" className="muted">← Retour à la programmation</Link></div>

      <div className={a.headliner ? 'spotlight' : 'card'}>
        <div className="between">
          <div>
            <h1 style={{ color: a.headliner ? 'var(--green)' : 'inherit', fontSize: '2rem' }}>{a.name}</h1>
            <p className="muted">{a.genre} · {a.stage}</p>
          </div>
          <span className="badge badge-green">Code Vert</span>
        </div>
      </div>

      <div className="card">
        <h2>Horaires</h2>
        <div className="grid grid-3 mt">
          <Block label="Jour" value={a.setDay} />
          <Block label="Set" value={`${a.setStart} → ${a.setEnd}`} />
          <Block label="Balances" value={a.balanceStart === '—' ? 'Non applicable' : `${a.balanceStart} → ${a.balanceEnd}`} />
        </div>
      </div>

      <div className="card">
        <h2>Catering & accueil</h2>
        <p className="mt-sm">{a.catering}</p>
      </div>

      <div className="card">
        <h2>Contact</h2>
        <p>{a.contact}</p>
        {a.notes && <p className="mt-sm amber"><strong>Note : </strong>{a.notes}</p>}
      </div>
    </div>
  )
}
