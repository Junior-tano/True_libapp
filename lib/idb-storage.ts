"use client"

// Stockage basé sur IndexedDB pour remplacer localStorage dans zustand persist.
// localStorage est limité à ~5-10 Mo, ce qui provoque l'erreur
// "exceeded the quota" dès que plusieurs images en base64 (slides, livres, etc.)
// sont stockées. IndexedDB n'a pas cette limite (plusieurs centaines de Mo, voire plus).

const DB_NAME = 'ccr-library-db'
const STORE_NAME = 'keyval'
const OLD_LOCAL_STORAGE_KEY = 'ccr-library-store'

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function idbGet(key: string): Promise<string | null> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const req = tx.objectStore(STORE_NAME).get(key)
    req.onsuccess = () => resolve((req.result as string) ?? null)
    req.onerror = () => reject(req.error)
  })
}

async function idbSet(key: string, value: string): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(value, key)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

async function idbRemove(key: string): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(key)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

// Adaptateur compatible avec l'interface StateStorage de zustand/middleware
export const idbStorage = {
  getItem: async (name: string): Promise<string | null> => {
    if (typeof indexedDB === 'undefined') return null
    try {
      const value = await idbGet(name)
      if (value !== null) return value

      // Migration unique : si rien en IndexedDB mais qu'une ancienne valeur
      // existe dans localStorage, on la récupère puis on la migre.
      const legacy = typeof localStorage !== 'undefined'
        ? localStorage.getItem(OLD_LOCAL_STORAGE_KEY)
        : null
      if (legacy) {
        await idbSet(name, legacy)
        try { localStorage.removeItem(OLD_LOCAL_STORAGE_KEY) } catch {}
        return legacy
      }
      return null
    } catch (err) {
      console.error('idbStorage.getItem error:', err)
      return null
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    if (typeof indexedDB === 'undefined') return
    try {
      await idbSet(name, value)
    } catch (err) {
      console.error('idbStorage.setItem error:', err)
    }
  },
  removeItem: async (name: string): Promise<void> => {
    if (typeof indexedDB === 'undefined') return
    try {
      await idbRemove(name)
    } catch (err) {
      console.error('idbStorage.removeItem error:', err)
    }
  },
}