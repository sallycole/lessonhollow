export type RequirementField =
  | 'noticeRequirement'
  | 'subjects'
  | 'instructionRequirement'
  | 'assessmentRequirement'
  | 'recordkeepingRequirement'
  | 'teacherQualifications'

export type LegalOption = {
  name: string
  description: string
  noticeRequirement?: string
  subjects?: string[]
  instructionRequirement?: string
  assessmentRequirement?: string
  recordkeepingRequirement?: string
  teacherQualifications?: string
}

export type StateSource = {
  title: string
  url: string
  description?: string
  /** The main official source for the state. Listed first. */
  primary?: boolean
  /** Requirement fields whose wording this source actually contains. */
  supports?: RequirementField[]
}

export type StateRequirement = {
  state: string
  slug: string
  abbreviation: string
  regulatoryLevel: 'low' | 'moderate' | 'high'
  summary: string
  legalOptions: LegalOption[]
  noticeRequirement: string
  subjects: string[]
  instructionRequirement: string
  assessmentRequirement: string
  recordkeepingRequirement: string
  teacherQualifications: string
  additionalNotes?: string
  sources: StateSource[]
  lastReviewed: string
  /** Requirement fields that no linked source confirms yet. */
  unverifiedItems?: RequirementField[]
}

export type HomeschoolData = {
  states: StateRequirement[]
  disclaimer: string
  commonRequirements: {
    category: string
    description: string
    stateCount: number
  }[]
}
