import { useNavigate } from 'react-router-dom'
import MemberForm from '../components/MemberForm'
import { addAdherent } from '../utils/storage'

const s = {
  title: { fontSize: '1.4rem', fontWeight: '700', color: '#1e3a8a', margin: '1rem 0' },
}

export default function AddMember() {
  const navigate = useNavigate()

  function handleSubmit(form) {
    addAdherent(form)
    navigate('/adherents')
  }

  return (
    <div>
      <h1 style={s.title}>Nouvel adhérent</h1>
      <MemberForm onSubmit={handleSubmit} submitLabel="Ajouter" />
    </div>
  )
}
