import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Volunteers from './pages/Volunteers'
import Stock from './pages/Stock'
import Budget from './pages/Budget'
import Artists from './pages/Artists'
import ArtistDetail from './pages/ArtistDetail'

export default function App() {
  return (
    <AuthProvider>
      <div className="app-shell">
        <Navigation />
        <main className="main">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/benevoles" element={<ProtectedRoute><Volunteers /></ProtectedRoute>} />
            <Route path="/stock" element={<ProtectedRoute><Stock /></ProtectedRoute>} />
            <Route path="/budget" element={<ProtectedRoute roles={['admin', 'pole']}><Budget /></ProtectedRoute>} />
            <Route path="/artistes" element={<ProtectedRoute><Artists /></ProtectedRoute>} />
            <Route path="/artistes/:id" element={<ProtectedRoute><ArtistDetail /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}
