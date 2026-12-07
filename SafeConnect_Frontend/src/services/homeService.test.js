import { describe, expect, it, vi } from 'vitest'
import { INITIAL_PLATFORM_STATS } from '../data/homeData'
import { fetchPlatformStats, fetchSupportPreview } from './homeService'

describe('homeService', () => {
  it('TC-HM-01: fetchPlatformStats maps live backend stats onto INITIAL_PLATFORM_STATS', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        registeredUsers: 24,
        partnerNgos: 3,
        issuesReported: 5,
        casesResolved: 1,
      }),
    })

    const controller = new AbortController()
    const result = await fetchPlatformStats(controller.signal)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/public\/stats$/),
      { signal: controller.signal }
    )
    expect(result.source).toBe('api')
    expect(result.unavailable).toBe(false)
    expect(result.stats.map((item) => [item.key, item.value])).toEqual([
      ['registeredUsers', 24],
      ['partnerNgos', 3],
      ['issuesReported', 5],
      ['casesResolved', 1],
    ])
  })

  it('TC-HM-02: fetchPlatformStats defaults non-numeric metric values safely to 0', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        registeredUsers: 10,
        partnerNgos: null,
        issuesReported: 'invalid',
      }),
    })

    const result = await fetchPlatformStats()

    expect(result.source).toBe('api')
    expect(result.unavailable).toBe(false)
    expect(result.stats.map((item) => item.value)).toEqual([10, 0, 0, 0])
  })

  it('TC-HM-03: fetchPlatformStats falls back to INITIAL_PLATFORM_STATS when fetch fails or returns non-OK', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false, status: 500 })
    const httpErrResult = await fetchPlatformStats()
    expect(httpErrResult).toEqual({
      stats: INITIAL_PLATFORM_STATS,
      source: 'default',
      unavailable: true,
    })

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'))
    const networkErrResult = await fetchPlatformStats()
    expect(networkErrResult).toEqual({
      stats: INITIAL_PLATFORM_STATS,
      source: 'default',
      unavailable: true,
    })
  })

  it('TC-HM-04: fetchSupportPreview fetches up to 4 published organizations and normalizes fields', async () => {
    const sampleOrgs = [1, 2, 3, 4, 5].map((n) => ({
      id: n,
      name: `Support Org ${n}`,
      serviceCategory: 'Legal Aid',
      audienceFocus: 'Women & Students',
      contactPhone: `+91 980000000${n}`,
      officialWebsite: `https://org${n}.example.org`,
    }))

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => sampleOrgs,
    })

    const controller = new AbortController()
    const result = await fetchSupportPreview(controller.signal)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/public\/support-organizations\?limit=4$/),
      { signal: controller.signal }
    )
    expect(result.unavailable).toBe(false)
    expect(result.items).toHaveLength(4)
    expect(result.items[0]).toMatchObject({
      name: 'Support Org 1',
      category: 'Legal Aid',
      focus: 'Women & Students',
      contactStatus: '+91 9800000001',
    })
  })

  it('TC-HM-05: fetchSupportPreview handles empty/non-array payloads and API errors cleanly', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ unexpected: true }),
    })
    const emptyResult = await fetchSupportPreview()
    expect(emptyResult).toEqual({ items: [], unavailable: false })

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false, status: 503 })
    const failedResult = await fetchSupportPreview()
    expect(failedResult).toEqual({ items: [], unavailable: true })
  })
})
