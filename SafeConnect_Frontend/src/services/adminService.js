import { API_BASE_URL } from './apiClient'

const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '')

async function adminRequest(token, path, options = {}) {
  if (!token) {
    const err = new Error('Authentication required. Please log in with an Admin account.')
    err.status = 401
    throw err
  }

  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`,
  }

  if (options.body && !(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    })
  } catch {
    throw new Error('Unable to reach the SafeConnect backend API. Please verify it is running.')
  }

  if (options.responseType === 'blob') {
    if (!response.ok) {
      throw new Error(`Unable to download file (status ${response.status}).`)
    }
    return response.blob()
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    let fallback = `Request failed (${response.status}).`
    if (response.status === 401) {
      fallback = 'Session expired or invalid. Please log in again as Admin.'
    } else if (response.status === 403) {
      fallback = 'Access denied. Admin privileges are required for this action.'
    }
    const err = new Error(data?.message || fallback)
    err.status = response.status
    err.errors = data?.errors || null
    throw err
  }

  return data
}

export function resolveAdminDownloadUrl(downloadUrl) {
  if (!downloadUrl) return '#'
  if (/^https?:\/\//i.test(downloadUrl)) return downloadUrl
  return `${API_ORIGIN}${downloadUrl.startsWith('/') ? '' : '/'}${downloadUrl}`
}

// --- Overview ---
export function fetchAdminOverview(token) {
  return adminRequest(token, '/admin/overview')
}

// --- Safety Topics CRUD ---
export function listAdminTopics(token) {
  return adminRequest(token, '/admin/topics')
}

export function createAdminTopic(token, payload) {
  return adminRequest(token, '/admin/topics', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminTopic(token, id, payload) {
  return adminRequest(token, `/admin/topics/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function toggleAdminTopicPublish(token, id, published) {
  return adminRequest(token, `/admin/topics/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminTopic(token, id) {
  return adminRequest(token, `/admin/topics/${id}`, {
    method: 'DELETE',
  })
}

// --- Learning Modules & Quiz CRUD ---
export function listAdminModules(token) {
  return adminRequest(token, '/admin/modules')
}

export function createAdminModule(token, payload) {
  return adminRequest(token, '/admin/modules', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminModule(token, id, payload) {
  return adminRequest(token, `/admin/modules/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function toggleAdminModulePublish(token, id, published) {
  return adminRequest(token, `/admin/modules/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminModule(token, id) {
  return adminRequest(token, `/admin/modules/${id}`, {
    method: 'DELETE',
  })
}

// --- Quick Safety Guides CRUD ---
export function listAdminGuides(token) {
  return adminRequest(token, '/admin/guides')
}

export function createAdminGuide(token, payload) {
  return adminRequest(token, '/admin/guides', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminGuide(token, id, payload) {
  return adminRequest(token, `/admin/guides/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function toggleAdminGuidePublish(token, id, published) {
  return adminRequest(token, `/admin/guides/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminGuide(token, id) {
  return adminRequest(token, `/admin/guides/${id}`, {
    method: 'DELETE',
  })
}

// --- Awareness Articles CRUD ---
export function listAdminArticles(token) {
  return adminRequest(token, '/admin/articles')
}

export function createAdminArticle(token, payload) {
  return adminRequest(token, '/admin/articles', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminArticle(token, id, payload) {
  return adminRequest(token, `/admin/articles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function toggleAdminArticlePublish(token, id, published) {
  return adminRequest(token, `/admin/articles/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminArticle(token, id) {
  return adminRequest(token, `/admin/articles/${id}`, {
    method: 'DELETE',
  })
}

// --- Downloadable Resources (Multipart Upload) ---
export function listAdminDownloads(token) {
  return adminRequest(token, '/admin/downloads')
}

export function uploadAdminDownload(token, { title, description, published, file }) {
  const formData = new FormData()
  formData.append('title', title)
  formData.append('description', description)
  formData.append('published', String(Boolean(published)))
  formData.append('file', file)
  return adminRequest(token, '/admin/downloads', {
    method: 'POST',
    body: formData,
  })
}

export function updateAdminDownload(token, id, { title, description, published, file }) {
  const formData = new FormData()
  formData.append('title', title)
  formData.append('description', description)
  formData.append('published', String(Boolean(published)))
  if (file) {
    formData.append('file', file)
  }
  return adminRequest(token, `/admin/downloads/${id}`, {
    method: 'PUT',
    body: formData,
  })
}

export function toggleAdminDownloadPublish(token, id, published) {
  return adminRequest(token, `/admin/downloads/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminDownload(token, id) {
  return adminRequest(token, `/admin/downloads/${id}`, {
    method: 'DELETE',
  })
}

export async function triggerAdminDownloadFile(token, item) {
  const blob = await adminRequest(token, `/admin/downloads/${item.id}/file`, {
    responseType: 'blob',
  })
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = item.fileName || 'resource'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(objectUrl)
}

// --- Helplines CRUD ---
export function listAdminHelplines(token) {
  return adminRequest(token, '/admin/helplines')
}

export function createAdminHelpline(token, payload) {
  return adminRequest(token, '/admin/helplines', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminHelpline(token, id, payload) {
  return adminRequest(token, `/admin/helplines/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function toggleAdminHelplinePublish(token, id, published) {
  return adminRequest(token, `/admin/helplines/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminHelpline(token, id) {
  return adminRequest(token, `/admin/helplines/${id}`, {
    method: 'DELETE',
  })
}

// --- NGO Directory CRUD ---
export function listAdminNgos(token) {
  return adminRequest(token, '/admin/ngos')
}

export function createAdminNgo(token, payload) {
  return adminRequest(token, '/admin/ngos', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminNgo(token, id, payload) {
  return adminRequest(token, `/admin/ngos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function toggleAdminNgoPublish(token, id, published) {
  return adminRequest(token, `/admin/ngos/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published }),
  })
}

export function deleteAdminNgo(token, id) {
  return adminRequest(token, `/admin/ngos/${id}`, {
    method: 'DELETE',
  })
}

// --- User Management ---
export function listAdminUsers(token, search = '') {
  const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''
  return adminRequest(token, `/admin/users${query}`)
}

export function setAdminUserBlocked(token, id, blocked) {
  return adminRequest(token, `/admin/users/${id}/block`, {
    method: 'PATCH',
    body: JSON.stringify({ blocked }),
  })
}

// --- SakhiCircle Moderation ---
export function listAdminCommunityMessages(token, reportedOnly = false, entryType = '') {
  const params = new URLSearchParams({ reportedOnly: String(reportedOnly) })
  if (entryType) params.set('type', entryType)
  return adminRequest(token, `/admin/community/messages?${params.toString()}`)
}

export function dismissAdminReport(token, id) {
  return adminRequest(token, `/admin/community/messages/${id}/dismiss-report`, {
    method: 'PATCH',
  })
}

export function deleteAdminCommunityMessage(token, id) {
  return adminRequest(token, `/admin/community/messages/${id}`, {
    method: 'DELETE',
  })
}

export function listAdminCommunityComments(token, reportedOnly = false) {
  return adminRequest(token, `/admin/community/comments?reportedOnly=${reportedOnly}`)
}

export function dismissAdminCommentReport(token, commentId) {
  return adminRequest(token, `/admin/community/comments/${commentId}/dismiss-report`, {
    method: 'PATCH',
  })
}

export function deleteAdminCommunityComment(token, commentId) {
  return adminRequest(token, `/admin/community/comments/${commentId}`, {
    method: 'DELETE',
  })
}

export function listAdminCommunityReports(token, status = 'OPEN') {
  const query = status ? `?status=${encodeURIComponent(status)}` : ''
  return adminRequest(token, `/admin/community/reports${query}`)
}

export function listAdminCommunityGuidelines(token) {
  return adminRequest(token, '/admin/community/guidelines')
}

export function createAdminCommunityGuideline(token, payload) {
  return adminRequest(token, '/admin/community/guidelines', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAdminCommunityGuideline(token, id, payload) {
  return adminRequest(token, `/admin/community/guidelines/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteAdminCommunityGuideline(token, id) {
  return adminRequest(token, `/admin/community/guidelines/${id}`, {
    method: 'DELETE',
  })
}
