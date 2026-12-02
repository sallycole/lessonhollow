import type { Metadata } from 'next'
import Link from 'next/link'
import {
  getAllStates,
  homeschoolData,
  HOW_WE_RATE_PATH,
  PAPERWORK_POINTS,
  ASSESSMENT_POINTS,
  APPROVAL_POINTS,
  SUBMISSION_POINTS,
  MODERATE_SCORE_AT,
  HIGH_SCORE_AT,
  PAPERWORK_FIELDS_IN_SCORE,
  SCORED_FIELD_LABELS,
  getRegulatoryLevelLabel,
  getRegulatoryLevelColor,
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
        <h1>How We Rate Homeschool Regulation</h1>
      </section>

      <section className="rating-overview">
        <h2>The Things We Track and How We Score Them</h2>
        <p>
          We read each state&apos;s official sources and add points for every requirement families on the usual homeschool path must meet, with the most points going to rules where a public official approves or reviews the family&apos;s work. The total sets the label, so the same rules always get the same rating.
        </p>

        <div className="rating-scorecard" aria-label="Point system at a glance">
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
        </div>
      </section>

      <section className="rating-current">
        <h2>Current Ratings</h2>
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

      <p className="rating-disclaimer">
        <small>{homeschoolData.disclaimer}</small>
      </p>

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
