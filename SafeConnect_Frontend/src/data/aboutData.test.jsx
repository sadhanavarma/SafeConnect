import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CORE_VALUES } from './aboutData'

describe('aboutData & CoreValuesSection resilience', () => {
  afterEach(() => {
    vi.doUnmock('./aboutData')
    vi.resetModules()
  })

  it('TC-AB-01: CORE_VALUES exports 6 unique core values with valid fields', () => {
    expect(Array.isArray(CORE_VALUES)).toBe(true)
    expect(CORE_VALUES).toHaveLength(6)

    const ids = new Set()
    const validIcons = new Set(['ShieldCheck', 'Users', 'Handshake', 'Heart', 'BookOpen', 'Lock'])

    for (const item of CORE_VALUES) {
      expect(typeof item.id).toBe('string')
      expect(item.id.trim().length).toBeGreaterThan(0)
      expect(typeof item.title).toBe('string')
      expect(item.title.trim().length).toBeGreaterThan(0)
      expect(typeof item.description).toBe('string')
      expect(item.description.trim().length).toBeGreaterThan(0)
      expect(validIcons.has(item.iconName)).toBe(true)
      ids.add(item.id)
    }
    expect(ids.size).toBe(6)
  })

  it('TC-AB-06: CoreValuesSection handles unknown iconName fallback and empty values cleanly', async () => {
    vi.resetModules()
    vi.doMock('./aboutData', () => ({
      CORE_VALUES: [
        {
          id: 'custom-val',
          title: 'Resilience',
          description: 'Recovering safely from incidents.',
          iconName: 'NonExistentIcon',
        },
      ],
    }))

    const { default: MockedCoreValues } = await import('../components/about/CoreValuesSection.jsx')
    const { unmount } = render(<MockedCoreValues />)
    expect(screen.getByText('Our Core Values')).toBeInTheDocument()
    expect(screen.getByText('Resilience')).toBeInTheDocument()
    expect(screen.getByText('Recovering safely from incidents.')).toBeInTheDocument()
    unmount()

    vi.resetModules()
    vi.doMock('./aboutData', () => ({ CORE_VALUES: [] }))
    const { default: EmptyCoreValues } = await import('../components/about/CoreValuesSection.jsx')
    render(<EmptyCoreValues />)
    expect(screen.getByRole('heading', { level: 2, name: 'Our Core Values' })).toBeInTheDocument()
  })
})
