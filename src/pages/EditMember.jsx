import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import MemberForm from '../components/MemberForm'
import { getAdherentById, updateAdherent } from '../utils/storage'

const s = {
  title: { fontSize: '1.4rem', fontWeight: '700', color: '#1e3a8a', margin: '1rem 0' },
  notFound: { textAlign: 'center', color: '#9ca3af', padding: '3rem 1rem' },
}

export default function EditMember() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [adherent, setAdherent] = useState(null)

  useEffect(() => {
    setAdherent(getAdherentById(id))
  }, [id])

  function handleSubmit(form) {
    updateAdherent(id, form)
    navigate(`/adherents/${id}`)
  }

  if (!adherent) {
    return <div style={s.notFound}>Adhérent introuvable.</div>
  }

  return (
    <div>
      <h1 style={s.title}>Modifier l'adhérent</h1>
      <MemberForm initial={adherent} onSubmit={handleSubmit} submitLabel="Enregistrer" />
    </div>
  )
}
