import { API_BASE_URL, fetchJsonOrThrow } from './apiClient'

const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '')

export const EXISTING_TOPIC_ROUTES = {
  'personal-safety': '/safety-resources/personal-safety',
  'good-touch-bad-touch': '/safety-resources/good-touch-bad-touch',
  'online-harassment': '/safety-resources/online-harassment',
  'legal-rights': '/safety-resources/legal-rights',
  'self-defense': '/safety-resources/self-defense',
  'mental-health': '/safety-resources/mental-health',
  'student-safety': '/safety-resources/student-safety',
  'workplace-safety': '/safety-resources/workplace-safety',
  'travel-safety': '/safety-resources/travel-safety',
  'home-safety': '/safety-resources/home-safety',
}

export function getTopicPublicRoute(slug) {
  return EXISTING_TOPIC_ROUTES[slug] || `/safety-resources/topics/${slug}`
}

export function normalizeTopicDto(topic) {
  if (!topic) return null
  return {
    ...topic,
    route: getTopicPublicRoute(topic.slug),
    audienceTag: topic.targetAudience || topic.category || 'General Safety',
    riskTypes: Array.isArray(topic.riskTypes) ? topic.riskTypes : [],
    warningSigns: Array.isArray(topic.warningSigns) ? topic.warningSigns : [],
    realLifeExamples: Array.isArray(topic.realLifeExamples) ? topic.realLifeExamples : [],
    practicalSteps: Array.isArray(topic.practicalSteps) ? topic.practicalSteps : [],
    dos: Array.isArray(topic.dos) ? topic.dos : [],
    donts: Array.isArray(topic.donts) ? topic.donts : [],
    evidencePreservation: Array.isArray(topic.evidencePreservation) ? topic.evidencePreservation : [],
    reportingOptions: Array.isArray(topic.reportingOptions) ? topic.reportingOptions : [],
    relevantResources: Array.isArray(topic.relevantResources) ? topic.relevantResources : [],
  }
}

export function normalizeHelplineDto(helpline) {
  if (!helpline) return null
  const website = helpline.officialWebsite || ''
  return {
    ...helpline,
    number: helpline.contactNumber,
    telHref: `tel:${String(helpline.contactNumber || '').replace(/\s+/g, '')}`,
    portalUrl: website || null,
    portalLabel: website ? website.replace(/^https?:\/\//i, '').replace(/\/$/, '') : null,
  }
}

export function resolveDownloadUrl(downloadUrl) {
  if (!downloadUrl) return '#'
  if (/^https?:\/\//i.test(downloadUrl)) return downloadUrl
  return `${API_ORIGIN}${downloadUrl.startsWith('/') ? '' : '/'}${downloadUrl}`
}

export function normalizeDownloadDto(item) {
  if (!item) return null
  return {
    ...item,
    filePath: resolveDownloadUrl(item.downloadUrl),
  }
}

export async function fetchPublishedTopics(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/topics`, { signal })
  return Array.isArray(data) ? data.map(normalizeTopicDto) : []
}

export async function fetchPublishedTopicBySlug(slug, signal) {
  const data = await fetchJsonOrThrow(
    `${API_BASE_URL}/public/topics/${encodeURIComponent(slug)}`,
    { signal }
  )
  return normalizeTopicDto(data)
}

export async function fetchPublishedModules(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/modules`, { signal })
  return Array.isArray(data) ? data : []
}

export async function fetchPublishedModuleBySlug(slug, signal) {
  return fetchJsonOrThrow(
    `${API_BASE_URL}/public/modules/${encodeURIComponent(slug)}`,
    { signal }
  )
}

export async function fetchPublishedGuides(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/guides`, { signal })
  return Array.isArray(data) ? data : []
}

export async function fetchPublishedGuideBySlug(slug, signal) {
  return fetchJsonOrThrow(
    `${API_BASE_URL}/public/guides/${encodeURIComponent(slug)}`,
    { signal }
  )
}

export async function fetchPublishedArticles(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/articles`, { signal })
  return Array.isArray(data) ? data : []
}

export async function fetchPublishedArticleBySlug(slug, signal) {
  return fetchJsonOrThrow(
    `${API_BASE_URL}/public/articles/${encodeURIComponent(slug)}`,
    { signal }
  )
}

export async function fetchPublishedDownloads(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/downloads`, { signal })
  return Array.isArray(data) ? data.map(normalizeDownloadDto) : []
}

export async function fetchPublishedHelplines(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/helplines`, { signal })
  return Array.isArray(data) ? data.map(normalizeHelplineDto) : []
}

export async function fetchPublishedNgos(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/support-organizations`, { signal })
  return Array.isArray(data) ? data : []
}

// --- Get Help Module Public Endpoints ---
export async function fetchOfficialPortals(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/portals`, { signal })
  return Array.isArray(data) ? data : []
}

export async function fetchHelpProblems(signal) {
  const data = await fetchJsonOrThrow(`${API_BASE_URL}/public/problems`, { signal })
  return Array.isArray(data) ? data : []
}

export async function fetchHelpProblemBySlug(slug, signal) {
  return fetchJsonOrThrow(
    `${API_BASE_URL}/public/problems/${encodeURIComponent(slug)}`,
    { signal }
  )
}

// --- SakhiCircle Community Messages (USER or ADMIN JWT) ---
export async function fetchCommunityMessages(token, signal) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages`, {
    signal,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export async function postCommunityMessage(token, { title, content }) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, content }),
  })
}

export async function reportCommunityMessage(token, id, reason) {
  return fetchJsonOrThrow(`${API_BASE_URL}/community/messages/${id}/report`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ reason }),
  })
}
