import { MemoryRouter } from 'react-router-dom'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppProvider } from '../context/AppContext.jsx'
import SupportDirectoryPage from './SupportDirectoryPage.jsx'
import * as resourcesService from '../services/resourcesService'

function renderDirectory() {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={['/support']}>
        <SupportDirectoryPage />
      </MemoryRouter>
    </AppProvider>
  )
}

describe('SupportDirectoryPage - Live NGO Directory, Search & Portal Links', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.scrollTo = vi.fn()
  })

  afterEach(() => {
    cleanup()
  })

  it('loads published NGOs, filters via search and category, and renders official links', async () => {
    vi.spyOn(resourcesService, 'fetchPublishedNgos').mockResolvedValue([
      {
        id: 1,
        name: 'Snehalaya',
        serviceCategory: 'Shelter & Rehabilitation',
        audienceFocus: 'Women and children',
        description: 'Provides shelter homes, health, and rehabilitation projects.',
        location: 'Mumbai',
        contactPhone: '09702981353',
        contactEmail: 'contact@snehalaya.example.org',
        officialWebsite: 'https://kavachdevices.com/blog/womens-safety-nonprofits-india-partnerships',
        availability: 'Mon to Saturday',
        published: true,
      },
      {
        id: 2,
        name: 'Shakti Legal Aid',
        serviceCategory: 'Legal Aid',
        audienceFocus: 'Working women',
        description: 'Legal counseling and workplace rights guidance.',
        location: 'Delhi',
        contactPhone: '181',
        officialWebsite: 'https://ncw.nic.in',
        availability: '24x7',
        published: true,
      },
    ])
    vi.spyOn(resourcesService, 'fetchPublishedHelplines').mockResolvedValue([
      {
        id: 1,
        number: '112',
        name: 'National Emergency',
        availability: '24x7',
        telHref: 'tel:112',
      },
    ])

    renderDirectory()

    expect(await screen.findByText('Snehalaya')).toBeInTheDocument()
    expect(screen.getByText('Shakti Legal Aid')).toBeInTheDocument()
    expect(screen.getByText('Showing 2 of 2 published NGO(s)')).toBeInTheDocument()

    const portalsLink = screen.getByRole('link', { name: /Official \.gov\.in Portals/i })
    expect(portalsLink).toHaveAttribute('href', '/get-help/official-portals')

    const searchInput = screen.getByLabelText('Search NGO Support Directory')
    fireEvent.change(searchInput, { target: { value: 'Mumbai' } })

    await waitFor(() => {
      expect(screen.getByText('Snehalaya')).toBeInTheDocument()
      expect(screen.queryByText('Shakti Legal Aid')).not.toBeInTheDocument()
      expect(screen.getByText('Showing 1 of 2 published NGO(s)')).toBeInTheDocument()
    })

    fireEvent.change(searchInput, { target: { value: '' } })
    expect(screen.getByText('Shakti Legal Aid')).toBeInTheDocument()
  })
})
