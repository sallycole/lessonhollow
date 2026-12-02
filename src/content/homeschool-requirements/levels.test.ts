import { describe, expect, it } from 'vitest'
import { getAllStates } from './data'
import {
  APPROVAL_POINTS,
  ASSESSMENT_POINTS,
  HIGH_SCORE_AT,
  MODERATE_SCORE_AT,
  PAPERWORK_POINTS,
  SUBMISSION_POINTS,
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
  submissionForReview: 'none',
}

function requiresWith(
  overrides: Partial<StateRequirementRecord['requires']>,
): StateRequirementRecord['requires'] {
  return { ...noneRequires, ...overrides }
}

describe('regulation scoring rule', () => {
  it('scores ordinary paperwork at one point required and half a point for some', () => {
    expect(PAPERWORK_POINTS.required).toBe(1)
    expect(PAPERWORK_POINTS.some).toBe(0.5)
    expect(PAPERWORK_POINTS.none).toBe(0)
    expect(
      regulationScoreFromParts(
        requiresWith({
          noticeRequirement: 'required',
          subjects: 'some',
        }),
        'none',
      ),
    ).toBe(1.5)
  })

  it('scores assessment higher than ordinary paperwork', () => {
    expect(ASSESSMENT_POINTS.required).toBe(3)
    expect(ASSESSMENT_POINTS.some).toBe(1.5)
    expect(
      regulationScoreFromParts(
        requiresWith({ assessmentRequirement: 'required' }),
        'none',
      ),
    ).toBe(3)
  })

  it('scores program approval and submission for review most heavily', () => {
    expect(APPROVAL_POINTS.required).toBe(5)
    expect(APPROVAL_POINTS.some).toBe(2.5)
    expect(SUBMISSION_POINTS.required).toBe(5)
    expect(SUBMISSION_POINTS.some).toBe(2.5)
    expect(
      regulationScoreFromParts(
        requiresWith({ submissionForReview: 'required' }),
        'required',
      ),
    ).toBe(10)
    expect(
      regulationScoreFromParts(
        requiresWith({ submissionForReview: 'some' }),
        'some',
      ),
    ).toBe(5)
  })

  it('uses the published thresholds', () => {
    expect(MODERATE_SCORE_AT).toBe(7)
    expect(HIGH_SCORE_AT).toBe(12)
    expect(computeRegulatoryLevel(0)).toBe('low')
    expect(computeRegulatoryLevel(6.5)).toBe('low')
    expect(computeRegulatoryLevel(7)).toBe('moderate')
    expect(computeRegulatoryLevel(11.5)).toBe('moderate')
    expect(computeRegulatoryLevel(12)).toBe('high')
    expect(computeRegulatoryLevel(18)).toBe('high')
  })

  it('rates a Massachusetts-like state high because of approval and submission', () => {
    const score = regulationScoreFromParts(
      requiresWith({
        noticeRequirement: 'required',
        subjects: 'required',
        assessmentRequirement: 'required',
        submissionForReview: 'required',
      }),
      'required',
    )
    expect(score).toBe(15)
    expect(computeRegulatoryLevel(score)).toBe('high')
  })

  it('rates a North Carolina-like state moderate when scores stay at home', () => {
    const score = regulationScoreFromParts(
      requiresWith({
        noticeRequirement: 'required',
        instructionRequirement: 'required',
        assessmentRequirement: 'required',
        recordkeepingRequirement: 'required',
        teacherQualifications: 'required',
        submissionForReview: 'none',
      }),
      'none',
    )
    expect(score).toBe(7)
    expect(computeRegulatoryLevel(score)).toBe('moderate')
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
      submissionForReview: 'None',
      requires: requiresWith({
        noticeRequirement: 'required',
        subjects: 'required',
        assessmentRequirement: 'required',
        submissionForReview: 'required',
      }),
      programApproval: 'required',
      sources: [],
      lastReviewed: '2026-12-02',
    }
    const first = withComputedRegulation(record)
    const second = withComputedRegulation({ ...record, state: 'Another Name', slug: 'another' })
    expect(first.regulatoryLevel).toBe('high')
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
      expect(state.submissionForReview.length).toBeGreaterThan(0)
      expect(['required', 'some', 'none']).toContain(state.requires.submissionForReview)
      expect(
        state.sources.some((source) => source.supports?.includes('submissionForReview')),
      ).toBe(true)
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

  it('keeps New York, Pennsylvania, Massachusetts, and Rhode Island high', () => {
    const high = new Set(
      states.filter((s) => s.regulatoryLevel === 'high').map((s) => s.state),
    )
    for (const name of ['New York', 'Pennsylvania', 'Massachusetts', 'Rhode Island']) {
      expect(high.has(name), `${name} should be high`).toBe(true)
    }
  })

  it('rates North Carolina moderate because test results stay at home', () => {
    const nc = states.find((s) => s.state === 'North Carolina')
    expect(nc?.requires.submissionForReview).toBe('none')
    expect(nc?.regulatoryLevel).toBe('moderate')
  })

  it('has fewer high regulation states than under the prior equal-weight rule', () => {
    const counts = countStatesByLevel(states)
    expect(counts.high).toBeLessThan(13)
    expect(counts.high).toBeGreaterThan(0)
    expect(counts.low + counts.moderate + counts.high).toBe(51)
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
