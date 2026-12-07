import { jsPDF } from 'jspdf'

/**
 * Generates a cleanly formatted, multi-page PDF complaint draft directly in the user's browser.
 * SafeConnect does not transmit or submit complaint drafts to any server or authority.
 */
export function downloadComplaintDraftPdf({ category, draftText }) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const marginX = 48
  const maxWidth = pageWidth - marginX * 2
  let y = 52

  // Header
  doc.setFillColor(109, 40, 217)
  doc.rect(0, 0, pageWidth, 44, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('SAFECONNECT - COMPLAINT DRAFT (PRIVATE COPY)', marginX, 27)

  y = 72
  doc.setTextColor(76, 29, 149)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(14)
  doc.text(`Category: ${category || 'Safety Incident'}`, marginX, y)
  y += 18

  doc.setTextColor(71, 85, 105)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  const disclaimer =
    'Disclaimer: Prepared privately by the user via SafeConnect. SafeConnect does not submit complaints directly. Submit through official portals (such as cybercrime.gov.in, 112, police, or NCW/ICC).'
  const disclaimerLines = doc.splitTextToSize(disclaimer, maxWidth)
  doc.text(disclaimerLines, marginX, y)
  y += disclaimerLines.length * 13 + 10

  doc.setDrawColor(221, 214, 254)
  doc.line(marginX, y, pageWidth - marginX, y)
  y += 20

  // Body lines with automatic page breaks
  doc.setTextColor(15, 23, 42)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)

  const paragraphs = String(draftText || '').split(/\r?\n/)
  const lineHeight = 16

  for (const para of paragraphs) {
    if (!para.trim()) {
      y += 9
      if (y > pageHeight - 54) {
        doc.addPage()
        y = 52
      }
      continue
    }

    const wrapped = doc.splitTextToSize(para, maxWidth)
    for (const line of wrapped) {
      if (y > pageHeight - 54) {
        doc.addPage()
        y = 52
      }
      doc.text(line, marginX, y)
      y += lineHeight
    }
  }

  const safeSlug = String(category || 'incident')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  doc.save(`SafeConnect_Complaint_Draft_${safeSlug || 'report'}.pdf`)
}
