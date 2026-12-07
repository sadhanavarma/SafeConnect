import { describe, expect, it, vi } from 'vitest'
import {
  fetchPublishedArticles,
  fetchPublishedDownloads,
  fetchPublishedGuides,
  fetchPublishedHelplines,
  fetchPublishedModules,
  fetchPublishedTopics,
  getTopicPublicRoute,
  normalizeDownloadDto,
  normalizeHelplineDto,
  normalizeTopicDto,
  resolveDownloadUrl,
} from './resourcesService'

describe('resourcesService normalization & API loaders', () => {
  it('TC-SR-01: normalizeTopicDto maps dedicated routes, audience fallback, array defaults, and null safely', () => {
    expect(normalizeTopicDto(null)).toBeNull()
    expect(getTopicPublicRoute('online-harassment')).toBe('/safety-resources/online-harassment')
    expect(getTopicPublicRoute('custom-topic')).toBe('/safety-resources/topics/custom-topic')

    const normalized = normalizeTopicDto({
      slug: 'legal-rights',
      title: 'Legal Rights',
      category: 'Legal',
    })
    expect(normalized.route).toBe('/safety-resources/legal-rights')
    expect(normalized.audienceTag).toBe('Legal')
    expect(normalized.riskTypes).toEqual([])
    expect(normalized.warningSigns).toEqual([])
    expect(normalized.practicalSteps).toEqual([])
  })

  it('TC-SR-02: normalizeHelplineDto and normalizeDownloadDto normalize phone hrefs, portals, and URLs', () => {
    expect(normalizeHelplineDto(null)).toBeNull()
    expect(normalizeDownloadDto(null)).toBeNull()

    const helpline = normalizeHelplineDto({
      id: 1,
      name: 'Cyber Crime Helpline',
      contactNumber: '1930 00',
      officialWebsite: 'https://cybercrime.gov.in/',
    })
    expect(helpline.number).toBe('1930 00')
    expect(helpline.telHref).toBe('tel:193000')
    expect(helpline.portalUrl).toBe('https://cybercrime.gov.in/')
    expect(helpline.portalLabel).toBe('cybercrime.gov.in')

    const noPortal = normalizeHelplineDto({ id: 2, contactNumber: '112', officialWebsite: '' })
    expect(noPortal.portalUrl).toBeNull()
    expect(noPortal.portalLabel).toBeNull()

    expect(resolveDownloadUrl('')).toBe('#')
    expect(resolveDownloadUrl('https://cdn.example.org/file.pdf')).toBe(
      'https://cdn.example.org/file.pdf'
    )
    expect(resolveDownloadUrl('/api/public/downloads/1/file')).toMatch(
      /\/api\/public\/downloads\/1\/file$/
    )
  })

  it('TC-SR-03: public resource loaders call /api/public/* endpoints, handle non-array responses, and throw on error', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    fetchSpy
      .mockResolvedValueOnce({ ok: true, json: async () => [{ slug: 'personal-safety', title: 'Personal' }] })
      .mockResolvedValueOnce({ ok: true, json: async () => [{ slug: 'mod-1', title: 'Module 1' }] })
      .mockResolvedValueOnce({ ok: true, json: async () => [{ slug: 'guide-1', title: 'Guide 1' }] })
      .mockResolvedValueOnce({ ok: true, json: async () => [{ slug: 'art-1', title: 'Article 1' }] })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 5, title: 'Checklist', downloadUrl: '/api/public/downloads/5/file' }],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 9, name: 'ERSS', contactNumber: '112' }],
      })

    const topics = await fetchPublishedTopics()
    expect(topics[0].route).toBe('/safety-resources/personal-safety')
    expect(await fetchPublishedModules()).toHaveLength(1)
    expect(await fetchPublishedGuides()).toHaveLength(1)
    expect(await fetchPublishedArticles()).toHaveLength(1)
    const dls = await fetchPublishedDownloads()
    expect(dls[0].filePath).toMatch(/\/api\/public\/downloads\/5\/file$/)
    const helplines = await fetchPublishedHelplines()
    expect(helplines[0].telHref).toBe('tel:112')

    // Non-array safety
    fetchSpy.mockResolvedValueOnce({ ok: true, json: async () => ({ unexpected: true }) })
    expect(await fetchPublishedTopics()).toEqual([])

    // Error propagation
    fetchSpy.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ message: 'Server error loading guides' }),
    })
    await expect(fetchPublishedGuides()).rejects.toThrow(/Server error loading guides/i)
  })
})
