'use client'

import { useRouter } from 'next/navigation'
import { type FormEvent } from 'react'
import { comparePath } from '@/content/homeschool-requirements/compare-params'

type StateOption = {
  slug: string
  state: string
}

export function CompareSelector({
  currentSlug,
  currentName,
  otherStates,
}: {
  currentSlug: string
  currentName: string
  otherStates: StateOption[]
}) {
  const router = useRouter()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget
    const data = new FormData(form)
    const other = String(data.get('state2') ?? '')
    if (!other) {
      event.preventDefault()
      return
    }
    event.preventDefault()
    router.push(comparePath(currentSlug, other))
  }

  return (
    <form
      className="compare-selector"
      action="/homeschool-requirements/compare"
      method="GET"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="state1" value={currentSlug} />
      <label htmlFor="compare-state">Compare {currentName} with:</label>
      <select id="compare-state" name="state2">
        <option value="">Select a state</option>
        {otherStates.map((state) => (
          <option key={state.slug} value={state.slug}>
            {state.state}
          </option>
        ))}
      </select>
      <button type="submit">Compare</button>
    </form>
  )
}
