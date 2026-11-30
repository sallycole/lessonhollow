import { describe, expect, it } from 'vitest'
import {
  COMPARE_PATH,
  comparePath,
  compareSelectionPath,
  getCompareStates,
  hasComparablePair,
  parseCompareSlugs,
} from './compare-params'

describe('parseCompareSlugs', () => {
  it('keeps the user order from the states query', () => {
    expect(parseCompareSlugs({ states: 'texas,california' })).toEqual([
      'texas',
      'california',
    ])
  })

  it('keeps the user order from the older state1 and state2 query', () => {
    expect(parseCompareSlugs({ state1: 'texas', state2: 'california' })).toEqual([
      'texas',
      'california',
    ])
  })

  it('drops invalid slugs and keeps a valid one', () => {
    expect(parseCompareSlugs({ states: 'texas,atlantis' })).toEqual([
      'texas',
      undefined,
    ])
    expect(parseCompareSlugs({ states: 'atlantis,california' })).toEqual([
      undefined,
      'california',
    ])
  })

  it('returns empty selections when both slugs are missing or invalid', () => {
    expect(parseCompareSlugs({})).toEqual([undefined, undefined])
    expect(parseCompareSlugs({ states: 'atlantis,el-dorado' })).toEqual([
      undefined,
      undefined,
    ])
  })

  it('accepts a single valid slug in the first or second slot', () => {
    expect(parseCompareSlugs({ states: 'new-york' })).toEqual([
      'new-york',
      undefined,
    ])
    expect(parseCompareSlugs({ states: ',california' })).toEqual([
      undefined,
      'california',
    ])
  })

  it('normalizes capitalization and whitespace', () => {
    expect(parseCompareSlugs({ states: ' Texas , California ' })).toEqual([
      'texas',
      'california',
    ])
  })
})

describe('compare helpers', () => {
  it('builds a shareable compare path without sorting', () => {
    expect(comparePath('texas', 'california')).toBe(
      `${COMPARE_PATH}?states=texas,california`,
    )
  })

  it('builds a selection path for a partial or complete pick', () => {
    expect(compareSelectionPath('texas', 'california')).toBe(
      `${COMPARE_PATH}?states=texas,california`,
    )
    expect(compareSelectionPath('texas', undefined)).toBe(
      `${COMPARE_PATH}?states=texas`,
    )
    expect(compareSelectionPath(undefined, 'california')).toBe(
      `${COMPARE_PATH}?states=,california`,
    )
    expect(compareSelectionPath(undefined, undefined)).toBe(COMPARE_PATH)
  })

  it('loads both states for a valid pair', () => {
    const { state1, state2 } = getCompareStates({ states: 'texas,california' })
    expect(state1?.state).toBe('Texas')
    expect(state2?.state).toBe('California')
    expect(hasComparablePair(state1, state2)).toBe(true)
  })

  it('does not treat a state compared with itself as a pair', () => {
    const { state1, state2 } = getCompareStates({ states: 'texas,texas' })
    expect(state1?.slug).toBe('texas')
    expect(state2?.slug).toBe('texas')
    expect(hasComparablePair(state1, state2)).toBe(false)
  })
})
