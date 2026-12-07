export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081/api'

export async function fetchJsonOrThrow(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const data = await response.json()
      if (data?.message) message = data.message
    } catch {
      // keep default message
    }
    const err = new Error(message)
    err.status = response.status
    throw err
  }
  return response.json()
}
