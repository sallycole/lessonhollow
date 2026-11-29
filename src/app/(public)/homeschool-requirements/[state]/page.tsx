import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllStates, getStateBySlug, homeschoolData } from '@/content/homeschool-requirements'
import { SITE_URL, SITE_NAME, trimMetaDescription } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'

type Props = {
  params: Promise<{ state: string }>
}

export async function generateStaticParams() {
  const states = getAllStates()
  return states.map((state) => ({
    state: state.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params
  const state = getStateBySlug(slug)

  if (!state) {
    return { title: 'State Not Found | Lesson Hollow' }
  }

  const title = `${state.state} Homeschool Requirements`
  const rawDescription = `Learn about homeschooling in ${state.state}: notice requirements, required subjects, testing, recordkeeping, and teacher qualifications. Official sources and last reviewed ${state.lastReviewed}.`
  const description = trimMetaDescription(rawDescription)
  const pageUrl = `${SITE_URL}/homeschool-requirements/${state.slug}`

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: SITE_NAME,
      url: pageUrl,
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

export default async function StateHomeschoolPage({ params }: Props) {
  const { state: slug } = await params
  const state = getStateBySlug(slug)

  if (!state) {
    notFound()
  }

  const allStates = getAllStates()
  const otherStates = allStates.filter(s => s.slug !== state.slug)

  const officialSource = state.sources.find(s =>
    s.url.includes('.gov') || s.url.includes('.edu') || s.url.includes('state.')
  ) || state.sources[0]

  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${state.state} Homeschool Requirements`,
    description: state.summary,
    dateModified: state.lastReviewed,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  }

  return (
    <>
      <JsonLd data={articleData} />

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/homeschool-requirements">Homeschool Requirements</Link></li>
          <li aria-current="page">{state.state}</li>
        </ol>
      </nav>

      <section className="state-hero">
        <hgroup>
          <h1>{state.state} Homeschool Requirements</h1>
          <p className="state-summary">{state.summary}</p>
        </hgroup>
        <div className="state-meta">
          <span className={`regulatory-badge ${getRegulatoryLevelColor(state.regulatoryLevel)}`}>
            {getRegulatoryLevelLabel(state.regulatoryLevel)}
          </span>
          <span className="last-reviewed">Last reviewed: {state.lastReviewed}</span>
        </div>
      </section>

      <section className="official-source-callout">
        <h2>Official source</h2>
        <p>
          For the most current and authoritative information, refer to the official {state.state} resource:
        </p>
        <p>
          <a
            href={officialSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="official-link"
          >
            {officialSource.title}
          </a>
        </p>
        {officialSource.description && (
          <p className="source-description">{officialSource.description}</p>
        )}
      </section>

      <section className="state-disclaimer">
        <details>
          <summary>Important legal notice</summary>
          <p>{homeschoolData.disclaimer}</p>
        </details>
      </section>

      <section className="requirements-overview">
        <h2>Requirements overview</h2>
        <dl className="requirements-list">
          <div>
            <dt>Notice or registration</dt>
            <dd>{state.noticeRequirement}</dd>
          </div>
          <div>
            <dt>Required subjects</dt>
            <dd>
              {state.subjects.length > 0 ? (
                <ul className="subject-list">
                  {state.subjects.map((subject, i) => (
                    <li key={i}>{subject}</li>
                  ))}
                </ul>
              ) : (
                'No specific subjects mandated'
              )}
            </dd>
          </div>
          <div>
            <dt>Instruction days or hours</dt>
            <dd>{state.instructionRequirement}</dd>
          </div>
          <div>
            <dt>Testing or assessment</dt>
            <dd>{state.assessmentRequirement}</dd>
          </div>
          <div>
            <dt>Recordkeeping</dt>
            <dd>{state.recordkeepingRequirement}</dd>
          </div>
          <div>
            <dt>Teacher qualifications</dt>
            <dd>{state.teacherQualifications}</dd>
          </div>
        </dl>
      </section>

      {state.legalOptions.length > 1 && (
        <section className="legal-options">
          <h2>Legal options for homeschooling in {state.state}</h2>
          <p>
            {state.state} offers multiple legal options for homeschooling. Each option has different requirements.
          </p>
          {state.legalOptions.map((option, index) => (
            <article key={index} className="legal-option-card">
              <h3>{option.name}</h3>
              <p>{option.description}</p>
              <dl>
                {option.noticeRequirement && (
                  <div>
                    <dt>Notice requirement</dt>
                    <dd>{option.noticeRequirement}</dd>
                  </div>
                )}
                {option.subjects && option.subjects.length > 0 && (
                  <div>
                    <dt>Required subjects</dt>
                    <dd>
                      <ul className="subject-list">
                        {option.subjects.map((subject, i) => (
                          <li key={i}>{subject}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {option.instructionRequirement && (
                  <div>
                    <dt>Instruction requirement</dt>
                    <dd>{option.instructionRequirement}</dd>
                  </div>
                )}
                {option.assessmentRequirement && (
                  <div>
                    <dt>Assessment</dt>
                    <dd>{option.assessmentRequirement}</dd>
                  </div>
                )}
                {option.recordkeepingRequirement && (
                  <div>
                    <dt>Recordkeeping</dt>
                    <dd>{option.recordkeepingRequirement}</dd>
                  </div>
                )}
                {option.teacherQualifications && (
                  <div>
                    <dt>Teacher qualifications</dt>
                    <dd>{option.teacherQualifications}</dd>
                  </div>
                )}
              </dl>
            </article>
          ))}
        </section>
      )}

      {state.additionalNotes && (
        <section className="additional-notes">
          <h2>Additional notes</h2>
          <p>{state.additionalNotes}</p>
        </section>
      )}

      <section className="all-sources">
        <h2>Official sources</h2>
        <p>This information was compiled from the following official sources:</p>
        <ul className="source-list">
          {state.sources.map((source, index) => (
            <li key={index}>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.title}
              </a>
              {source.description && <span className="source-description"> {source.description}</span>}
            </li>
          ))}
        </ul>
      </section>

      {state.unverifiedItems && state.unverifiedItems.length > 0 && (
        <section className="unverified-items">
          <h2>Unverified information</h2>
          <p>
            The following details could not be verified from official sources and may need additional confirmation:
          </p>
          <ul>
            {state.unverifiedItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="state-actions">
        <h2>Compare with another state</h2>
        <p>
          Moving to a new state or curious how {state.state} compares? Select another state to compare requirements side by side.
        </p>
        <form
          className="compare-selector"
          action="/homeschool-requirements/compare"
          method="GET"
        >
          <input type="hidden" name="state1" value={state.slug} />
          <label htmlFor="compare-state">Compare {state.state} with:</label>
          <select id="compare-state" name="state2">
            <option value="">Select a state</option>
            {otherStates.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.state}
              </option>
            ))}
          </select>
          <button type="submit">Compare</button>
        </form>
      </section>

      <section className="related-links">
        <h2>Related resources</h2>
        <ul>
          <li>
            <Link href="/homeschool-requirements">View all states</Link>
          </li>
          <li>
            <Link href="/homeschool-requirements/common-ground">What most states have in common</Link>
          </li>
          <li>
            <Link href="/discover">Browse ready-made curriculums</Link>
          </li>
        </ul>
      </section>
    </>
  )
}
