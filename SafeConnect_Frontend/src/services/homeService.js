import { API_BASE_URL } from './apiClient'
import { INITIAL_PLATFORM_STATS } from '../data/homeData'

/**
 * Fetches homepage statistics from the backend REST API when available.
 * Defaults strictly to 0 across all counters until live database counts exist.
 */
export async function fetchPlatformStats(signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/public/stats`, { signal })
    if (!response.ok) {
      throw new Error(`Stats endpoint returned ${response.status}`)
    }
    const payload = await response.json()
    return {
      stats: INITIAL_PLATFORM_STATS.map((item) => ({
        ...item,
        value: typeof payload[item.key] === 'number' ? payload[item.key] : 0,
      })),
      source: 'api',
      unavailable: false,
    }
  } catch {
    return {
      stats: INITIAL_PLATFORM_STATS,
      source: 'default',
      unavailable: true,
    }
  }
}

/**
 * Fetches published support organizations from the backend REST API.
 * Never injects hardcoded placeholder NGOs when the database list is empty.
 */
export async function fetchSupportPreview(signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/public/support-organizations?limit=4`, {
      signal,
    })
    if (!response.ok) {
      throw new Error(`Support endpoint returned ${response.status}`)
    }
    const payload = await response.json()
    const items = Array.isArray(payload)
      ? payload.slice(0, 4).map((org) => ({
          ...org,
          category: org.serviceCategory || org.category,
          focus: org.audienceFocus || org.focus || org.location || org.description,
          contactStatus:
            org.contactPhone || org.officialWebsite || org.contactEmail || org.availability,
        }))
      : []

    return {
      items,
      unavailable: false,
    }
  } catch {
    return {
      items: [],
      unavailable: true,
    }
  }
}
