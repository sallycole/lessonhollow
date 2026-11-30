import type { RequirementField, StateRequirement } from '@/content/homeschool-requirements'
import { REQUIREMENT_FIELD_LABELS, type AcronymExpander } from '@/content/homeschool-requirements/acronyms'

// Numbered list of a state's sources. Shown once, near the top, wherever sources appear.
// Called as a plain function (not a component) so acronyms are spelled out in reading order.
export function renderSourceList(state: StateRequirement, idPrefix: string, x: AcronymExpander) {
  return (
    <ol className="source-list">
      {state.sources.map((source, index) => (
        <li key={source.url} id={`${idPrefix}-${index + 1}`}>
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="official-link">
            {x(source.title)}
          </a>
          {source.primary && <span className="source-badge">Primary source</span>}
          {source.description && <span className="source-description"> {x(source.description)}</span>}
        </li>
      ))}
    </ol>
  )
}

// Short note under a requirement that points to the numbered sources backing it.
export function renderSourceRefs(state: StateRequirement, field: RequirementField, idPrefix: string) {
  const refs = state.sources
    .map((source, index) => ({ source, n: index + 1 }))
    .filter(({ source }) => source.supports?.includes(field))

  if (refs.length === 0) {
    return <span className="source-refs unconfirmed">Not confirmed by a linked source</span>
  }

  return (
    <span className="source-refs">
      {refs.length === 1 ? 'Source' : 'Sources'}:{' '}
      {refs.map(({ n }, i) => (
        <span key={n}>
          {i > 0 && ', '}
          <a href={`#${idPrefix}-${n}`} aria-label={`Source ${n} for ${REQUIREMENT_FIELD_LABELS[field].toLowerCase()}`}>{n}</a>
        </span>
      ))}
    </span>
  )
}
