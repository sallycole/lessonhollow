import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllStates, homeschoolData } from '@/content/homeschool-requirements'
import type { StateRequirement } from '@/content/homeschool-requirements'
import {
  COMPARE_PATH,
  comparePath,
  getComparablePair,
  getCompareStates,
  hasComparablePair,
  type CompareSearchParams,
} from '@/content/homeschool-requirements/compare-params'
import { SITE_URL, SITE_NAME, trimMetaDescription } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { renderSourceList, renderSourceRefs } from '@/components/homeschool-sources'
import { createAcronymExpander } from '@/content/homeschool-requirements/acronyms'
import { StatePicker } from './state-picker'
import { CopyCompareLink } from './copy-compare-link'

type Props = {
  searchParams: Promise<CompareSearchParams>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const { state1, state2 } = getCompareStates(params)

  if (!hasComparablePair(state1, state2) || !state1 || !state2) {
    return {
      title: `Compare Homeschool Laws | ${SITE_NAME}`,
      description: 'Compare homeschool laws and requirements between two United States. See how notice, subjects, testing, and other requirements differ.',
      alternates: {
        canonical: `${SITE_URL}${COMPARE_PATH}`,
      },
    }
  }

  const title = `${state1.state} vs ${state2.state} Homeschool Laws`
  const rawDescription = `Compare homeschool laws in ${state1.state} and ${state2.state}. See differences in notice requirements, subjects, testing, recordkeeping, and teacher qualifications.`
  const description = trimMetaDescription(rawDescription)
  const canonicalUrl = `${SITE_URL}${comparePath(state1.slug, state2.slug)}`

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

export default async function ComparePage({ searchParams }: Props) {
  const params = await searchParams
  const parsed = getCompareStates(params)
  const pair = getComparablePair(parsed.state1, parsed.state2)
  const allStates = getAllStates().map((state) => ({
    slug: state.slug,
    state: state.state,
  }))

  const comparisonData = pair ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${pair.state1.state} vs ${pair.state2.state} Homeschool Laws`,
    description: `Compare homeschool laws and requirements between ${pair.state1.state} and ${pair.state2.state}`,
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
          <h1>
            {pair
              ? `${pair.state1.state} vs ${pair.state2.state} Homeschool Laws`
              : 'Compare Homeschool Laws'}
          </h1>
          <p>
            See how homeschool laws differ between states. Select two states to compare their notice requirements, subjects, testing, recordkeeping, and teacher qualifications side by side.
          </p>
        </hgroup>
      </section>

      <section className="state-picker-section">
        <StatePicker
          states={allStates}
          currentState1={parsed.state1?.slug}
          currentState2={parsed.state2?.slug}
        />
      </section>

      {pair ? (
        <>
          <section className="compare-share" aria-label="Share this comparison">
            <CopyCompareLink state1={pair.state1.slug} state2={pair.state2.slug} />
          </section>

          <section className="compare-disclaimer">
            <details>
              <summary>Important legal notice</summary>
              <p>{homeschoolData.disclaimer}</p>
            </details>
          </section>

          <section className="compare-grid">
            <StateColumn state={pair.state1} />
            <StateColumn state={pair.state2} />
          </section>

          <section className="compare-summary">
            <h2>Summary</h2>
            <p>
              {pair.state1.state} has <strong>{getRegulatoryLevelLabel(pair.state1.regulatoryLevel).toLowerCase()}</strong> while {pair.state2.state} has <strong>{getRegulatoryLevelLabel(pair.state2.regulatoryLevel).toLowerCase()}</strong>.
              {pair.state1.regulatoryLevel !== pair.state2.regulatoryLevel && (
                <> This means {pair.state1.regulatoryLevel === 'low' || (pair.state1.regulatoryLevel === 'moderate' && pair.state2.regulatoryLevel === 'high')
                  ? pair.state1.state
                  : pair.state2.state
                } generally has fewer requirements and less state oversight.</>
              )}
            </p>
          </section>
        </>
      ) : (
        <section className="no-selection">
          <p>Select two states above to see a side by side comparison of their homeschool requirements.</p>
        </section>
      )}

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
