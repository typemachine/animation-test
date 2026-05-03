import { useEffect, useState } from 'react'

const STORAGE_PREFIX = 'reform:'

export default function usePersistedState(key, defaultValue) {
  const storageKey = STORAGE_PREFIX + key

  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return defaultValue
    try {
      const raw = window.localStorage.getItem(storageKey)
      if (raw === null) return defaultValue
      return JSON.parse(raw)
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // ignore quota / serialization errors
    }
  }, [storageKey, value])

  return [value, setValue]
}
