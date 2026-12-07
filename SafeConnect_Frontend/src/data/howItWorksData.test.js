import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  AUTH_REQUIRED_ITEMS,
  GET_HELP_TOOLS,
  HOW_IT_WORKS_FAQS,
  JOURNEY_STEPS,
  LOGIN_STEPS,
  PUBLIC_ACCESS_ITEMS,
  REGISTRATION_STEPS,
  SAFETY_RESOURCE_ITEMS,
  SAKHICIRCLE_FEATURES,
} from './howItWorksData'

describe('howItWorksData integrity & route alignment', () => {
  it('TC-HIW-01: exports complete structured datasets matching defined App.jsx routes', () => {
    expect(JOURNEY_STEPS).toHaveLength(4)
    expect(SAFETY_RESOURCE_ITEMS).toHaveLength(6)
    expect(GET_HELP_TOOLS).toHaveLength(6)
    expect(SAKHICIRCLE_FEATURES).toHaveLength(8)
    expect(PUBLIC_ACCESS_ITEMS).toHaveLength(15)
    expect(AUTH_REQUIRED_ITEMS).toHaveLength(9)
    expect(REGISTRATION_STEPS).toHaveLength(6)
    expect(LOGIN_STEPS).toHaveLength(4)
    expect(HOW_IT_WORKS_FAQS).toHaveLength(8)

    const appSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src', 'App.jsx'),
      'utf8'
    )
    const registeredPaths = new Set(
      [...appSource.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1])
    )

    const allLinks = [
      ...JOURNEY_STEPS.map((s) => s.to),
      ...SAFETY_RESOURCE_ITEMS.map((s) => s.to),
      ...GET_HELP_TOOLS.map((s) => s.to),
      ...PUBLIC_ACCESS_ITEMS.map((s) => s.to),
    ]

    for (const routePath of allLinks) {
      expect(registeredPaths.has(routePath)).toBe(true)
    }

    for (const faq of HOW_IT_WORKS_FAQS) {
      expect(faq.question.trim().length).toBeGreaterThan(5)
      expect(faq.answer.trim().length).toBeGreaterThan(10)
    }
  })
})
