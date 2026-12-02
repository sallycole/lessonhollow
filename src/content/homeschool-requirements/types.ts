export type RequirementField =
  | 'noticeRequirement'
  | 'subjects'
  | 'instructionRequirement'
  | 'assessmentRequirement'
  | 'recordkeepingRequirement'
  | 'teacherQualifications'
  | 'submissionForReview'

/**
 * How a state treats one requirement, used to compute the counts on the index and common ground pages.
 * required: applies to families using the state's usual homeschool option (or every option).
 * some: applies only under some of the state's legal options or circumstances.
 * none: not required by state law (recommendations do not count).
 */
export type RequirementStatus = 'required' | 'some' | 'none'

/** Low, moderate, or high regulation, always computed from the scoring rule. */
export type RegulatoryLevel = 'low' | 'moderate' | 'high'

export type LegalOption = {
  name: string
  description: string
  noticeRequirement?: string
  subjects?: string[]
  instructionRequirement?: string
  assessmentRequirement?: string
  recordkeepingRequirement?: string
  teacherQualifications?: string
  submissionForReview?: string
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

export type StateRequirementRecord = {
  state: string
  slug: string
  abbreviation: string
  summary: string
  legalOptions: LegalOption[]
  noticeRequirement: string
  subjects: string[]
  instructionRequirement: string
  assessmentRequirement: string
  recordkeepingRequirement: string
  teacherQualifications: string
  /**
   * Whether the family must submit plans, progress reports, portfolios, test
   * results, or evaluations to a public official or school district for review.
   * Filing a plain notice of intent or enrollment form alone does not count.
   */
  submissionForReview: string
  requires: Record<RequirementField, RequirementStatus>
  /**
   * Whether a state or local public authority must approve the family's
   * homeschool program itself, not merely receive a notice or affidavit.
   * required: applies to the usual option (or every option).
   * some: applies only under some legal options.
   * none: not required by state law.
   */
  programApproval: RequirementStatus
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

/** A state entry after the regulation score and label have been computed. */
export type StateRequirement = StateRequirementRecord & {
  regulationScore: number
  regulatoryLevel: RegulatoryLevel
}
