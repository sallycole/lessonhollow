import type { Metadata } from 'next'
import Link from 'next/link'
import { homeschoolData, getAllStates } from '@/content/homeschool-requirements'
import { SITE_URL, SITE_NAME, trimMetaDescription } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'

const PAGE_URL = `${SITE_URL}/homeschool-requirements/common-ground`
const title = 'What Most States Require for Homeschooling'
const rawDescription = 'Discover what homeschool requirements most United States have in common, and find curriculum sequences that meet these common standards. Plan a homeschool program that works wherever you live.'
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

const COMMON_SUBJECTS = [
  { subject: 'Reading', stateCount: 42, description: 'Foundational literacy skills including phonics, comprehension, and vocabulary development.' },
  { subject: 'Writing', stateCount: 40, description: 'Written communication skills including composition, grammar, and mechanics.' },
  { subject: 'Mathematics', stateCount: 45, description: 'Number sense, arithmetic, geometry, and mathematical reasoning.' },
  { subject: 'Science', stateCount: 38, description: 'Natural sciences including biology, chemistry, physics, and earth science.' },
  { subject: 'Social Studies', stateCount: 40, description: 'History, geography, civics, and economics.' },
  { subject: 'Health', stateCount: 28, description: 'Physical health, nutrition, and wellness education.' },
  { subject: 'Physical Education', stateCount: 22, description: 'Physical fitness, movement, and sports.' },
]

const CURRICULUM_SEQUENCES = [
  {
    id: 'us-history-civics',
    title: 'K to 8 American History',
    grades: 'Grades K to 8',
    description: 'A thorough study of American history from the founding era through modern times, meeting the civics and citizenship requirements found in many state homeschool laws. Includes study of the United States Constitution.',
    subjects: ['U.S. History', 'Government', 'Civics', 'Constitution'],
    discoverSlug: 'k-8-american-history',
  },
  {
    id: 'standard-algorithms',
    title: 'The Standard Algorithms',
    grades: 'Elementary',
    description: 'A procedure-first path through the four standard arithmetic algorithms: addition, subtraction, long multiplication, and long division. Meets the mathematics requirements found in every state.',
    subjects: ['Mathematics', 'Arithmetic'],
    discoverSlug: 'standard-algorithms',
  },
  {
    id: 'library-visits',
    title: '52 Library Visits in 52 Weeks',
    grades: 'All ages',
    description: 'A year of weekly library visits with themed reading lists. Covers reading and language arts requirements while building a lifelong love of learning.',
    subjects: ['Reading', 'Language Arts', 'Literature'],
    discoverSlug: '52-library-visits-in-52-weeks',
  },
]

export default function CommonGroundPage() {
  const allStates = getAllStates()
  const lowRegStates = allStates.filter(s => s.regulatoryLevel === 'low')
  const modRegStates = allStates.filter(s => s.regulatoryLevel === 'moderate')
  const highRegStates = allStates.filter(s => s.regulatoryLevel === 'high')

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
          States fall into three general categories based on their level of homeschool regulation:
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
        <ol className="common-reqs-list">
          {homeschoolData.commonRequirements.map((req) => (
            <li key={req.category}>
              <h3>{req.category}</h3>
              <p>
                <strong>{req.stateCount} states</strong> have this type of requirement.
              </p>
              <p>{req.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="common-subjects">
        <h2>Subjects required by most states</h2>
        <p>
          Even states with minimal regulation often specify certain subjects that must be covered. Here are the subjects most commonly required:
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
            {COMMON_SUBJECTS.map((subj) => (
              <tr key={subj.subject}>
                <td><strong>{subj.subject}</strong></td>
                <td>{subj.stateCount} states</td>
                <td>{subj.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="curriculum-sequences">
        <h2>Curriculum sequences that meet common standards</h2>
        <p>
          These Lesson Hollow curriculum sequences are designed to cover the subjects and standards that most states require. Each curriculum can be imported directly into your Lesson Hollow account.
        </p>
        <div className="curriculum-cards">
          {CURRICULUM_SEQUENCES.map((curriculum) => (
            <article key={curriculum.id} className="curriculum-sequence-card">
              <h3>{curriculum.title}</h3>
              <p className="curriculum-grades">{curriculum.grades}</p>
              <p>{curriculum.description}</p>
              <p className="curriculum-subjects">
                <strong>Covers:</strong> {curriculum.subjects.join(', ')}
              </p>
              <p>
                <Link
                  href={`/discover/${curriculum.discoverSlug}`}
                  className="curriculum-link"
                >
                  View and import this curriculum
                </Link>
              </p>
            </article>
          ))}
        </div>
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
            <strong>Cover the core subjects.</strong> Reading, writing, mathematics, science, and social studies are required or expected in nearly every state.
          </li>
          <li>
            <strong>Include United States history and civics.</strong> Many states specifically require instruction in American history and government, including study of the Constitution.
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
            <Link href="/discover">Browse all ready-made curriculums</Link>
          </li>
        </ul>
      </section>
    </>
  )
}
