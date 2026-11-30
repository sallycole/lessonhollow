import { getStateBySlug } from './data'
import type { StateRequirement } from './types'

export const COMPARE_PATH = '/homeschool-requirements/compare'

export type CompareSearchParams = {
  states?: string | string[]
  state1?: string | string[]
  state2?: string | string[]
}

function asSingle(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0]
  return value
}

function normalizeSlug(value: string | undefined): string | undefined {
  const slug = value?.trim().toLowerCase()
  return slug || undefined
}

/**
 * Read the two state slugs from the compare URL, keeping the caller's order.
 * Accepts ?states=texas,california and the older ?state1=&state2= form.
 * Invalid slugs are dropped so the picker can fall back to an empty selection.
 */
export function parseCompareSlugs(
  params: CompareSearchParams,
): [string | undefined, string | undefined] {
  const statesParam = asSingle(params.states)
  let first: string | undefined
  let second: string | undefined

  if (statesParam) {
    const parts = statesParam.split(',').map((part) => normalizeSlug(part))
    first = parts[0]
    second = parts[1]
  } else {
    first = normalizeSlug(asSingle(params.state1))
    second = normalizeSlug(asSingle(params.state2))
  }

  const firstState = first ? getStateBySlug(first) : undefined
  const secondState = second ? getStateBySlug(second) : undefined

  return [firstState?.slug, secondState?.slug]
}

export function getCompareStates(params: CompareSearchParams): {
  state1?: StateRequirement
  state2?: StateRequirement
} {
  const [slug1, slug2] = parseCompareSlugs(params)
  return {
    state1: slug1 ? getStateBySlug(slug1) : undefined,
    state2: slug2 ? getStateBySlug(slug2) : undefined,
  }
}

export function comparePath(slug1: string, slug2: string): string {
  return `${COMPARE_PATH}?states=${slug1},${slug2}`
}

/** Build the compare URL for a full pair or a still-in-progress selection. */
export function compareSelectionPath(slug1?: string, slug2?: string): string {
  if (slug1 && slug2 && slug1 !== slug2) {
    return comparePath(slug1, slug2)
  }
  if (slug1 && !slug2) {
    return `${COMPARE_PATH}?states=${slug1}`
  }
  if (!slug1 && slug2) {
    return `${COMPARE_PATH}?states=,${slug2}`
  }
  return COMPARE_PATH
}

export function getComparablePair(
  state1?: StateRequirement,
  state2?: StateRequirement,
): { state1: StateRequirement; state2: StateRequirement } | null {
  if (!state1 || !state2 || state1.slug === state2.slug) {
    return null
  }
  return { state1, state2 }
}

export function hasComparablePair(
  state1?: StateRequirement,
  state2?: StateRequirement,
): boolean {
  return getComparablePair(state1, state2) !== null
}
