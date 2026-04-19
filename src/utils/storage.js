// Couche de persistance légère.
// En production, remplacer get/set par des appels Supabase.
// Le schéma est volontairement compatible (cf. supabase/schema.sql).

const PREFIX = 'fdbh_'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value))
}

export function ensureSeeded(key, seed) {
  if (localStorage.getItem(PREFIX + key) === null) write(key, seed)
  return read(key, seed)
}

export const store = {
  get: read,
  set: write,
  // CRUD générique (id string)
  list(key) { return read(key, []) },
  upsert(key, item) {
    const rows = read(key, [])
    const idx = rows.findIndex(r => r.id === item.id)
    if (idx >= 0) rows[idx] = { ...rows[idx], ...item, updatedAt: new Date().toISOString() }
    else rows.push({ ...item, id: item.id || Date.now().toString(), createdAt: new Date().toISOString() })
    write(key, rows)
    return rows
  },
  remove(key, id) {
    const rows = read(key, []).filter(r => r.id !== id)
    write(key, rows)
    return rows
  },
  byId(key, id) { return read(key, []).find(r => r.id === id) || null },
}

// Hook simple de ré-rendu sur mutation
import { useEffect, useState } from 'react'

const listeners = new Set()
function emit() { listeners.forEach(fn => fn()) }

export function useStore(key, seed) {
  const [data, setData] = useState(() => ensureSeeded(key, seed))
  useEffect(() => {
    const listener = () => setData(read(key, seed))
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, [key])

  return [
    data,
    (updater) => {
      const next = typeof updater === 'function' ? updater(read(key, seed)) : updater
      write(key, next)
      emit()
    },
  ]
}
