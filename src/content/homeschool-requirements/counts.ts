import { getAllStates, homeschoolData } from './data'
import type { RequirementField } from './types'

// Every count on the index and common ground pages is computed here from the state data at build time.
//
// Counting rules:
// - A state counts for a requirement when its `requires` entry is 'required' (families using the usual
//   homeschool option must do it) or 'some' (only under some legal options). 'some' is reported separately.
//   Recommendations and best practices do not count.
// - The District of Columbia is included, so totals are out of 51.
// - A field that no linked source confirms yet is counted the way its state page describes it, and the
//   number of such states is reported next to the count.

export type RequirementCount = {
  field: RequirementField
  category: string
  description: string
  stateCount: number
  requiredCount: number
  someCount: number
  unconfirmedCount: number
}

export function getJurisdictionCount(): number {
  return getAllStates().length
}

export function countRequirement(field: RequirementField) {
  const states = getAllStates()
  const requiredCount = states.filter(s => s.requires[field] === 'required').length
  const someCount = states.filter(s => s.requires[field] === 'some').length
  const unconfirmedCount = states.filter(s => s.unverifiedItems?.includes(field)).length
  return { stateCount: requiredCount + someCount, requiredCount, someCount, unconfirmedCount }
}

/** Common requirement categories with computed counts, most common first. */
export function getCommonRequirementCounts(): RequirementCount[] {
  return homeschoolData.commonRequirements
    .map(req => ({ ...req, ...countRequirement(req.field) }))
    .sort((a, b) => b.stateCount - a.stateCount)
}

// Subject areas for the common ground table. A state counts when it requires subjects and its listed
// subjects include a match. States that require "the subjects taught in public schools" without
// listing them are counted separately.
const SUBJECT_AREAS: { subject: string; description: string; test: (s: string) => boolean }[] = [
  {
    subject: 'Reading and language arts',
    description: 'Reading, writing, spelling, grammar, literature, English, or language arts.',
    test: s => /reading|writing|spelling|grammar|english|language arts|\blanguage\b|literature|orthography|composition/.test(s),
  },
  {
    subject: 'Mathematics',
    description: 'Mathematics or arithmetic.',
    test: s => /math|arithmetic/.test(s),
  },
  {
    subject: 'Science',
    description: 'Natural sciences such as biology, physical science, and earth science.',
    test: s => /science/.test(s.replace(/social sciences?/g, '')),
  },
  {
    subject: 'Social studies, history, or civics',
    description: 'Social studies, history, geography, government, civics, citizenship, or the Constitution.',
    test: s => /social (studies|sciences?)|histor|civics|government|geograph|citizenship|constitution/.test(s),
  },
  {
    subject: 'Health',
    description: 'Physical health, nutrition, and wellness.',
    test: s => /health/.test(s),
  },
  {
    subject: 'Physical education',
    description: 'Physical fitness, movement, and sports.',
    test: s => /physical (education|development)/.test(s),
  },
  {
    subject: 'Arts and music',
    description: 'Art, music, drawing, or fine and performing arts.',
    test: s => /\bart\b|\bmusic\b|drawing|fine arts|visual arts|performing arts/.test(s),
  },
]

export function getSubjectCounts() {
  const requiring = getAllStates().filter(s => s.requires.subjects !== 'none')
  const listsOf = (subjects: string[]) => subjects.join(' ; ').toLowerCase()
  const areas = SUBJECT_AREAS.map(area => ({
    subject: area.subject,
    description: area.description,
    stateCount: requiring.filter(s => area.test(listsOf(s.subjects))).length,
  })).sort((a, b) => b.stateCount - a.stateCount)
  const unlisted = requiring.filter(s => !SUBJECT_AREAS.some(area => area.test(listsOf(s.subjects)))).length
  return { areas, requiringCount: requiring.length, unlistedCount: unlisted }
}

/** States whose listed subjects include United States history, government, civics, citizenship, or the Constitution. */
export function getCivicsCount(): number {
  return getAllStates().filter(s =>
    s.requires.subjects !== 'none' &&
    /(united states|u\.s\.|american) history|constitution|civics|government|citizenship/.test(s.subjects.join(' ; ').toLowerCase())
  ).length
}
