const KEY = 'fdbh_adherents'

export function getAdherents() {
  try {
    const data = localStorage.getItem(KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveAdherents(adherents) {
  localStorage.setItem(KEY, JSON.stringify(adherents))
}

export function addAdherent(adherent) {
  const adherents = getAdherents()
  const newAdherent = {
    ...adherent,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  adherents.push(newAdherent)
  saveAdherents(adherents)
  return newAdherent
}

export function updateAdherent(id, updates) {
  const adherents = getAdherents()
  const index = adherents.findIndex(a => a.id === id)
  if (index === -1) return null
  adherents[index] = { ...adherents[index], ...updates, updatedAt: new Date().toISOString() }
  saveAdherents(adherents)
  return adherents[index]
}

export function deleteAdherent(id) {
  const adherents = getAdherents().filter(a => a.id !== id)
  saveAdherents(adherents)
}

export function getAdherentById(id) {
  return getAdherents().find(a => a.id === id) || null
}
