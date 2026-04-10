import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import AddMember from './pages/AddMember'
import EditMember from './pages/EditMember'
import MemberDetail from './pages/MemberDetail'

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navigation />
      <main style={{ flex: 1, padding: '1rem', maxWidth: '768px', margin: '0 auto', width: '100%' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/adherents" element={<Members />} />
          <Route path="/adherents/nouveau" element={<AddMember />} />
          <Route path="/adherents/:id" element={<MemberDetail />} />
          <Route path="/adherents/:id/modifier" element={<EditMember />} />
        </Routes>
      </main>
    </div>
  )
}
