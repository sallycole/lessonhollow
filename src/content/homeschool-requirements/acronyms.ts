import type { RequirementField } from './types'

// Plain-language names for acronyms that appear in the homeschool requirements pages.
// Each page (and each column of the compare view) spells an acronym out the first time it appears.
const GLOSSARY: Record<string, string> = {
  ACT: 'American College Testing',
  BESE: 'Board of Elementary and Secondary Education',
  CDE: 'California Department of Education',
  COMAR: 'Code of Maryland Regulations',
  CPI: 'Competent Private Instruction',
  DC: 'District of Columbia',
  ESD: 'education service district',
  FAQ: 'frequently asked questions',
  GED: 'General Educational Development',
  HB: 'House Bill',
  HSLDA: 'Home School Legal Defense Association',
  IEP: 'individualized education program',
  IHIP: 'Individualized Home Instruction Plan',
  ILCS: 'Illinois Compiled Statutes',
  IPI: 'Independent Private Instruction',
  ISD: 'Independent School District',
  ISP: 'independent study program',
  LB: 'Legislative Bill',
  NYCRR: 'New York Codes, Rules and Regulations',
  OSSE: 'Office of the State Superintendent of Education',
  PSA: 'private school affidavit',
  PSAT: 'Preliminary SAT',
  PSP: 'private school satellite program',
  RSA: 'Revised Statutes Annotated',
  SAT: 'Scholastic Aptitude Test',
  TEA: 'Texas Education Agency',
}

const PATTERN = new RegExp(`\\b(${Object.keys(GLOSSARY).sort((a, b) => b.length - a.length).join('|')})\\b`, 'g')

export type AcronymExpander = (text: string) => string

// Returns a function that spells out each acronym on its first use and leaves later uses short.
// Text that already reads "Full Name (ACR)" or "ACR (Full Name)" counts as the first use.
export function createAcronymExpander(): AcronymExpander {
  const seen = new Set<string>()
  return (text: string) =>
    text.replace(PATTERN, (acr: string, _m: string, offset: number) => {
      if (seen.has(acr)) return acr
      seen.add(acr)
      const full = GLOSSARY[acr]
      const before = text.slice(0, offset)
      const after = text.slice(offset + acr.length)
      if (before.endsWith('(') && after.startsWith(')')) return acr
      if (after.startsWith(` (${full}`)) return acr
      if (before.toLowerCase().endsWith(`${full.toLowerCase()} (`)) return acr
      const startsSentence = before.trim() === '' || /[.!?:]\s+$/.test(before)
      const spelled = startsSentence ? full.charAt(0).toUpperCase() + full.slice(1) : full
      return `${spelled} (${acr})`
    })
}

export const REQUIREMENT_FIELDS: RequirementField[] = [
  'noticeRequirement',
  'subjects',
  'instructionRequirement',
  'assessmentRequirement',
  'recordkeepingRequirement',
  'teacherQualifications',
  'submissionForReview',
]

export const REQUIREMENT_FIELD_LABELS: Record<RequirementField, string> = {
  noticeRequirement: 'Notice or registration',
  subjects: 'Required subjects',
  instructionRequirement: 'Instruction days or hours',
  assessmentRequirement: 'Testing or assessment',
  recordkeepingRequirement: 'Recordkeeping',
  teacherQualifications: 'Teacher qualifications',
  submissionForReview: 'Submission for official review',
}
