'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import {
  COMPARE_PATH,
  compareSelectionPath,
} from '@/content/homeschool-requirements/compare-params'

type StateOption = {
  slug: string
  state: string
}

export function StatePicker({
  states,
  currentState1,
  currentState2,
}: {
  states: StateOption[]
  currentState1?: string
  currentState2?: string
}) {
  const router = useRouter()
  const [state1, setState1] = useState(currentState1 ?? '')
  const [state2, setState2] = useState(currentState2 ?? '')

  useEffect(() => {
    setState1(currentState1 ?? '')
    setState2(currentState2 ?? '')
  }, [currentState1, currentState2])

  function updateUrl(next1: string, next2: string) {
    router.replace(compareSelectionPath(next1 || undefined, next2 || undefined), {
      scroll: false,
    })
  }

  function handleChange(which: 'state1' | 'state2', value: string) {
    const next1 = which === 'state1' ? value : state1
    const next2 = which === 'state2' ? value : state2
    setState1(next1)
    setState2(next2)
    updateUrl(next1, next2)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    updateUrl(state1, state2)
  }

  return (
    <form
      className="state-picker-form"
      action={COMPARE_PATH}
      method="GET"
      onSubmit={handleSubmit}
    >
      <div className="picker-row">
        <div className="picker-field">
          <label htmlFor="state1">First state</label>
          <select
            name="state1"
            id="state1"
            value={state1}
            onChange={(event) => handleChange('state1', event.target.value)}
          >
            <option value="">Select a state</option>
            {states.map((state) => (
              <option key={state.slug} value={state.slug}>
                {state.state}
              </option>
            ))}
          </select>
        </div>
        <div className="picker-field">
          <label htmlFor="state2">Second state</label>
          <select
            name="state2"
            id="state2"
            value={state2}
            onChange={(event) => handleChange('state2', event.target.value)}
          >
            <option value="">Select a state</option>
            {states.map((state) => (
              <option key={state.slug} value={state.slug}>
                {state.state}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="picker-submit">Compare</button>
      </div>
    </form>
  )
}
