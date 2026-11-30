'use client'

import { useState } from 'react'
import { comparePath } from '@/content/homeschool-requirements/compare-params'

export function CopyCompareLink({
  state1,
  state2,
}: {
  state1: string
  state2: string
}) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    const url = `${window.location.origin}${comparePath(state1, state2)}`
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <button
      type="button"
      className="copy-compare-link outline"
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? 'Copied' : 'Copy link'}
    </button>
  )
}
