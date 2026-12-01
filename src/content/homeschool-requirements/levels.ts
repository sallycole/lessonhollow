import type {
  RegulatoryLevel,
  RequirementStatus,
  StateRequirement,
  StateRequirementRecord,
} from './types'
import { REQUIREMENT_FIELD_LABELS } from './acronyms'

/** Points for each of the six tracked requirements. */
export const REQUIREMENT_POINTS: Record<RequirementStatus, number> = {
  required: 2,
  some: 1,
  none: 0,
}

/**
 * Extra points when a public authority must approve the homeschool program.
 * This is weighted more than one ordinary requirement because the family
 * cannot legally begin (or, under some options, cannot use that option)
 * without that approval.
 */
export const APPROVAL_POINTS: Record<RequirementStatus, number> = {
  required: 4,
  some: 2,
  none: 0,
}

/** A score at or above this number is moderate regulation (below it is low). */
export const MODERATE_SCORE_AT = 5

/** A score at or above this number is high regulation. */
export const HIGH_SCORE_AT = 10

export const HOW_WE_RATE_PATH = '/homeschool-requirements/how-we-rate'

export const REQUIREMENT_FIELDS_IN_SCORE = [
  'noticeRequirement',
  'subjects',
  'instructionRequirement',
  'assessmentRequirement',
  'recordkeepingRequirement',
  'teacherQualifications',
] as const

export function pointsForRequirement(status: RequirementStatus): number {
  return REQUIREMENT_POINTS[status]
}

export function pointsForApproval(status: RequirementStatus): number {
  return APPROVAL_POINTS[status]
}

export function regulationScoreFromParts(
  requires: StateRequirementRecord['requires'],
  programApproval: RequirementStatus,
): number {
  const requirementPoints = REQUIREMENT_FIELDS_IN_SCORE.reduce(
    (sum, field) => sum + pointsForRequirement(requires[field]),
    0,
  )
  return requirementPoints + pointsForApproval(programApproval)
}

export function computeRegulatoryLevel(score: number): RegulatoryLevel {
  if (score >= HIGH_SCORE_AT) return 'high'
  if (score >= MODERATE_SCORE_AT) return 'moderate'
  return 'low'
}

export function withComputedRegulation(
  state: StateRequirementRecord,
): StateRequirement {
  const regulationScore = regulationScoreFromParts(
    state.requires,
    state.programApproval,
  )
  return {
    ...state,
    regulationScore,
    regulatoryLevel: computeRegulatoryLevel(regulationScore),
  }
}

export function getRegulatoryLevelLabel(level: RegulatoryLevel): string {
  switch (level) {
    case 'low':
      return 'Low regulation'
    case 'moderate':
      return 'Moderate regulation'
    case 'high':
      return 'High regulation'
  }
}

export function getRegulatoryLevelColor(level: RegulatoryLevel): string {
  switch (level) {
    case 'low':
      return 'regulatory-low'
    case 'moderate':
      return 'regulatory-moderate'
    case 'high':
      return 'regulatory-high'
  }
}

export function getApprovalLabel(status: RequirementStatus): string {
  switch (status) {
    case 'required':
      return 'Required'
    case 'some':
      return 'Some options'
    case 'none':
      return 'Not required'
  }
}

export function formatNameList(names: string[]): string {
  if (names.length === 0) return ''
  if (names.length === 1) return names[0]
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`
}

/** States in a level, lowest score first, then by name. */
export function statesInLevel(
  states: StateRequirement[],
  level: RegulatoryLevel,
): StateRequirement[] {
  return states
    .filter((state) => state.regulatoryLevel === level)
    .sort((a, b) => a.regulationScore - b.regulationScore || a.state.localeCompare(b.state))
}

/** A short, stable example list for a level (lowest scores, then by name). */
export function exampleStatesForLevel(
  states: StateRequirement[],
  level: RegulatoryLevel,
  limit = 4,
): string[] {
  return statesInLevel(states, level)
    .slice(0, limit)
    .map((state) => state.state)
}

export function countStatesByLevel(states: StateRequirement[]) {
  return {
    low: states.filter((s) => s.regulatoryLevel === 'low').length,
    moderate: states.filter((s) => s.regulatoryLevel === 'moderate').length,
    high: states.filter((s) => s.regulatoryLevel === 'high').length,
  }
}

/** Human-readable field names used on the rating page. */
export const SCORED_FIELD_LABELS: Record<(typeof REQUIREMENT_FIELDS_IN_SCORE)[number], string> =
  REQUIREMENT_FIELD_LABELS
