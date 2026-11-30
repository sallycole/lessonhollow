export type RequirementField =
  | 'noticeRequirement'
  | 'subjects'
  | 'instructionRequirement'
  | 'assessmentRequirement'
  | 'recordkeepingRequirement'
  | 'teacherQualifications'

/**
 * How a state treats one requirement, used to compute the counts on the index and common ground pages.
 * required: applies to families using the state's usual homeschool option (or every option).
 * some: applies only under some of the state's legal options or circumstances.
 * none: not required by state law (recommendations do not count).
 */
export type RequirementStatus = 'required' | 'some' | 'none'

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
  requires: Record<RequirementField, RequirementStatus>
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
    field: RequirementField
    category: string
    description: string
  }[]
}
