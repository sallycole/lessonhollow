import { describe, expect, it } from 'vitest'
import { getAllStates } from './data'
import {
  APPROVAL_POINTS,
  HIGH_SCORE_AT,
  MODERATE_SCORE_AT,
  REQUIREMENT_POINTS,
  computeRegulatoryLevel,
  countStatesByLevel,
  exampleStatesForLevel,
  formatNameList,
  regulationScoreFromParts,
  withComputedRegulation,
} from './levels'
import type { RequirementStatus, StateRequirementRecord } from './types'

const noneRequires: StateRequirementRecord['requires'] = {
  noticeRequirement: 'none',
  subjects: 'none',
  instructionRequirement: 'none',
  assessmentRequirement: 'none',
  recordkeepingRequirement: 'none',
  teacherQualifications: 'none',
}

function requiresWith(
  overrides: Partial<StateRequirementRecord['requires']>,
): StateRequirementRecord['requires'] {
  return { ...noneRequires, ...overrides }
}

describe('regulation scoring rule', () => {
  it('scores two points for required and one point for some on each field', () => {
    expect(REQUIREMENT_POINTS.required).toBe(2)
    expect(REQUIREMENT_POINTS.some).toBe(1)
    expect(REQUIREMENT_POINTS.none).toBe(0)
    expect(
      regulationScoreFromParts(
        requiresWith({
          noticeRequirement: 'required',
          subjects: 'some',
        }),
        'none',
      ),
    ).toBe(3)
  })

  it('adds four points for required program approval and two points for some options', () => {
    expect(APPROVAL_POINTS.required).toBe(4)
    expect(APPROVAL_POINTS.some).toBe(2)
    expect(
      regulationScoreFromParts(requiresWith({ noticeRequirement: 'required' }), 'required'),
    ).toBe(6)
    expect(
      regulationScoreFromParts(requiresWith({ noticeRequirement: 'required' }), 'some'),
    ).toBe(4)
  })

  it('uses the published thresholds', () => {
    expect(MODERATE_SCORE_AT).toBe(6)
    expect(HIGH_SCORE_AT).toBe(11)
    expect(computeRegulatoryLevel(0)).toBe('low')
    expect(computeRegulatoryLevel(5)).toBe('low')
    expect(computeRegulatoryLevel(6)).toBe('moderate')
    expect(computeRegulatoryLevel(10)).toBe('moderate')
    expect(computeRegulatoryLevel(11)).toBe('high')
    expect(computeRegulatoryLevel(16)).toBe('high')
  })

  it('adds required program approval to a three-requirement state for a total of 10, which is moderate', () => {
    const score = regulationScoreFromParts(
      requiresWith({
        noticeRequirement: 'required',
        subjects: 'required',
        assessmentRequirement: 'required',
      }),
      'required',
    )
    expect(score).toBe(10)
    expect(computeRegulatoryLevel(score)).toBe('moderate')
  })

  it('rates a four-requirement state with required program approval as high', () => {
    const score = regulationScoreFromParts(
      requiresWith({
        noticeRequirement: 'required',
        subjects: 'required',
        assessmentRequirement: 'required',
        recordkeepingRequirement: 'required',
      }),
      'required',
    )
    expect(score).toBe(12)
    expect(computeRegulatoryLevel(score)).toBe('high')
  })

  it('has no per-state exception: the same inputs always produce the same label', () => {
    const record: StateRequirementRecord = {
      state: 'Example',
      slug: 'example',
      abbreviation: 'EX',
      summary: 'Example',
      legalOptions: [],
      noticeRequirement: 'Notice',
      subjects: [],
      instructionRequirement: 'None',
      assessmentRequirement: 'None',
      recordkeepingRequirement: 'None',
      teacherQualifications: 'None',
      requires: requiresWith({
        noticeRequirement: 'required',
        subjects: 'required',
        assessmentRequirement: 'required',
      }),
      programApproval: 'required',
      sources: [],
      lastReviewed: '2026-11-30',
    }
    const first = withComputedRegulation(record)
    const second = withComputedRegulation({ ...record, state: 'Another Name', slug: 'another' })
    expect(first.regulationScore).toBe(10)
    expect(first.regulatoryLevel).toBe('moderate')
    expect(second.regulatoryLevel).toBe(first.regulatoryLevel)
    expect(second.regulationScore).toBe(first.regulationScore)
  })
})

describe('live state data under the rule', () => {
  const states = getAllStates()

  it('computes a label for every state from the rule', () => {
    expect(states).toHaveLength(51)
    for (const state of states) {
      expect(['low', 'moderate', 'high']).toContain(state.regulatoryLevel)
      expect(state.regulationScore).toBe(
        regulationScoreFromParts(state.requires, state.programApproval),
      )
      expect(state.regulatoryLevel).toBe(computeRegulatoryLevel(state.regulationScore))
    }
  })

  it('keeps the commonly recognized low regulation states in the low band', () => {
    const low = new Set(
      states.filter((s) => s.regulatoryLevel === 'low').map((s) => s.state),
    )
    for (const name of [
      'Alaska',
      'Texas',
      'Idaho',
      'Illinois',
      'Oklahoma',
      'New Hampshire',
      'New Jersey',
      'Michigan',
    ]) {
      expect(low.has(name), `${name} should be low`).toBe(true)
    }
  })

  it('places Pennsylvania and Rhode Island in high and New York and Massachusetts in moderate under the current thresholds', () => {
    const byName = Object.fromEntries(states.map((s) => [s.state, s.regulatoryLevel]))
    expect(byName['Pennsylvania']).toBe('high')
    expect(byName['Rhode Island']).toBe('high')
    expect(byName['New York']).toBe('moderate')
    expect(byName['Massachusetts']).toBe('moderate')
  })
})

describe('display helpers', () => {
  it('formats name lists in plain English', () => {
    expect(formatNameList([])).toBe('')
    expect(formatNameList(['Texas'])).toBe('Texas')
    expect(formatNameList(['Texas', 'Alaska'])).toBe('Texas and Alaska')
    expect(formatNameList(['Texas', 'Alaska', 'Idaho'])).toBe('Texas, Alaska, and Idaho')
  })

  it('picks example states from the computed labels', () => {
    const states = getAllStates()
    const examples = exampleStatesForLevel(states, 'high', 4)
    expect(examples.length).toBeGreaterThan(0)
    const counts = countStatesByLevel(states)
    expect(counts.low + counts.moderate + counts.high).toBe(states.length)
  })
})
