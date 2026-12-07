import { MemoryRouter, Navigate, Route, Routes } from 'react-router-dom'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider, useAppContext } from '../context/AppContext.jsx'
import SakhiCirclePage from './SakhiCirclePage.jsx'
import ModerationManager from '../components/admin/ModerationManager.jsx'
import * as communityService from '../services/communityService'
import * as resourcesService from '../services/resourcesService'
import * as adminService from '../services/adminService'

const USER_SESSION = {
  token: 'demo-user-token',
  role: 'USER',
  user: { id: 10, name: 'Kavya Nair', email: 'kavya@example.com', role: 'USER' },
}

const ADMIN_SESSION = {
  token: 'demo-admin-token',
  role: 'ADMIN',
  user: { id: 1, name: 'Admin Moderator', email: 'admin@safeconnect.local', role: 'ADMIN' },
}

function seedSession(session) {
  if (session) {
    sessionStorage.setItem('safeconnect_session', JSON.stringify(session))
  } else {
    sessionStorage.removeItem('safeconnect_session')
  }
}

function ProtectedSakhiRoute({ initialSection = 'feed' }) {
  const { authSession } = useAppContext()
  if (!authSession?.token) {
    return <Navigate to="/login" replace />
  }
  return <SakhiCirclePage initialSection={initialSection} />
}

function renderSakhiRoute(initialEntries = ['/sakhicircle'], session = USER_SESSION) {
  seedSession(session)
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/sakhicircle" element={<ProtectedSakhiRoute initialSection="feed" />} />
          <Route
            path="/sakhicircle/profile"
            element={<ProtectedSakhiRoute initialSection="profile" />}
          />
          <Route
            path="/sakhicircle/saved"
            element={<ProtectedSakhiRoute initialSection="saved" />}
          />
          <Route
            path="/sakhicircle/notifications"
            element={<ProtectedSakhiRoute initialSection="notifications" />}
          />
          <Route
            path="/sakhicircle/guidelines"
            element={<ProtectedSakhiRoute initialSection="guidelines" />}
          />
          <Route path="/login" element={<div>Login Page Redirect Target</div>} />
          <Route path="/get-help" element={<div>Get Help Target</div>} />
        </Routes>
      </MemoryRouter>
    </AppProvider>
  )
}

function mockBaselineCommunityApis({
  entries = [],
  guidelines = [{ id: 1, title: 'Be Kind', description: 'Speak respectfully to everyone.' }],
  notifications = [],
  saved = [],
  guides = [{ slug: 'digital-privacy', title: 'Lock Your Social Profiles', summary: 'Stay private.' }],
} = {}) {
  vi.spyOn(communityService, 'fetchCommunityEntries').mockResolvedValue(entries)
  vi.spyOn(communityService, 'fetchCommunityGuidelines').mockResolvedValue(guidelines)
  vi.spyOn(communityService, 'fetchCommunityNotifications').mockResolvedValue(notifications)
  vi.spyOn(communityService, 'fetchSavedCommunityPosts').mockResolvedValue(saved)
  vi.spyOn(resourcesService, 'fetchPublishedGuides').mockResolvedValue(guides)
}

describe('Module 6 - SakhiCircle Community & Admin Moderation', () => {
  let consoleErrorSpy

  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    cleanup()
    expect(consoleErrorSpy).not.toHaveBeenCalled()
  })

  it('TC-SC-04: SakhiCirclePage renders Navbar, support sidebar, feed, nav sidebar with counts, mobile nav, and Footer', async () => {
    mockBaselineCommunityApis({
      notifications: [
        {
          id: 'comment-1',
          type: 'COMMENT',
          actorName: 'Anonymous Sakhi',
          messageId: 101,
          entryType: 'STORY',
          targetTitle: 'My Confidence Story',
          excerpt: 'Very inspiring!',
          createdAt: '2026-10-10T10:00:00Z',
        },
      ],
      saved: [
        {
          id: 101,
          entryType: 'STORY',
          authorName: 'Meera',
          content: 'Saved story content',
          createdAt: '2026-10-10T09:00:00Z',
        },
      ],
    })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByText('Lock Your Social Profiles')).toBeInTheDocument()
    })

    expect(screen.getByRole('heading', { name: /welcome to sakhicircle/i })).toBeInTheDocument()
    expect(screen.getByLabelText('Community support')).toBeInTheDocument()
    expect(screen.getByLabelText('SakhiCircle navigation')).toBeInTheDocument()
    expect(screen.getByLabelText('SakhiCircle mobile navigation')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /open get help/i })).toHaveAttribute('href', '/get-help')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('TC-SC-05: Community feed shows loading skeletons, renders STORY & QUESTION posts newest-first, opens story reader, and filters by search', async () => {
    const sampleEntries = [
      {
        id: 1,
        entryType: 'QUESTION',
        category: 'Cyber Safety',
        authorName: 'Riya Verma',
        anonymous: false,
        mine: false,
        title: 'Blocking unknown callers',
        content: 'What app permissions should I revoke first?',
        likeCount: 2,
        likedByCurrentUser: false,
        savedByCurrentUser: false,
        commentCount: 0,
        comments: [],
        reported: false,
        createdAt: '2026-10-01T10:00:00Z',
      },
      {
        id: 2,
        entryType: 'STORY',
        category: 'Personal Growth',
        authorName: 'Anonymous Sakhi',
        anonymous: true,
        mine: false,
        title: 'Speaking Up at College',
        content: 'Reporting harassment helped protect others on campus too.',
        likeCount: 5,
        likedByCurrentUser: true,
        savedByCurrentUser: false,
        commentCount: 1,
        comments: [
          {
            id: 55,
            authorName: 'Divya',
            anonymous: false,
            content: 'Thank you for your courage!',
            reported: false,
            replies: [],
            createdAt: '2026-10-02T11:00:00Z',
          },
        ],
        reported: false,
        createdAt: '2026-10-02T10:00:00Z',
      },
    ]

    mockBaselineCommunityApis({ entries: sampleEntries })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    expect(document.querySelectorAll('.animate-pulse').length).toBeGreaterThan(0)

    await waitFor(() => {
      expect(screen.getByText('Blocking unknown callers')).toBeInTheDocument()
    })

    // STORY appears in Highlighted Stories section + main feed; open full story reader modal
    const highlightedSection = screen.getByLabelText('Highlighted Stories')
    expect(within(highlightedSection).getByText('Speaking Up at College')).toBeInTheDocument()
    fireEvent.click(within(highlightedSection).getByRole('button', { name: /read story/i }))
    expect(screen.getByRole('button', { name: /close story reader/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /close story reader/i }))

    // Badges and anonymous marker
    expect(screen.getAllByText('STORY').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('QUESTION')).toBeInTheDocument()
    expect(screen.getAllByText('Anonymous Sakhi').length).toBeGreaterThanOrEqual(1)

    // Search filters feed articles (Highlighted Stories stays pinned above) and shows zero-match empty state
    const searchInput = screen.getByPlaceholderText(/search posts, stories, or questions/i)
    fireEvent.change(searchInput, { target: { value: 'revoke first' } })
    const filteredArticles = Array.from(document.querySelectorAll('article'))
    expect(filteredArticles).toHaveLength(1)
    expect(within(filteredArticles[0]).getByText('Blocking unknown callers')).toBeInTheDocument()

    fireEvent.change(searchInput, { target: { value: 'zzzz-no-post-match' } })
    expect(screen.getByText('No Posts Found')).toBeInTheDocument()
    expect(screen.getByText('No posts match your search.')).toBeInTheDocument()
  })

  it('TC-SC-06: CreatePostModal validates empty content, switches STORY/QUESTION types, creates anonymous question, and supports editing own post', async () => {
    const initialEntries = [
      {
        id: 10,
        entryType: 'STORY',
        category: 'Personal Growth',
        authorName: 'Kavya Nair',
        anonymous: false,
        mine: true,
        title: 'Initial Story',
        content: 'Original shared story body.',
        likeCount: 0,
        likedByCurrentUser: false,
        savedByCurrentUser: false,
        commentCount: 0,
        comments: [],
        reported: false,
        createdAt: '2026-10-03T10:00:00Z',
      },
    ]

    mockBaselineCommunityApis({ entries: initialEntries })
    const createSpy = vi.spyOn(communityService, 'createCommunityEntry').mockResolvedValue({
      id: 11,
      entryType: 'QUESTION',
      authorName: 'Anonymous Sakhi',
      anonymous: true,
      content: 'Where can students report hostel safety concerns anonymously?',
    })
    const updateSpy = vi.spyOn(communityService, 'updateOwnCommunityEntry').mockResolvedValue({
      ...initialEntries[0],
      content: 'Edited story body.',
    })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getAllByText('Initial Story').length).toBeGreaterThanOrEqual(1)
    })

    // Open Create Post modal -> empty content keeps Publish button disabled
    fireEvent.click(screen.getByRole('button', { name: /create post/i }))
    const publishBtn = screen.getByRole('button', { name: /^publish$/i })
    expect(publishBtn).toBeDisabled()

    // Switch type to QUESTION, fill fields, toggle anonymous, and publish
    fireEvent.click(screen.getByRole('button', { name: /question ask a question/i }))
    fireEvent.change(screen.getByLabelText(/optional headline/i), {
      target: { value: 'Hostel Safety Escalation' },
    })
    fireEvent.change(screen.getByLabelText(/^message$/i), {
      target: { value: '  Where can students report hostel safety concerns anonymously?  ' },
    })
    fireEvent.change(screen.getByLabelText(/optional category/i), {
      target: { value: 'Personal Safety' },
    })
    fireEvent.click(screen.getByRole('checkbox', { name: /post anonymously/i }))
    expect(publishBtn).not.toBeDisabled()

    await act(async () => {
      fireEvent.click(publishBtn)
    })

    expect(createSpy).toHaveBeenCalledWith('demo-user-token', {
      entryType: 'QUESTION',
      category: 'Personal Safety',
      title: 'Hostel Safety Escalation',
      content: 'Where can students report hostel safety concerns anonymously?',
      anonymous: true,
    })
    expect(
      screen.getByText('Your question has been posted to the SakhiCircle feed.')
    ).toBeInTheDocument()

    // Edit own post via Three-Dot menu
    fireEvent.click(screen.getByLabelText('Post options'))
    fireEvent.click(screen.getByRole('button', { name: /edit post/i }))
    expect(screen.getByRole('heading', { name: 'Edit Post' })).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText(/^message$/i), {
      target: { value: 'Edited story body.' },
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save changes/i }))
    })
    expect(updateSpy).toHaveBeenCalledWith('demo-user-token', 10, {
      entryType: 'STORY',
      category: 'Personal Growth',
      title: 'Initial Story',
      content: 'Edited story body.',
      anonymous: false,
    })
    expect(screen.getByText('Your post has been updated.')).toBeInTheDocument()
  })

  it('TC-SC-07: Like and Unlike toggle updates likeCount and active state cleanly', async () => {
    mockBaselineCommunityApis({
      entries: [
        {
          id: 21,
          entryType: 'POST',
          authorName: 'Meera',
          content: 'Stay safe during evening commute.',
          likeCount: 3,
          likedByCurrentUser: false,
          commentCount: 0,
          comments: [],
          createdAt: '2026-10-05T10:00:00Z',
        },
      ],
    })
    const likeSpy = vi
      .spyOn(communityService, 'toggleCommunityLike')
      .mockResolvedValueOnce({ messageId: 21, likeCount: 4, likedByCurrentUser: true })
      .mockResolvedValueOnce({ messageId: 21, likeCount: 3, likedByCurrentUser: false })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByText('Stay safe during evening commute.')).toBeInTheDocument()
    })

    const likeBtn = screen.getByRole('button', { name: '3' })
    await act(async () => {
      fireEvent.click(likeBtn)
    })
    expect(likeSpy).toHaveBeenNthCalledWith(1, 'demo-user-token', 21)
    expect(screen.getByRole('button', { name: '4' })).toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: '4' }))
    })
    expect(likeSpy).toHaveBeenNthCalledWith(2, 'demo-user-token', 21)
    expect(screen.getByRole('button', { name: '3' })).toBeInTheDocument()
  })

  it('TC-SC-08: Comments, nested replies, anonymous replies, and empty comment validation work on posts and questions', async () => {
    const baseQuestion = {
      id: 31,
      entryType: 'QUESTION',
      authorName: 'Sonal',
      title: 'Need cyber portal guidance',
      content: 'Which evidence should I attach first?',
      likeCount: 0,
      commentCount: 1,
      comments: [
        {
          id: 301,
          authorName: 'Ananya',
          anonymous: false,
          content: 'Attach uncropped screenshots.',
          reported: false,
          replies: [
            {
              id: 302,
              authorName: 'Anonymous Sakhi',
              anonymous: true,
              content: 'Also keep transaction UTR IDs.',
              reported: false,
              createdAt: '2026-10-05T12:00:00Z',
            },
          ],
          createdAt: '2026-10-05T11:00:00Z',
        },
      ],
      createdAt: '2026-10-05T10:00:00Z',
    }

    mockBaselineCommunityApis({ entries: [baseQuestion] })
    const addCommentSpy = vi
      .spyOn(communityService, 'addCommunityComment')
      .mockResolvedValue({ id: 303, content: 'Save profile URLs too.', anonymous: true })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByText('Need cyber portal guidance')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: /1 answer/i }))
    expect(screen.getByText('Attach uncropped screenshots.')).toBeInTheDocument()
    expect(screen.getByText('Also keep transaction UTR IDs.')).toBeInTheDocument()

    const sendBtn = screen.getByRole('button', { name: /^send$/i })
    expect(sendBtn).toBeDisabled()

    // Select Reply target, then cancel, then submit anonymous top-level response
    fireEvent.click(screen.getByRole('button', { name: /^reply$/i }))
    expect(screen.getByText(/replying to/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^reply$/i }))
    fireEvent.click(screen.getByRole('checkbox', { name: /respond as anonymous sakhi/i }))
    fireEvent.change(screen.getByPlaceholderText(/reply to ananya/i), {
      target: { value: 'Save profile URLs too.' },
    })

    await act(async () => {
      fireEvent.click(sendBtn)
    })

    expect(addCommentSpy).toHaveBeenCalledWith('demo-user-token', 31, {
      content: 'Save profile URLs too.',
      parentCommentId: 301,
      anonymous: true,
    })
    expect(screen.getByText('Your response has been posted.')).toBeInTheDocument()
  })

  it('TC-SC-09: Post and comment reporting opens ReportModal and submits combined reason and optional notes', async () => {
    mockBaselineCommunityApis({
      entries: [
        {
          id: 41,
          entryType: 'POST',
          authorName: 'Member Two',
          content: 'Post requiring review.',
          likeCount: 0,
          commentCount: 1,
          comments: [
            {
              id: 401,
              authorName: 'Member Three',
              content: 'Comment to report.',
              reported: false,
              replies: [],
              createdAt: '2026-10-05T10:05:00Z',
            },
          ],
          reported: false,
          createdAt: '2026-10-05T10:00:00Z',
        },
      ],
    })
    const reportPostSpy = vi
      .spyOn(communityService, 'reportCommunityEntry')
      .mockResolvedValue({ id: 41, reported: true })
    const reportCommentSpy = vi
      .spyOn(communityService, 'reportCommunityComment')
      .mockResolvedValue({ id: 401, reported: true })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByText('Post requiring review.')).toBeInTheDocument()
    })

    // Report post
    fireEvent.click(screen.getByRole('button', { name: /^report$/i }))
    expect(screen.getByRole('heading', { name: 'Report Post' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Spam or misleading advice' }))
    fireEvent.change(screen.getByLabelText(/additional context/i), {
      target: { value: 'Contains external phishing link.' },
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /submit report/i }))
    })
    expect(reportPostSpy).toHaveBeenCalledWith(
      'demo-user-token',
      41,
      'Spam or misleading advice: Contains external phishing link.'
    )

    // Report comment
    fireEvent.click(screen.getByRole('button', { name: /1 comment/i }))
    const commentBlock = screen.getByText('Comment to report.').closest('div').parentElement
    fireEvent.click(within(commentBlock).getByRole('button', { name: /report/i }))
    expect(screen.getByRole('heading', { name: 'Report Comment' })).toBeInTheDocument()
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /submit report/i }))
    })
    expect(reportCommentSpy).toHaveBeenCalledWith(
      'demo-user-token',
      401,
      expect.stringContaining('Bullying or harassment')
    )
  })

  it('TC-SC-10: Save & unsave posts update Saved Posts section and Open in Feed focuses the selected post', async () => {
    const post = {
      id: 51,
      entryType: 'STORY',
      category: 'Inspirational Stories',
      authorName: 'Neha',
      title: 'Finding Support Early',
      content: 'Reaching out early gave me clarity.',
      likeCount: 1,
      likedByCurrentUser: false,
      savedByCurrentUser: false,
      commentCount: 0,
      comments: [],
      createdAt: '2026-10-06T10:00:00Z',
    }
    const otherPost = {
      id: 52,
      entryType: 'POST',
      authorName: 'Pooja',
      content: 'Unrelated second post.',
      likeCount: 0,
      commentCount: 0,
      comments: [],
      createdAt: '2026-10-06T09:00:00Z',
    }

    mockBaselineCommunityApis({ entries: [post, otherPost], saved: [] })
    const saveSpy = vi
      .spyOn(communityService, 'toggleCommunitySave')
      .mockResolvedValueOnce({ messageId: 51, savedByCurrentUser: true })

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getAllByText('Finding Support Early').length).toBeGreaterThanOrEqual(1)
    })

    // Bookmark button on card -> saves post & reloads saved list
    communityService.fetchSavedCommunityPosts.mockResolvedValue([
      { ...post, savedByCurrentUser: true },
    ])
    const saveButtons = screen.getAllByLabelText('Save post')
    await act(async () => {
      fireEvent.click(saveButtons[0])
    })
    expect(saveSpy).toHaveBeenCalledWith('demo-user-token', 51)
    expect(screen.getByText('Saved to your Saved Posts.')).toBeInTheDocument()

    // Navigate to Saved Posts view, verify card, test unsave + Open in Feed
    const navSidebar = screen.getByLabelText('SakhiCircle navigation')
    await act(async () => {
      fireEvent.click(within(navSidebar).getByRole('button', { name: /saved posts/i }))
    })
    await waitFor(() => {
      expect(screen.getByText('Reaching out early gave me clarity.')).toBeInTheDocument()
    })

    // Test Unsave action from Saved Posts view, then restore via Open in Feed check
    saveSpy.mockResolvedValueOnce({ messageId: 51, savedByCurrentUser: false })
    communityService.fetchSavedCommunityPosts.mockResolvedValueOnce([])
    const savedArticle = screen.getByText('Reaching out early gave me clarity.').closest('article')
    await act(async () => {
      fireEvent.click(within(savedArticle).getByRole('button', { name: /^saved$/i }))
    })
    expect(screen.getByText('Removed from Saved Posts.')).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.getByText('No Saved Posts Yet')).toBeInTheDocument()
    })

    // Re-mock saved post, revisit Saved Posts, and test Open in Feed focusing
    communityService.fetchSavedCommunityPosts.mockResolvedValue([
      { ...post, savedByCurrentUser: true },
    ])
    await act(async () => {
      fireEvent.click(within(navSidebar).getByRole('button', { name: /^home \/ community feed$/i }))
    })
    await act(async () => {
      fireEvent.click(within(navSidebar).getByRole('button', { name: /saved posts/i }))
    })
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /open in feed/i })).toBeInTheDocument()
    })

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /open in feed/i }))
    })
    await waitFor(() => {
      expect(screen.getByText('Viewing selected post')).toBeInTheDocument()
    })
    expect(screen.queryByText('Unrelated second post.')).not.toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /show all feed posts/i }))
    })
    await waitFor(() => {
      expect(screen.getByText('Unrelated second post.')).toBeInTheDocument()
    })
  })

  it('TC-SC-11: SakhiNotificationsSection renders LIKE/ANSWER/REPLY/COMMENT items and empty state', async () => {
    mockBaselineCommunityApis({
      notifications: [
        {
          id: 'n1',
          type: 'ANSWER',
          actorName: 'Anonymous Sakhi',
          messageId: 10,
          entryType: 'QUESTION',
          targetTitle: 'How to secure Instagram?',
          excerpt: 'Enable 2FA first.',
          createdAt: '2026-10-06T12:00:00Z',
        },
        {
          id: 'n2',
          type: 'LIKE',
          actorName: 'Aditi',
          messageId: 11,
          entryType: 'STORY',
          targetTitle: 'Brave Step',
          createdAt: '2026-10-06T11:00:00Z',
        },
      ],
    })

    const { unmount } = renderSakhiRoute(['/sakhicircle/notifications'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Notifications' })).toBeInTheDocument()
    })
    expect(screen.getByText('Anonymous Sakhi')).toBeInTheDocument()
    expect(screen.getByText(/answered your question/i)).toBeInTheDocument()
    expect(screen.getByText(/liked your story/i)).toBeInTheDocument()
    unmount()

    mockBaselineCommunityApis({ notifications: [] })
    renderSakhiRoute(['/sakhicircle/notifications'], USER_SESSION)
    await waitFor(() => {
      expect(screen.getByText('All Caught Up')).toBeInTheDocument()
    })
  })

  it('TC-SC-12: SakhiProfileSection loads member tabs, updates profile name/bio, and deletes own entry via ConfirmDeleteModal', async () => {
    mockBaselineCommunityApis()
    vi.spyOn(communityService, 'fetchCommunityProfile').mockResolvedValue({
      id: 10,
      fullName: 'Kavya Nair',
      email: 'kavya@example.com',
      profileBio: 'Campus safety volunteer.',
      createdAt: '2026-09-01T10:00:00Z',
      posts: [
        {
          id: 70,
          entryType: 'POST',
          category: 'College Life',
          title: 'Campus Escort Timing',
          content: 'Evening shuttle leaves Gate 2 at 7 PM.',
          commentCount: 2,
          createdAt: '2026-10-04T10:00:00Z',
        },
      ],
      questions: [],
      stories: [
        {
          id: 71,
          entryType: 'STORY',
          anonymous: true,
          category: 'Personal Growth',
          title: 'Finding My Voice',
          content: 'Speaking up matters.',
          commentCount: 1,
          createdAt: '2026-10-04T09:00:00Z',
        },
      ],
    })
    const updateProfileSpy = vi
      .spyOn(communityService, 'updateCommunityProfile')
      .mockResolvedValue({
        id: 10,
        fullName: 'Kavya N.',
        profileBio: 'Updated safety advocate bio.',
        posts: [],
        questions: [],
        stories: [],
      })
    const deleteSpy = vi
      .spyOn(communityService, 'deleteOwnCommunityEntry')
      .mockResolvedValue({ message: 'Deleted successfully.' })

    renderSakhiRoute(['/sakhicircle/profile'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Kavya Nair' })).toBeInTheDocument()
    })
    expect(screen.getByText('Campus Escort Timing')).toBeInTheDocument()

    // Switch to Questions (empty) and Stories (anonymous badge)
    fireEvent.click(screen.getByRole('button', { name: /my questions \(0\)/i }))
    expect(screen.getByText(/you haven't shared any questions yet/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /my stories \(1\)/i }))
    expect(screen.getByText('Finding My Voice')).toBeInTheDocument()
    expect(screen.getByText('Anonymous')).toBeInTheDocument()

    // Delete story via ConfirmDeleteModal
    fireEvent.click(screen.getByLabelText('Delete item'))
    expect(screen.getByRole('heading', { name: 'Delete Story?' })).toBeInTheDocument()
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /^delete$/i }))
    })
    expect(deleteSpy).toHaveBeenCalledWith('demo-user-token', 71)
    expect(screen.getByText('Story deleted.')).toBeInTheDocument()

    // Edit Profile modal
    fireEvent.click(screen.getByRole('button', { name: /edit profile/i }))
    const nameInput = screen.getByDisplayValue('Kavya Nair')
    fireEvent.change(nameInput, { target: { value: 'Kavya N.' } })
    fireEvent.change(screen.getByDisplayValue('Campus safety volunteer.'), {
      target: { value: 'Updated safety advocate bio.' },
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save changes/i }))
    })
    expect(updateProfileSpy).toHaveBeenCalledWith('demo-user-token', {
      fullName: 'Kavya N.',
      profileBio: 'Updated safety advocate bio.',
    })
    expect(screen.getByText('Your profile has been updated.')).toBeInTheDocument()
  })

  it('TC-SC-13: GuidelinesViewSection displays community rules cleanly and handles empty guideline list', async () => {
    mockBaselineCommunityApis({
      guidelines: [
        { id: 1, title: 'Respect Anonymous Posts', description: 'Never try to identify peers.' },
      ],
    })
    const { unmount } = renderSakhiRoute(['/sakhicircle/guidelines'], USER_SESSION)
    await waitFor(() => {
      expect(screen.getByText('Respect Anonymous Posts')).toBeInTheDocument()
    })
    expect(screen.getByText('Never try to identify peers.')).toBeInTheDocument()
    unmount()

    mockBaselineCommunityApis({ guidelines: [] })
    renderSakhiRoute(['/sakhicircle/guidelines'], USER_SESSION)
    await waitFor(() => {
      expect(screen.getByText('No active guidelines configured.')).toBeInTheDocument()
    })
  })

  it('TC-SC-14: Unauthenticated visitor redirects to /login and 401 API response clears session cleanly', async () => {
    renderSakhiRoute(['/sakhicircle'], null)
    expect(screen.getByText('Login Page Redirect Target')).toBeInTheDocument()
    cleanup()

    // Authenticated session receives 401 -> clears session & redirects to /login
    vi.spyOn(communityService, 'fetchCommunityEntries').mockRejectedValue({
      status: 401,
      message: 'Unauthorized',
    })
    vi.spyOn(communityService, 'fetchCommunityGuidelines').mockResolvedValue([])
    vi.spyOn(communityService, 'fetchCommunityNotifications').mockResolvedValue([])
    vi.spyOn(communityService, 'fetchSavedCommunityPosts').mockResolvedValue([])
    vi.spyOn(resourcesService, 'fetchPublishedGuides').mockResolvedValue([])

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)
    await waitFor(() => {
      expect(screen.getByText('Login Page Redirect Target')).toBeInTheDocument()
    })
    expect(sessionStorage.getItem('safeconnect_session')).toBeNull()
  })

  it('TC-SC-15: ADMIN account visiting member-only Saved or Profile section skips restricted API calls and displays notice', async () => {
    mockBaselineCommunityApis()
    const profileSpy = vi.spyOn(communityService, 'fetchCommunityProfile')
    const savedSpy = vi.spyOn(communityService, 'fetchSavedCommunityPosts')

    renderSakhiRoute(['/sakhicircle/profile'], ADMIN_SESSION)

    await waitFor(() => {
      expect(screen.getByText('Member Profile is restricted to USER accounts.')).toBeInTheDocument()
    })
    expect(profileSpy).not.toHaveBeenCalled()
    expect(savedSpy).not.toHaveBeenCalled()
  })

  it('TC-SC-16: Responsive mobile top bar & bottom navigation open composer, navigate sections, and log out cleanly', async () => {
    mockBaselineCommunityApis()

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /welcome to sakhicircle/i })).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: /^create$/i }))
    expect(screen.getByRole('heading', { name: 'Create Post' })).toBeInTheDocument()
    fireEvent.click(screen.getByLabelText('Close post composer'))

    const mobileNav = screen.getByLabelText('SakhiCircle mobile navigation')
    await act(async () => {
      fireEvent.click(within(mobileNav).getByRole('button', { name: 'Rules' }))
    })
    expect(
      screen.getByRole('heading', { name: 'SakhiCircle Community Guidelines' })
    ).toBeInTheDocument()

    fireEvent.click(screen.getByLabelText('Logout'))
    expect(screen.getByText('Login Page Redirect Target')).toBeInTheDocument()
  })

  it('TC-SC-17: Admin ModerationManager reveals moderator author details on anonymous entries, manages reports, blocks users, and adds guidelines', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const listMsgsSpy = vi
      .spyOn(adminService, 'listAdminCommunityMessages')
      .mockResolvedValue([
        {
          id: 90,
          entryType: 'QUESTION',
          category: 'Cyber Safety',
          title: 'Flagged Question',
          content: 'Suspicious content body',
          authorId: 25,
          authorName: 'Riya Sharma',
          authorEmail: 'riya@example.com',
          authorBlocked: false,
          anonymous: true,
          reported: true,
          reportReason: 'Spam',
          commentCount: 0,
          comments: [],
        },
      ])
    const dismissSpy = vi.spyOn(adminService, 'dismissAdminReport').mockResolvedValue({})
    const blockSpy = vi.spyOn(adminService, 'setAdminUserBlocked').mockResolvedValue({})
    const reportsSpy = vi
      .spyOn(adminService, 'listAdminCommunityReports')
      .mockResolvedValue([
        {
          id: 500,
          targetType: 'QUESTION',
          targetId: 90,
          messageId: 90,
          status: 'OPEN',
          reporterName: 'Meera',
          reporterEmail: 'meera@example.com',
          targetAuthorName: 'Riya Sharma',
          targetAuthorEmail: 'riya@example.com',
          reason: 'Spam',
        },
      ])
    const guidelinesSpy = vi
      .spyOn(adminService, 'listAdminCommunityGuidelines')
      .mockResolvedValue([])
    const createGuidelineSpy = vi
      .spyOn(adminService, 'createAdminCommunityGuideline')
      .mockResolvedValue({ id: 2 })

    render(
      <MemoryRouter>
        <ModerationManager token="demo-admin-token" />
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByText('Flagged Question')).toBeInTheDocument()
    })
    expect(listMsgsSpy).toHaveBeenCalled()
    expect(screen.getByText(/Posted Anonymously/)).toBeInTheDocument()
    expect(screen.getByText(/Riya Sharma/)).toBeInTheDocument()
    expect(screen.getByText(/ID #25/)).toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /clear report/i }))
    })
    expect(dismissSpy).toHaveBeenCalledWith('demo-admin-token', 90)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /block author/i }))
    })
    expect(blockSpy).toHaveBeenCalledWith('demo-admin-token', 25, true)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /reported queue/i }))
    })
    await waitFor(() => {
      expect(reportsSpy).toHaveBeenCalledWith('demo-admin-token', 'OPEN')
    })
    expect(screen.getByText('QUESTION #90')).toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /community guidelines/i }))
    })
    await waitFor(() => {
      expect(guidelinesSpy).toHaveBeenCalledWith('demo-admin-token')
    })
    fireEvent.change(screen.getByPlaceholderText(/e\.g\., respect anonymous members/i), {
      target: { value: 'Verify before sharing links' },
    })
    fireEvent.change(screen.getByPlaceholderText(/explain clearly how members should uphold this rule/i), {
      target: { value: 'Never post unverified phishing URLs.' },
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /add guideline/i }))
    })
    expect(createGuidelineSpy).toHaveBeenCalledWith('demo-admin-token', {
      title: 'Verify before sharing links',
      description: 'Never post unverified phishing URLs.',
      displayOrder: 1,
      active: true,
    })
  })

  it('TC-SC-18: Feed API failure renders graceful error alert banner without crashing or logging console errors', async () => {
    vi.spyOn(communityService, 'fetchCommunityEntries').mockRejectedValue(
      new Error('Community service unreachable.')
    )
    vi.spyOn(communityService, 'fetchCommunityGuidelines').mockResolvedValue([])
    vi.spyOn(communityService, 'fetchCommunityNotifications').mockResolvedValue([])
    vi.spyOn(communityService, 'fetchSavedCommunityPosts').mockResolvedValue([])
    vi.spyOn(resourcesService, 'fetchPublishedGuides').mockRejectedValue(new Error('Optional skip'))

    renderSakhiRoute(['/sakhicircle'], USER_SESSION)

    await waitFor(() => {
      expect(screen.getByText('Community service unreachable.')).toBeInTheDocument()
    })
    expect(screen.getByText('No Posts Found')).toBeInTheDocument()
  })
})
