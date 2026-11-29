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
  sources: {
    title: string
    url: string
    description?: string
  }[]
  lastReviewed: string
  unverifiedItems?: string[]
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
