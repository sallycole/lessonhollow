import type { Metadata } from 'next'
import Link from 'next/link'
import {
  getAllStates,
  homeschoolData,
  getJurisdictionCount,
  HOW_WE_RATE_PATH,
  REQUIREMENT_POINTS,
  APPROVAL_POINTS,
  MODERATE_SCORE_AT,
  HIGH_SCORE_AT,
  REQUIREMENT_FIELDS_IN_SCORE,
  SCORED_FIELD_LABELS,
  getRegulatoryLevelLabel,
  getRegulatoryLevelColor,
  getApprovalLabel,
  countStatesByLevel,
  formatNameList,
  statesInLevel,
} from '@/content/homeschool-requirements'
import { SITE_URL, SITE_NAME, trimMetaDescription } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'

const PAGE_URL = `${SITE_URL}${HOW_WE_RATE_PATH}`
const title = 'How We Rate Homeschool Regulation'
const rawDescription =
  'Lesson Hollow assigns each state a low, moderate, or high regulation label from a published point system based on state law, not district practice.'
const description = trimMetaDescription(rawDescription)

export const metadata: Metadata = {
  title: `${title} | ${SITE_NAME}`,
  description,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title,
    description,
    type: 'article',
    siteName: SITE_NAME,
    url: PAGE_URL,
    images: [{ url: '/og/lesson-hollow-collage-og.png', width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/lesson-hollow-collage-og.png'],
  },
}

export default function HowWeRatePage() {
  const states = [...getAllStates()].sort(
    (a, b) => b.regulationScore - a.regulationScore || a.state.localeCompare(b.state),
  )
  const total = getJurisdictionCount()
  const counts = countStatesByLevel(states)
  const highNames = statesInLevel(states, 'high').map((s) => s.state)

  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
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
          <li aria-current="page">How We Rate</li>
        </ol>
      </nav>

      <section className="common-hero">
        <hgroup>
          <h1>How We Rate Homeschool Regulation</h1>
          <p>
            Every state and the District of Columbia gets a low, moderate, or high regulation label. Those labels are calculated from the same published rules, using each state&apos;s law. They are not assigned by hand, and they do not reflect how a particular school district applies the law in practice.
          </p>
        </hgroup>
      </section>

      <section className="common-disclaimer">
        <details>
          <summary>Important legal notice</summary>
          <p>{homeschoolData.disclaimer}</p>
        </details>
      </section>

      <section className="rating-rules">
        <h2>The six things we track</h2>
        <p>
          For each state we read the official sources and mark whether families using the usual homeschool option must meet each of these requirements. If a rule applies only under some legal options, we mark it as some. Recommendations and best practices do not count.
        </p>
        <ol className="rating-field-list">
          {REQUIREMENT_FIELDS_IN_SCORE.map((field) => (
            <li key={field}>{SCORED_FIELD_LABELS[field]}</li>
          ))}
        </ol>

        <h2>How points work</h2>
        <p>
          Each of those six items adds points: {REQUIREMENT_POINTS.required} points if it is required, {REQUIREMENT_POINTS.some} point if it applies only under some options, and {REQUIREMENT_POINTS.none} points if it is not required by state law.
        </p>
        <p>
          We also add points when a state or local public authority must approve the family&apos;s homeschool program itself, not merely receive a notice or affidavit. Approval is worth more than one ordinary requirement because the family cannot legally begin without a public authority saying yes. Required program approval adds {APPROVAL_POINTS.required} points. Approval that applies only under some legal options adds {APPROVAL_POINTS.some} points. Filing a notice, an affidavit, or a declaration of intent does not count as approval. Joining a private cover school, umbrella school, or association does not, by itself, count either.
        </p>

        <h2>The thresholds</h2>
        <p>
          We add the points together. The highest possible score is 16. The label follows the total:
        </p>
        <ul className="rating-threshold-list">
          <li>
            <span className="regulatory-badge regulatory-low">Low regulation</span>
            {' '}0 to {MODERATE_SCORE_AT - 1} points
          </li>
          <li>
            <span className="regulatory-badge regulatory-moderate">Moderate regulation</span>
            {' '}{MODERATE_SCORE_AT} to {HIGH_SCORE_AT - 1} points
          </li>
          <li>
            <span className="regulatory-badge regulatory-high">High regulation</span>
            {' '}{HIGH_SCORE_AT} or more points
          </li>
        </ul>
        <p>
          The same inputs always produce the same label. If a state&apos;s law changes, we update the requirement marks or the approval mark, and the label follows the new total.
        </p>
      </section>

      <section className="rating-current">
        <h2>Current labels</h2>
        <p>
          Out of {total} jurisdictions, {counts.low} are low regulation, {counts.moderate} are moderate regulation, and {counts.high} are high regulation. The high regulation jurisdictions are {formatNameList(highNames)}.
        </p>
        <div className="rating-table-wrap">
          <table className="rating-table">
            <caption>Regulation score for every state and the District of Columbia</caption>
            <thead>
              <tr>
                <th scope="col">State</th>
                <th scope="col">Points</th>
                <th scope="col">Program approval</th>
                <th scope="col">Label</th>
              </tr>
            </thead>
            <tbody>
              {states.map((state) => (
                <tr key={state.slug}>
                  <th scope="row">
                    <Link href={`/homeschool-requirements/${state.slug}`}>{state.state}</Link>
                  </th>
                  <td>{state.regulationScore}</td>
                  <td>{getApprovalLabel(state.programApproval)}</td>
                  <td>
                    <span className={`regulatory-badge ${getRegulatoryLevelColor(state.regulatoryLevel)}`}>
                      {getRegulatoryLevelLabel(state.regulatoryLevel)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="count-rule">
          <small>
            Program approval is listed as required, some options, or not required. These labels are based on state law, not on how a local district may apply that law.
          </small>
        </p>
      </section>

      <section className="related-links">
        <h2>Related resources</h2>
        <ul>
          <li>
            <Link href="/homeschool-requirements">View requirements by state</Link>
          </li>
          <li>
            <Link href="/homeschool-requirements/compare">Compare two states</Link>
          </li>
        </ul>
      </section>
    </>
  )
}
