import { createContext, useContext, useEffect, useState } from 'react'

const DataContext = createContext(null)

async function fetchJson(path) {
  const response = await fetch(path)
  if (!response.ok) throw new Error(`Failed to load ${path}`)
  return response.json()
}

export async function loadAllTftData() {
  const [set18, comps, processed] = await Promise.all([
    fetchJson('/data/Set18.json'),
    fetchJson('/data/comps.json'),
    fetchJson('/data/items_processed.json'),
  ])
  return { set18, comps, processed }
}

export function DataProvider({ children }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    loadAllTftData().then(setData).catch((err) => setError(err.message || 'Failed to load TFT data.'))
  }, [])

  return <DataContext.Provider value={{ data, error }}>{children}</DataContext.Provider>
}

export function useTftData() {
  return useContext(DataContext)
}
