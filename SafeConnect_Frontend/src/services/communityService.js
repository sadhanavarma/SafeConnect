import { API_BASE_URL, fetchJsonOrThrow } from './apiClient'

export const FEED_CATEGORIES = [
  'College Life',
  "Women's Safety",
  'Cyber Safety',
  'Personal Experiences',
  'General Discussion',
]

export const ASK_CATEGORIES = [
  'Personal Safety',
  'Cyber Safety',
  'College Life',
  'Relationships and Boundaries',
  'Mental Well-being',
  'General Guidance',
]

export const STORY_CATEGORIES = [
  'My College Experience',
  'Overcoming Challenges',
  'Personal Growth',
  "Women's Safety Awareness",
  'Inspirational Stories',
]

function authHeaders(token, json = false) {
  const headers = {
    Authorization: `Bearer ${token}`,
  }
  if (json) {
    headers['Content-Type'] = 'application/json'
  }
  return headers
}

export async function fetchCommunityEntries(token, { type, category, search } = {}, signal) {
  const params = new URLSearchParams()
  if (type) params.set('type', type)
  if (category && category !== 'All') params.set('category', category)
  if (search && search.trim()) params.set('search', search.trim())
  const query = params.toString() ? `?${params.toString()}` : ''

  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages${query}`, {
    signal,
    headers: authHeaders(token),
  })
}

export async function fetchCommunityEntryDetail(token, id, signal) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${id}`, {
    signal,
    headers: authHeaders(token),
  })
}

export async function createCommunityEntry(token, payload) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages`, {
    method: 'POST',
    headers: authHeaders(token, true),
    body: JSON.stringify(payload),
  })
}

export async function toggleCommunityLike(token, messageId) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${messageId}/like`, {
    method: 'POST',
    headers: authHeaders(token),
  })
}

export async function addCommunityComment(token, messageId, { content, parentCommentId = null, anonymous = false }) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${messageId}/comments`, {
    method: 'POST',
    headers: authHeaders(token, true),
    body: JSON.stringify({ content, parentCommentId, anonymous }),
  })
}

export async function reportCommunityEntry(token, messageId, reason) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${messageId}/report`, {
    method: 'POST',
    headers: authHeaders(token, true),
    body: JSON.stringify({ reason }),
  })
}

export async function reportCommunityComment(token, commentId, reason) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/comments/${commentId}/report`, {
    method: 'POST',
    headers: authHeaders(token, true),
    body: JSON.stringify({ reason }),
  })
}

export async function fetchCommunityGuidelines(token, signal) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/guidelines`, {
    signal,
    headers: authHeaders(token),
  })
}

export async function fetchCommunityProfile(token, signal) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/profile`, {
    signal,
    headers: authHeaders(token),
  })
}

export async function updateCommunityProfile(token, { fullName, profileBio }) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/profile`, {
    method: 'PUT',
    headers: authHeaders(token, true),
    body: JSON.stringify({ fullName, profileBio }),
  })
}

export async function toggleCommunitySave(token, messageId) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${messageId}/save`, {
    method: 'POST',
    headers: authHeaders(token),
  })
}

export async function fetchSavedCommunityPosts(token, signal) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/saved`, {
    signal,
    headers: authHeaders(token),
  })
}

export async function deleteOwnCommunityEntry(token, messageId) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${messageId}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  })
}

export async function updateOwnCommunityEntry(token, messageId, payload) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${messageId}`, {
    method: 'PUT',
    headers: authHeaders(token, true),
    body: JSON.stringify(payload),
  })
}

export async function fetchCommunityNotifications(token, signal) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/notifications`, {
    signal,
    headers: authHeaders(token),
  })
}
