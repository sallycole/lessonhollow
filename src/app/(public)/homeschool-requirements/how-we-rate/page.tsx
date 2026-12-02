import type { Metadata } from 'next'
import Link from 'next/link'
import {
  getAllStates,
  homeschoolData,
  getJurisdictionCount,
  HOW_WE_RATE_PATH,
  PAPERWORK_POINTS,
  ASSESSMENT_POINTS,
  APPROVAL_POINTS,
  SUBMISSION_POINTS,
  MODERATE_SCORE_AT,
  HIGH_SCORE_AT,
  PAPERWORK_FIELDS_IN_SCORE,
  REQUIREMENT_FIELDS_IN_SCORE,
  SCORED_FIELD_LABELS,
  getRegulatoryLevelLabel,
  getRegulatoryLevelColor,
  countStatesByLevel,
  formatNameList,
  statesInLevel,
  maxRegulationScore,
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

type ScorecardRow = {
  key: string
  label: string
  required: number
  some: number
  heavy?: boolean
}

const SCORECARD_ROWS: ScorecardRow[] = [
  ...PAPERWORK_FIELDS_IN_SCORE.map((field) => ({
    key: field,
    label: SCORED_FIELD_LABELS[field],
    required: PAPERWORK_POINTS.required,
    some: PAPERWORK_POINTS.some,
  })),
  {
    key: 'assessmentRequirement',
    label: SCORED_FIELD_LABELS.assessmentRequirement,
    required: ASSESSMENT_POINTS.required,
    some: ASSESSMENT_POINTS.some,
  },
  {
    key: 'programApproval',
    label: 'Program approval',
    required: APPROVAL_POINTS.required,
    some: APPROVAL_POINTS.some,
    heavy: true,
  },
  {
    key: 'submissionForReview',
    label: SCORED_FIELD_LABELS.submissionForReview,
    required: SUBMISSION_POINTS.required,
    some: SUBMISSION_POINTS.some,
    heavy: true,
  },
]

export default function HowWeRatePage() {
  const states = [...getAllStates()].sort((a, b) => a.state.localeCompare(b.state))
  const total = getJurisdictionCount()
  const counts = countStatesByLevel(states)
  const highNames = statesInLevel(states, 'high').map((s) => s.state)
  const maxScore = maxRegulationScore()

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

      <section className="rating-scorecard" aria-labelledby="rating-scorecard-heading">
        <h2 id="rating-scorecard-heading">Point system at a glance</h2>
        <p>
          Here is the quick scorecard. Always Required means every family on the usual homeschool path must meet it. Sometimes Required means it applies only under some of the state&apos;s legal homeschool options.
        </p>
        <div className="rating-scorecard-wrap">
          <table className="rating-scorecard-table">
            <caption>Points added for each tracked requirement</caption>
            <thead>
              <tr>
                <th scope="col">Requirement</th>
                <th scope="col">Always Required</th>
                <th scope="col">Sometimes Required</th>
              </tr>
            </thead>
            <tbody>
              {SCORECARD_ROWS.map((row) => (
                <tr
                  key={row.key}
                  className={row.heavy ? 'rating-scorecard-heavy' : undefined}
                >
                  <th scope="row">{row.label}</th>
                  <td>{row.required}</td>
                  <td>{row.some}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rating-scorecard-levels" aria-label="Regulation level thresholds">
          <span className="regulatory-badge regulatory-low">
            Low 0 to {MODERATE_SCORE_AT - 1}
          </span>
          <span className="regulatory-badge regulatory-moderate">
            Moderate {MODERATE_SCORE_AT} to {HIGH_SCORE_AT - 1}
          </span>
          <span className="regulatory-badge regulatory-high">
            High {HIGH_SCORE_AT} or more
          </span>
        </div>
      </section>

      <section className="rating-rules">
        <h2>The Things We Track and How We Score Them</h2>
        <p>
          For each state we read the official sources and mark whether families using the usual homeschool option must meet each of these requirements. If a rule applies only under some legal options, we mark it as some. Recommendations and best practices do not count.
        </p>
        <ol className="rating-field-list">
          {REQUIREMENT_FIELDS_IN_SCORE.map((field) => (
            <li key={field}>{SCORED_FIELD_LABELS[field]}</li>
          ))}
          <li>Program approval</li>
        </ol>
        <p>
          Ordinary paperwork that families keep at home weighs the least. For notice or registration, required subjects, instruction days or hours, recordkeeping, and teacher qualifications, we add {PAPERWORK_POINTS.required} point if the item is required, half a point if it applies only under some options, and {PAPERWORK_POINTS.none} points if it is not required by state law.
        </p>
        <p>
          Testing or assessment adds {ASSESSMENT_POINTS.required} points if required and {ASSESSMENT_POINTS.some} points if it applies only under some options.
        </p>
        <p>
          Two items weigh the most because they mean a public official reviews or approves the family&apos;s program. Required program approval adds {APPROVAL_POINTS.required} points ({APPROVAL_POINTS.some} points if it applies only under some legal options). Required submission for official review adds {SUBMISSION_POINTS.required} points ({SUBMISSION_POINTS.some} points if it applies only under some options).
        </p>
        <p>
          Submission for official review means the family must turn in plans, progress reports, portfolios, test results, or evaluations to a public official or school district for review. Filing a notice, an affidavit, or a declaration of intent alone does not count as submission for review. That filing is the notice field. Joining a private cover school, umbrella school, or association does not, by itself, count as program approval or as submission for review.
        </p>

        <h2>The thresholds</h2>
        <p>
          We add the points together. The highest possible score is {maxScore}. The label follows the total:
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
          The same inputs always produce the same label. If a state&apos;s law changes, we update the requirement marks, the submission mark, or the approval mark, and the label follows the new total.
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
