import { beforeEach, describe, expect, it, vi } from 'vitest'

const mockDoc = {
  internal: {
    pageSize: {
      getWidth: () => 595,
      getHeight: () => 842,
    },
  },
  setFillColor: vi.fn(),
  rect: vi.fn(),
  setTextColor: vi.fn(),
  setFont: vi.fn(),
  setFontSize: vi.fn(),
  text: vi.fn(),
  splitTextToSize: vi.fn((text) => [String(text)]),
  setDrawColor: vi.fn(),
  line: vi.fn(),
  addPage: vi.fn(),
  save: vi.fn(),
}

const jsPdfConstructorSpy = vi.fn(function MockJsPdf() {
  return mockDoc
})

vi.mock('jspdf', () => ({
  jsPDF: jsPdfConstructorSpy,
}))

const { downloadComplaintDraftPdf } = await import('./complaintPdf.js')

describe('Module 5 - Complaint Draft PDF Generator Utility', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockDoc.splitTextToSize.mockImplementation((text) => [String(text)])
  })

  it('TC-GH-01: downloadComplaintDraftPdf configures portrait A4 PDF, writes header/category/body, and saves sanitized filename', () => {
    downloadComplaintDraftPdf({
      category: 'Cyberbullying / Online Harassment',
      draftText: 'Line one details.\n\nLine two details.',
    })

    expect(jsPdfConstructorSpy).toHaveBeenCalledWith({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a4',
    })
    expect(mockDoc.text).toHaveBeenCalledWith(
      'SAFECONNECT - COMPLAINT DRAFT (PRIVATE COPY)',
      48,
      27
    )
    expect(mockDoc.text).toHaveBeenCalledWith(
      'Category: Cyberbullying / Online Harassment',
      48,
      72
    )
    expect(mockDoc.text).toHaveBeenCalledWith('Line one details.', 48, expect.any(Number))
    expect(mockDoc.text).toHaveBeenCalledWith('Line two details.', 48, expect.any(Number))
    expect(mockDoc.save).toHaveBeenCalledWith(
      'SafeConnect_Complaint_Draft_cyberbullying-online-harassment.pdf'
    )
  })

  it('TC-GH-02: downloadComplaintDraftPdf paginates long drafts across pages and uses default filename when category is empty', () => {
    const longDraft = Array.from({ length: 60 }, (_, idx) => `Paragraph ${idx + 1}`).join('\n')

    downloadComplaintDraftPdf({
      category: '',
      draftText: longDraft,
    })

    expect(mockDoc.text).toHaveBeenCalledWith('Category: Safety Incident', 48, 72)
    expect(mockDoc.addPage).toHaveBeenCalled()
    expect(mockDoc.save).toHaveBeenCalledWith('SafeConnect_Complaint_Draft_incident.pdf')
  })
})
