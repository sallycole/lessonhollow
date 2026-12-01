import type { Metadata } from 'next'
import Link from 'next/link'
import { homeschoolData, getAllStates, getCommonRequirementCounts, getSubjectCounts, getCivicsCount, getJurisdictionCount, HOW_WE_RATE_PATH } from '@/content/homeschool-requirements'
import { SITE_URL, SITE_NAME, trimMetaDescription } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { createAcronymExpander } from '@/content/homeschool-requirements/acronyms'

const PAGE_URL = `${SITE_URL}/homeschool-requirements/common-ground`
const title = 'What Most States Require for Homeschooling'
const rawDescription = 'See which homeschool requirements most states have in common, from notice and recordkeeping to required subjects. Plan a homeschool program that works wherever you live.'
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

export default function CommonGroundPage() {
  const allStates = getAllStates()
  const lowRegStates = allStates.filter(s => s.regulatoryLevel === 'low')
  const modRegStates = allStates.filter(s => s.regulatoryLevel === 'moderate')
  const highRegStates = allStates.filter(s => s.regulatoryLevel === 'high')
  const x = createAcronymExpander()
  const total = getJurisdictionCount()
  const commonCounts = getCommonRequirementCounts()
  const subjectCounts = getSubjectCounts()
  const civicsCount = getCivicsCount()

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
          <li aria-current="page">Common Ground</li>
        </ol>
      </nav>

      <section className="common-hero">
        <hgroup>
          <h1>What Most States Require</h1>
          <p>
            While homeschool laws vary from state to state, there are common requirements that appear across most of the United States. Understanding these patterns helps you build a homeschool program that works wherever you live.
          </p>
        </hgroup>
      </section>

      <section className="common-disclaimer">
        <details>
          <summary>Important legal notice</summary>
          <p>{homeschoolData.disclaimer}</p>
        </details>
      </section>

      <section className="regulatory-breakdown">
        <h2>Regulatory landscape</h2>
        <p>
          States fall into three general categories based on their level of homeschool regulation. These labels are calculated from each state&apos;s legal requirements. See <Link href={HOW_WE_RATE_PATH}>how we rate homeschool regulation</Link>.
        </p>
        <dl className="regulatory-counts">
          <div>
            <dt>
              <span className="regulatory-badge regulatory-low">Low regulation</span>
            </dt>
            <dd>
              <strong>{lowRegStates.length} states</strong> have minimal requirements. These states typically require little to no notice, have no testing mandates, and do not require specific teacher qualifications.
            </dd>
          </div>
          <div>
            <dt>
              <span className="regulatory-badge regulatory-moderate">Moderate regulation</span>
            </dt>
            <dd>
              <strong>{modRegStates.length} states</strong> have moderate oversight. These states may require notification, testing at certain grades, or basic recordkeeping.
            </dd>
          </div>
          <div>
            <dt>
              <span className="regulatory-badge regulatory-high">High regulation</span>
            </dt>
            <dd>
              <strong>{highRegStates.length} states</strong> have significant requirements. These states often require approval, detailed education plans, regular testing, and progress reports.
            </dd>
          </div>
        </dl>
      </section>

      <section className="common-requirements">
        <h2>Common requirements across states</h2>
        <p>
          Based on our analysis of all 50 states plus Washington D.C., these are the most common requirements:
        </p>
        <p className="count-rule">
          <small>
            How we count: a state counts when its law requires this of families using its usual homeschool option, or under at least one of its legal options (noted separately). Recommendations do not count. The District of Columbia is included, so counts are out of {total}. Where a state&apos;s entry is not yet confirmed by a linked source, it is counted the way its state page describes it.
          </small>
        </p>

        <ol className="common-reqs-list">
          {commonCounts.map((req) => (
            <li key={req.category}>
              <h3>{req.category}</h3>
              <p>
                <strong>{req.stateCount} of {total}</strong> have this type of requirement
                {req.someCount > 0 ? <>, including {req.someCount} where it applies only under certain legal options</> : null}.
                {req.unconfirmedCount > 0 ? <> The entry is not yet confirmed by a linked source for {req.unconfirmedCount} of the {total}.</> : null}
              </p>
              <p>{x(req.description)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="common-subjects">
        <h2>Subjects required by most states</h2>
        <p>
          {subjectCounts.requiringCount} of {total} require subjects to be taught. Of those, {subjectCounts.requiringCount - subjectCounts.unlistedCount} list specific subjects, and {subjectCounts.unlistedCount} require the subjects taught in public schools without listing them. Here is how often each subject area appears in the listed subjects:
        </p>
        <table className="subjects-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>States requiring</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {subjectCounts.areas.map((subj) => (
              <tr key={subj.subject}>
                <td><strong>{subj.subject}</strong></td>
                <td>{subj.stateCount} of {total}</td>
                <td>{subj.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="planning-tips">
        <h2>Planning for portability</h2>
        <p>
          If you might move to a different state, or if you want to ensure your homeschool program meets most state requirements, consider these tips:
        </p>
        <ul>
          <li>
            <strong>Keep thorough records.</strong> Even if your state does not require it, maintaining attendance records, samples of student work, and documentation of subjects covered will help if you move to a state with stricter requirements.
          </li>
          <li>
            <strong>Cover the core subjects.</strong> Reading, writing, mathematics, science, and social studies are the subjects states list most often.
          </li>
          <li>
            <strong>Include United States history and civics.</strong> {civicsCount} of {total} list United States history, government, civics, citizenship, or the Constitution among their required subjects.
          </li>
          <li>
            <strong>Consider periodic assessments.</strong> Even if your state does not require testing, administering standardized tests or keeping portfolio assessments can demonstrate progress and prepare students for future requirements.
          </li>
        </ul>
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
          <li>
            <Link href={HOW_WE_RATE_PATH}>How we rate regulation</Link>
          </li>
        </ul>
      </section>
    </>
  )
}
