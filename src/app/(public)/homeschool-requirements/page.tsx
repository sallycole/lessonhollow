import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllStates, homeschoolData, getCommonRequirementCounts, countRequirement, getJurisdictionCount, getRegulatoryLevelLabel, getRegulatoryLevelColor, exampleStatesForLevel, formatNameList, HOW_WE_RATE_PATH } from '@/content/homeschool-requirements'
import { SITE_URL, SITE_NAME } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { createAcronymExpander } from '@/content/homeschool-requirements/acronyms'

const PAGE_URL = `${SITE_URL}/homeschool-requirements`
const title = 'Homeschool Requirements by State'
const description = 'Compare homeschool laws for all 50 states and Washington, D.C., including notice, subjects, testing, recordkeeping, and teacher rules.'
const lastReviewed = '2026-12-28'

export const metadata: Metadata = {
  title: `${title} | ${SITE_NAME}`,
  description,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title,
    description,
    type: 'website',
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


export default function HomeschoolRequirementsPage() {
  const states = getAllStates()
  const x = createAcronymExpander()
  const total = getJurisdictionCount()
  const commonCounts = getCommonRequirementCounts()
  const testing = countRequirement('assessmentRequirement')
  const lowExamples = formatNameList(exampleStatesForLevel(states, 'low'))
  const moderateExamples = formatNameList(exampleStatesForLevel(states, 'moderate'))
  const highExamples = formatNameList(exampleStatesForLevel(states, 'high'))


  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Which states have the least homeschool regulations?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `States with low regulation include ${lowExamples}. These states typically require little to no notice, have no testing requirements, and do not mandate specific teacher qualifications.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need to notify my state before homeschooling?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Requirements vary by state. Some states like Texas and New Jersey require no notification, while others like New York and Pennsylvania require detailed notices and education plans. Check your specific state requirements.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are there standardized testing requirements for homeschoolers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${testing.stateCount} of the ${total} jurisdictions we cover (the 50 states plus the District of Columbia) require some form of standardized testing or other assessment${testing.someCount > 0 ? `, ${testing.someCount} of them only under certain legal options` : ''}. The frequency and type of testing varies widely, from annual testing to testing only at certain grade levels.`,
        },
      },
    ],
  }

  return (
    <>
      <JsonLd data={faqData} />

      <section className="homeschool-hero">
        <hgroup>
          <h1>Homeschool Requirements by State</h1>
          <p>
            Find the homeschool laws and requirements for your state. Each state has different rules for notice, subjects, testing, recordkeeping, and teacher qualifications. Select your state below to see the full details.
          </p>
        </hgroup>
        <span className="last-reviewed">Last reviewed: {lastReviewed}</span>
      </section>

      <section className="homeschool-quick-links">
        <h2>Federal student aid update (December 23, 2026)</h2>
        <p>
          House Resolution 6392 (H.R. 6392), the Home School Graduation Recognition Act (119th Congress), was signed into law by President Donald Trump on December 23, 2026. It amends Section 484(d) of the Higher Education Act of 1965, replacing the old &quot;Students Who Are Not High School Graduates&quot; heading with &quot;Students From Non-Traditional Settings&quot; and clarifying that a student who completes secondary school education in a home school setting treated as a home school or private school under state law counts as a high school graduate for federal student aid purposes.
        </p>
        <p>
          Parents still follow their state&apos;s homeschool law to complete high school and issue a homeschool diploma. H.R. 6392 confirms that qualifying homeschool graduates may apply for federal student aid, including the Free Application for Federal Student Aid (FAFSA), on the same basis as other high school graduates.
        </p>
      </section>

      <section className="homeschool-disclaimer">
        <details>
          <summary>Important legal notice</summary>
          <p>{homeschoolData.disclaimer}</p>
        </details>
      </section>

      <section className="homeschool-quick-links">
        <h2>Quick links</h2>
        <ul>
          <li>
            <Link href="/homeschool-requirements/compare">Compare two states side by side</Link>
          </li>
          <li>
            <Link href="/homeschool-requirements/common-ground">What most states have in common</Link>
          </li>
          <li>
            <Link href={HOW_WE_RATE_PATH}>How we rate regulation</Link>
          </li>
        </ul>
      </section>

      <section className="state-grid-section">
        <h2>Select your state</h2>
        <div className="state-grid">
          {states.map((state) => (
            <Link
              key={state.slug}
              href={`/homeschool-requirements/${state.slug}`}
              className="state-card"
            >
              <span className="state-name">{state.state}</span>
              <span className={`regulatory-badge ${getRegulatoryLevelColor(state.regulatoryLevel)}`}>
                {getRegulatoryLevelLabel(state.regulatoryLevel)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="homeschool-overview">
        <h2>Understanding homeschool regulations</h2>
        <p>
          Homeschool laws in the United States vary significantly from state to state. Some states have minimal requirements, while others require detailed documentation, regular testing, and specific teacher qualifications. We categorize states into three regulatory levels:
        </p>
        <dl className="regulatory-levels">
          <div>
            <dt>
              <span className="regulatory-badge regulatory-low">Low regulation</span>
            </dt>
            <dd>
              States with minimal requirements. Typically no or simple notification, no testing, and no program approval. Examples include {lowExamples}.
            </dd>
          </div>
          <div>
            <dt>
              <span className="regulatory-badge regulatory-moderate">Moderate regulation</span>
            </dt>
            <dd>
              States with some oversight. May require notification, testing at certain grades, or basic recordkeeping. Examples include {moderateExamples}.
            </dd>
          </div>
          <div>
            <dt>
              <span className="regulatory-badge regulatory-high">High regulation</span>
            </dt>
            <dd>
              States with significant requirements. Often require approval, detailed education plans, regular testing, and progress reports. Examples include {highExamples}.
            </dd>
          </div>
        </dl>
        <p>
          These labels are calculated from each state&apos;s legal requirements. See <Link href={HOW_WE_RATE_PATH}>how we rate homeschool regulation</Link>.
        </p>
      </section>

      <section className="homeschool-common-reqs">
        <h2>What most states require</h2>
        <p>
          While specific requirements vary, there are common themes across most states. See our <Link href="/homeschool-requirements/common-ground">common ground analysis</Link> for a closer look at the requirements most states share.
        </p>
        <ul>
          {commonCounts.map((req) => (
            <li key={req.category}>
              <strong>{req.category}</strong> ({req.stateCount} of {total}{req.someCount > 0 ? `, ${req.someCount} only under certain options` : ''}): {x(req.description)}
            </li>
          ))}
        </ul>
        <p className="count-rule">
          <small>
            How we count: a state counts when its law requires this of families using its usual homeschool option, or under at least one of its legal options (noted separately). Recommendations do not count. The District of Columbia is included, so counts are out of {total}. Where a state&apos;s entry is not yet confirmed by a linked source, it is counted the way its state page describes it.
          </small>
        </p>
      </section>
    </>
  )
}
