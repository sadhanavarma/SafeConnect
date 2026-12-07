import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { API_BASE_URL } from './apiClient'
import {
  addCommunityComment,
  createCommunityEntry,
  deleteOwnCommunityEntry,
  fetchCommunityEntries,
  fetchCommunityEntryDetail,
  fetchCommunityGuidelines,
  fetchCommunityNotifications,
  fetchCommunityProfile,
  fetchSavedCommunityPosts,
  reportCommunityComment,
  reportCommunityEntry,
  toggleCommunityLike,
  toggleCommunitySave,
  updateCommunityProfile,
  updateOwnCommunityEntry,
} from './communityService'

describe('Module 6 - communityService API Client', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('TC-SC-01: fetchCommunityEntries builds filtered query params, passes Bearer token, and propagates API errors', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 1, entryType: 'STORY', content: 'Test story' }],
    })

    const res = await fetchCommunityEntries('user-jwt', {
      type: 'STORY',
      category: 'Personal Growth',
      search: '  confidence  ',
    })

    expect(res).toHaveLength(1)
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE_URL}/community/messages?type=STORY&category=Personal+Growth&search=confidence`,
      expect.objectContaining({
        headers: { Authorization: 'Bearer user-jwt' },
      })
    )

    // Excludes category when set to 'All' and rejects with backend error message
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ message: 'Feed temporarily unavailable.' }),
    })

    await expect(
      fetchCommunityEntries('user-jwt', { category: 'All', search: '   ' })
    ).rejects.toThrow('Feed temporarily unavailable.')
    expect(fetchMock).toHaveBeenLastCalledWith(
      `${API_BASE_URL}/community/messages`,
      expect.objectContaining({
        headers: { Authorization: 'Bearer user-jwt' },
      })
    )
  })

  it('TC-SC-02: create, edit, delete, like, save, and comment endpoints send expected HTTP methods and JSON payloads', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    })

    await createCommunityEntry('tok', {
      entryType: 'QUESTION',
      title: 'Safety tip?',
      content: 'How to block spam calls?',
      category: 'Cyber Safety',
      anonymous: true,
    })
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      `${API_BASE_URL}/community/messages`,
      expect.objectContaining({
        method: 'POST',
        headers: { Authorization: 'Bearer tok', 'Content-Type': 'application/json' },
      })
    )

    await updateOwnCommunityEntry('tok', 15, { content: 'Updated', anonymous: false })
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      `${API_BASE_URL}/community/messages/15`,
      expect.objectContaining({ method: 'PUT' })
    )

    await deleteOwnCommunityEntry('tok', 15)
    expect(fetchMock).toHaveBeenNthCalledWith(
      3,
      `${API_BASE_URL}/community/messages/15`,
      expect.objectContaining({ method: 'DELETE' })
    )

    await toggleCommunityLike('tok', 15)
    expect(fetchMock).toHaveBeenNthCalledWith(
      4,
      `${API_BASE_URL}/community/messages/15/like`,
      expect.objectContaining({ method: 'POST' })
    )

    await toggleCommunitySave('tok', 15)
    expect(fetchMock).toHaveBeenNthCalledWith(
      5,
      `${API_BASE_URL}/community/messages/15/save`,
      expect.objectContaining({ method: 'POST' })
    )

    await addCommunityComment('tok', 15, {
      content: 'Helpful advice',
      parentCommentId: 3,
      anonymous: true,
    })
    expect(fetchMock).toHaveBeenNthCalledWith(
      6,
      `${API_BASE_URL}/community/messages/15/comments`,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          content: 'Helpful advice',
          parentCommentId: 3,
          anonymous: true,
        }),
      })
    )
  })

  it('TC-SC-03: report, notifications, profile, saved, detail, and guidelines endpoints use protected routes cleanly', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [],
    })

    await reportCommunityEntry('tok', 22, 'Spam')
    await reportCommunityComment('tok', 9, 'Abusive language')
    await fetchCommunityGuidelines('tok')
    await fetchCommunityProfile('tok')
    await updateCommunityProfile('tok', { fullName: 'Kavya Nair', profileBio: 'Student mentor' })
    await fetchSavedCommunityPosts('tok')
    await fetchCommunityNotifications('tok')
    await fetchCommunityEntryDetail('tok', 22)

    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      `${API_BASE_URL}/community/messages/22/report`,
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ reason: 'Spam' }) })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      `${API_BASE_URL}/community/comments/9/report`,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ reason: 'Abusive language' }),
      })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      3,
      `${API_BASE_URL}/community/guidelines`,
      expect.objectContaining({ headers: { Authorization: 'Bearer tok' } })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      4,
      `${API_BASE_URL}/community/profile`,
      expect.objectContaining({ headers: { Authorization: 'Bearer tok' } })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      5,
      `${API_BASE_URL}/community/profile`,
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify({ fullName: 'Kavya Nair', profileBio: 'Student mentor' }),
      })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      6,
      `${API_BASE_URL}/community/saved`,
      expect.objectContaining({ headers: { Authorization: 'Bearer tok' } })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      7,
      `${API_BASE_URL}/community/notifications`,
      expect.objectContaining({ headers: { Authorization: 'Bearer tok' } })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      8,
      `${API_BASE_URL}/community/messages/22`,
      expect.objectContaining({ headers: { Authorization: 'Bearer tok' } })
    )
  })
})
