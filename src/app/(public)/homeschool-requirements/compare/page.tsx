import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getAllStates, getStateBySlug, homeschoolData } from '@/content/homeschool-requirements'
import type { StateRequirement } from '@/content/homeschool-requirements'
import { SITE_URL, SITE_NAME, trimMetaDescription } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { renderSourceList, renderSourceRefs } from '@/components/homeschool-sources'
import { createAcronymExpander } from '@/content/homeschool-requirements/acronyms'

type Props = {
  searchParams: Promise<{ states?: string; state1?: string; state2?: string }>
}

function parseStates(params: { states?: string; state1?: string; state2?: string }): [string, string] | null {
  if (params.states) {
    const parts = params.states.split(',').map(s => s.trim().toLowerCase())
    if (parts.length !== 2) return null
    const sorted = [...parts].sort()
    return [sorted[0], sorted[1]]
  }

  if (params.state1 && params.state2) {
    const sorted = [params.state1.trim().toLowerCase(), params.state2.trim().toLowerCase()].sort()
    return [sorted[0], sorted[1]]
  }

  return null
}

function getCanonicalUrl(state1: string, state2: string): string {
  const sorted = [state1, state2].sort()
  return `${SITE_URL}/homeschool-requirements/compare?states=${sorted[0]},${sorted[1]}`
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const stateSlugs = parseStates(params)

  if (!stateSlugs) {
    return {
      title: `Compare Homeschool Requirements | ${SITE_NAME}`,
      description: 'Compare homeschool laws and requirements between two United States. See how notice, subjects, testing, and other requirements differ.',
      alternates: {
        canonical: `${SITE_URL}/homeschool-requirements/compare`,
      },
    }
  }

  const state1 = getStateBySlug(stateSlugs[0])
  const state2 = getStateBySlug(stateSlugs[1])

  if (!state1 || !state2) {
    return {
      title: `Compare Homeschool Requirements | ${SITE_NAME}`,
      description: 'Compare homeschool laws and requirements between two United States.',
    }
  }

  const title = `${state1.state} vs ${state2.state} Homeschool Requirements`
  const rawDescription = `Compare homeschool laws in ${state1.state} and ${state2.state}. See differences in notice requirements, subjects, testing, recordkeeping, and teacher qualifications.`
  const description = trimMetaDescription(rawDescription)
  const canonicalUrl = getCanonicalUrl(state1.slug, state2.slug)

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: SITE_NAME,
      url: canonicalUrl,
      images: [{ url: '/og/lesson-hollow-collage-og.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og/lesson-hollow-collage-og.png'],
    },
  }
}

function getRegulatoryLevelLabel(level: 'low' | 'moderate' | 'high'): string {
  switch (level) {
    case 'low': return 'Low regulation'
    case 'moderate': return 'Moderate regulation'
    case 'high': return 'High regulation'
  }
}

function getRegulatoryLevelColor(level: 'low' | 'moderate' | 'high'): string {
  switch (level) {
    case 'low': return 'regulatory-low'
    case 'moderate': return 'regulatory-moderate'
    case 'high': return 'regulatory-high'
  }
}

function StateColumn({ state }: { state: StateRequirement }) {
  // Each column spells out acronyms on their first use in that column.
  const x = createAcronymExpander()
  const src = `${state.slug}-source`

  return (
    <div className="compare-column">
      <header className="compare-column-header">
        <h2>
          <Link href={`/homeschool-requirements/${state.slug}`}>{state.state}</Link>
        </h2>
        <span className={`regulatory-badge ${getRegulatoryLevelColor(state.regulatoryLevel)}`}>
          {getRegulatoryLevelLabel(state.regulatoryLevel)}
        </span>
      </header>

      <div className="compare-sources">
        <h3>Official {state.state} sources</h3>
        {renderSourceList(state, src, x)}
      </div>

      <dl className="compare-requirements">
        <div>
          <dt>Notice or registration</dt>
          <dd>
            {x(state.noticeRequirement)}
            {renderSourceRefs(state, 'noticeRequirement', src)}
          </dd>
        </div>
        <div>
          <dt>Required subjects</dt>
          <dd>
            {state.subjects.length > 0 && state.subjects[0] !== 'No specific subjects mandated by statute.' ? (
              <ul className="subject-list">
                {state.subjects.map((subject, i) => (
                  <li key={i}>{x(subject)}</li>
                ))}
              </ul>
            ) : (
              x(state.subjects[0] || 'No specific subjects mandated')
            )}
            {renderSourceRefs(state, 'subjects', src)}
          </dd>
        </div>
        <div>
          <dt>Instruction days or hours</dt>
          <dd>
            {x(state.instructionRequirement)}
            {renderSourceRefs(state, 'instructionRequirement', src)}
          </dd>
        </div>
        <div>
          <dt>Testing or assessment</dt>
          <dd>
            {x(state.assessmentRequirement)}
            {renderSourceRefs(state, 'assessmentRequirement', src)}
          </dd>
        </div>
        <div>
          <dt>Recordkeeping</dt>
          <dd>
            {x(state.recordkeepingRequirement)}
            {renderSourceRefs(state, 'recordkeepingRequirement', src)}
          </dd>
        </div>
        <div>
          <dt>Teacher qualifications</dt>
          <dd>
            {x(state.teacherQualifications)}
            {renderSourceRefs(state, 'teacherQualifications', src)}
          </dd>
        </div>
      </dl>

      {state.legalOptions.length > 1 && (
        <details className="legal-options-summary">
          <summary>{state.legalOptions.length} legal options available</summary>
          <ul>
            {state.legalOptions.map((option, i) => (
              <li key={i}>{x(option.name)}</li>
            ))}
          </ul>
          <p>
            <Link href={`/homeschool-requirements/${state.slug}`}>See full details</Link>
          </p>
        </details>
      )}

      <p className="last-reviewed">Last reviewed: {state.lastReviewed}</p>
    </div>
  )
}

function StatePicker({ currentState1, currentState2 }: { currentState1?: string; currentState2?: string }) {
  const allStates = getAllStates()

  return (
    <form className="state-picker-form" action="/homeschool-requirements/compare" method="GET">
      <div className="picker-row">
        <div className="picker-field">
          <label htmlFor="state1">First state</label>
          <select name="state1" id="state1" defaultValue={currentState1 || ''}>
            <option value="">Select a state</option>
            {allStates.map((state) => (
              <option key={state.slug} value={state.slug}>
                {state.state}
              </option>
            ))}
          </select>
        </div>
        <div className="picker-field">
          <label htmlFor="state2">Second state</label>
          <select name="state2" id="state2" defaultValue={currentState2 || ''}>
            <option value="">Select a state</option>
            {allStates.map((state) => (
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

export default async function ComparePage({ searchParams }: Props) {
  const params = await searchParams
  const stateSlugs = parseStates(params)

  let state1: StateRequirement | undefined
  let state2: StateRequirement | undefined

  if (stateSlugs) {
    state1 = getStateBySlug(stateSlugs[0])
    state2 = getStateBySlug(stateSlugs[1])

    if (state1 && state2) {
      const sorted = [state1.slug, state2.slug].sort()
      const canonicalUrl = `${sorted[0]},${sorted[1]}`
      if (params.states !== canonicalUrl) {
        redirect(`/homeschool-requirements/compare?states=${canonicalUrl}`)
      }
    }
  }

  const comparisonData = state1 && state2 ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${state1.state} vs ${state2.state} Homeschool Requirements Comparison`,
    description: `Compare homeschool laws and requirements between ${state1.state} and ${state2.state}`,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  } : null

  return (
    <>
      {comparisonData && <JsonLd data={comparisonData} />}

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/homeschool-requirements">Homeschool Requirements</Link></li>
          <li aria-current="page">Compare</li>
        </ol>
      </nav>

      <section className="compare-hero">
        <hgroup>
          <h1>Compare Homeschool Requirements</h1>
          <p>
            See how homeschool laws differ between states. Select two states to compare their notice requirements, subjects, testing, recordkeeping, and teacher qualifications side by side.
          </p>
        </hgroup>
      </section>

      <section className="state-picker-section">
        <StatePicker
          currentState1={state1?.slug}
          currentState2={state2?.slug}
        />
      </section>

      {state1 && state2 && (
        <>
          <section className="compare-disclaimer">
            <details>
              <summary>Important legal notice</summary>
              <p>{homeschoolData.disclaimer}</p>
            </details>
          </section>

          <section className="compare-grid">
            <StateColumn state={state1} />
            <StateColumn state={state2} />
          </section>

          <section className="compare-summary">
            <h2>Summary</h2>
            <p>
              {state1.state} has <strong>{getRegulatoryLevelLabel(state1.regulatoryLevel).toLowerCase()}</strong> while {state2.state} has <strong>{getRegulatoryLevelLabel(state2.regulatoryLevel).toLowerCase()}</strong>.
              {state1.regulatoryLevel !== state2.regulatoryLevel && (
                <> This means {state1.regulatoryLevel === 'low' || (state1.regulatoryLevel === 'moderate' && state2.regulatoryLevel === 'high')
                  ? state1.state
                  : state2.state
                } generally has fewer requirements and less state oversight.</>
              )}
            </p>
          </section>
        </>
      )}

      {!state1 || !state2 ? (
        <section className="no-selection">
          <p>Select two states above to see a side by side comparison of their homeschool requirements.</p>
        </section>
      ) : null}

      <section className="related-links">
        <h2>Related resources</h2>
        <ul>
          <li>
            <Link href="/homeschool-requirements">View all states</Link>
          </li>
          <li>
            <Link href="/homeschool-requirements/common-ground">What most states have in common</Link>
          </li>
        </ul>
      </section>
    </>
  )
}
