import type { StateRequirementRecord, HomeschoolData, StateRequirement } from './types'
import { withComputedRegulation } from './levels'

const stateRecords: StateRequirementRecord[] = [
  {
    state: 'Alabama',
    slug: 'alabama',
    abbreviation: 'AL',
    summary: 'Alabama has no separate homeschool law. Most families homeschool by enrolling in a church school (often called a cover school) that oversees their home instruction. The parent teaches at home, and the cover school keeps attendance and signs off on the enrollment paperwork filed with the local superintendent. A smaller number of families use a private tutor who holds an Alabama teaching certificate.',
    legalOptions: [
      {
        name: 'Homeschool Through a Church School (Cover School)',
        description: 'This is how most Alabama families homeschool. The child is enrolled in a church school, often called a cover school, but does not attend classes there: the parent teaches at home, and the cover school oversees the home instruction and handles the legal paperwork. State law defines a church school as a school operated as a ministry of a local church, group of churches, denomination, or association of churches that receives no state or federal funding. Many cover schools exist only to serve homeschool families, and each sets its own rules for grades, records, and graduation.',
        noticeRequirement: 'The enrollment and attendance form provided by the local superintendent is filed with the superintendent and countersigned by the cover school administrator (Code of Alabama 16-28-7). Many cover schools help families complete or submit it.',
        subjects: ['No subjects set by state law. The cover school may set its own.'],
        instructionRequirement: 'No hours or days set by state law. The cover school may set its own.',
        recordkeepingRequirement: 'The cover school keeps the attendance register (Code of Alabama 16-28-8). Families report attendance to the cover school as it directs.',
        teacherQualifications: 'No qualifications set by state law.'
      },
      {
        name: 'Private Tutor',
        description: 'Instruction by a tutor who holds an Alabama teaching certificate (Code of Alabama 16-28-5).',
        noticeRequirement: 'Before instruction begins, file a statement with the local superintendent listing the children, the subjects, and the period of instruction.',
        subjects: ['The branches of study required in Alabama public schools'],
        instructionRequirement: 'At least 3 hours a day for 140 days a year, between 8:00 AM and 4:00 PM, in English.',
        recordkeepingRequirement: 'Keep a daily register of instruction hours and attendance.',
        teacherQualifications: 'Tutor must hold a certificate issued by the State Superintendent of Education.'
      }
    ],
    noticeRequirement: 'Church school (cover school): the enrollment and attendance form provided by the local superintendent is filed with the superintendent and countersigned by the cover school. Private tutor: the tutor files a statement with the local superintendent before instruction begins, listing the children, subjects, and period of instruction.',
    subjects: ['Church school (cover school): no subjects set by state law; the cover school may set its own', 'Private tutor: the branches of study required in Alabama public schools'],
    instructionRequirement: 'Church school (cover school): no hours or days set by state law. Private tutor: at least 3 hours a day for 140 days a year, between 8:00 AM and 4:00 PM.',
    assessmentRequirement: 'No testing requirement in state law for either option.',
    recordkeepingRequirement: 'Church school (cover school): the cover school keeps the attendance register and the family reports attendance to it. Private tutor: keep a daily register of instruction hours and attendance.',
    teacherQualifications: 'Church school (cover school): none set by state law; the parent teaches. Private tutor: must hold a certificate issued by the State Superintendent of Education.',
    submissionForReview: 'No routine submission of plans, progress reports, portfolios, or test results to a public official for review. Church school enrollment forms and private tutor statements are notice filings only.',
    requires: { noticeRequirement: 'required', subjects: 'some', instructionRequirement: 'some', assessmentRequirement: 'none', recordkeepingRequirement: 'some', teacherQualifications: 'some', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'A "church school" or "cover school" in Alabama is not a building your child attends. It is the legal umbrella for homeschooling: the parent chooses the curriculum and teaches at home, and the cover school provides oversight and keeps the records the law requires. Cover schools vary in cost, religious affiliation, and services, so compare a few before enrolling.',
    sources: [
      {
        title: 'Alabama State Department of Education Homeschool Information',
        url: 'https://instructional-services.alsde.edu/homeschool',
        description: 'Official page listing the legal options and the Code of Alabama sections for each',
        primary: true,
        supports: ['noticeRequirement', 'submissionForReview']
      },
      {
        title: 'Code of Alabama Section 16-28-3',
        url: 'https://alison.legislature.state.al.us/code-of-alabama?section=16-28-3',
        description: 'Compulsory attendance and the church school exemption'
      },
      {
        title: 'Code of Alabama Section 16-28-5 (Private Tutor)',
        url: 'https://alison.legislature.state.al.us/code-of-alabama?section=16-28-5',
        description: 'Private tutor certificate, subjects, hours, notice, and register',
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Code of Alabama Section 16-28-7 (Report of Enrollment)',
        url: 'https://alison.legislature.state.al.us/code-of-alabama?section=16-28-7',
        description: 'Church school enrollment and attendance form filed with the local superintendent',
        supports: ['noticeRequirement', 'submissionForReview']
      },
      {
        title: 'Code of Alabama Section 16-28-8 (Attendance Register)',
        url: 'https://alison.legislature.state.al.us/code-of-alabama?section=16-28-8',
        description: 'Private and church schools keep an attendance register',
        supports: ['recordkeepingRequirement']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement']
  },
  {
    state: 'Alaska',
    slug: 'alaska',
    abbreviation: 'AK',
    summary: 'Alaska has minimal homeschool regulations. Parents may homeschool without filing notice, using any curriculum, and without testing requirements. Alaska also offers correspondence study programs through the public school system.',
    legalOptions: [
      {
        name: 'Home School (Independent)',
        description: 'A parent or legal guardian educates the child at home (Alaska Statutes 14.30.010(b)(12)).',
        noticeRequirement: 'No notice to the state is required.',
        instructionRequirement: 'No specific hour or day requirements.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No qualifications required.'
      },
      {
        name: 'Correspondence Program',
        description: 'A district-supported schooling option in the home. Requirements are set by the district program.',
        noticeRequirement: 'Enroll through the school district that runs the program.'
      }
    ],
    noticeRequirement: 'No notice required for independent homeschooling.',
    subjects: ['No specific subjects mandated for independent homeschoolers.'],
    instructionRequirement: 'No minimum hours or days required for independent homeschoolers.',
    assessmentRequirement: 'No testing required for independent homeschoolers.',
    recordkeepingRequirement: 'No state-mandated recordkeeping for independent homeschoolers.',
    teacherQualifications: 'No qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official for independent homeschooling.',
    requires: { noticeRequirement: 'none', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Alaska Statutes Section 14.30.010',
        url: 'https://www.akleg.gov/basis/statutes.asp?media=print&secStart=14.30.010&secEnd=14.30.010',
        description: 'Compulsory attendance; exemption for a child educated at home by a parent or legal guardian',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Alaska Department of Education and Early Development Alternative Schooling Options',
        url: 'https://education.alaska.gov/alaskan_schools/schooloptions',
        description: 'Explains correspondence programs and independent homeschooling'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Arizona',
    slug: 'arizona',
    abbreviation: 'AZ',
    summary: 'Arizona requires a one-time affidavit of intent filed with the county school superintendent within 30 days of starting. Homeschools must teach reading, grammar, mathematics, social studies, and science. There is no testing requirement.',
    legalOptions: [
      {
        name: 'Homeschool',
        description: 'Instruction by the parent or custodian in the child\'s home (Arizona Revised Statutes 15-802).',
        noticeRequirement: 'File an affidavit of intent with the county school superintendent within 30 days of starting. It is not required again unless homeschooling stops and then resumes. Notify the superintendent within 30 days if the child stops homeschooling.',
        subjects: ['Reading', 'Grammar', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No qualifications required.'
      }
    ],
    noticeRequirement: 'File a one-time affidavit of intent with the county school superintendent within 30 days of beginning homeschool.',
    subjects: ['Reading', 'Grammar', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: 'No minimum hours or days required.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond the one-time affidavit of intent.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Arizona Revised Statutes Section 15-802',
        url: 'https://www.azleg.gov/ars/15/00802.htm',
        description: 'Compulsory attendance, homeschool definition, required subjects, and the affidavit of intent',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Arkansas',
    slug: 'arkansas',
    abbreviation: 'AR',
    summary: 'Arkansas requires parents to submit a Notice of Intent to homeschool each school year. The deadline for the coming school year is August 15.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents homeschool after filing a Notice of Intent with the Arkansas Department of Education.',
        noticeRequirement: 'Submit a Notice of Intent online or on paper each school year by August 15. Notices filed later for a child enrolled in public school can trigger a 5 school day waiting period, which the district may waive.',
        instructionRequirement: 'No minimum hours or days specified by state law.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No qualifications required.'
      }
    ],
    noticeRequirement: 'Submit a Notice of Intent each school year. The deadline for the upcoming school year is August 15; after that date, a child leaving public school may face a waiting period of 5 school days.',
    subjects: ['No specific subjects mandated by the state.'],
    instructionRequirement: 'No minimum hours or days required.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond the annual Notice of Intent.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Arkansas Department of Education Home School Notice of Intent',
        url: 'https://dese.ade.arkansas.gov/Offices/office-of-school-choice-and-parent-empowerment/home-schools/notice-of-intent',
        description: 'Official Notice of Intent deadlines and filing steps',
        primary: true,
        supports: ['noticeRequirement', 'submissionForReview']
      },
      {
        title: 'Arkansas Department of Education Home School Rules and Laws',
        url: 'https://dese.ade.arkansas.gov/Offices/office-of-school-choice-and-parent-empowerment/home-schools/home-school-rules-and-laws',
        description: 'Official list of the Arkansas acts that govern home schools'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'California',
    slug: 'california',
    abbreviation: 'CA',
    summary: 'California offers multiple homeschool options including filing as a private school, enrolling in a private school satellite program, or using a public school independent study program. The private school affidavit option is most common for homeschoolers.',
    legalOptions: [
      {
        name: 'Private School Affidavit',
        description: 'File as a private school with the state. This is the most common option for California homeschoolers.',
        noticeRequirement: 'File a Private School Affidavit (PSA) online with the California Department of Education between October 1 and October 15 each year.',
        subjects: ['English (including language arts)', 'Mathematics', 'Social Sciences', 'Science', 'Visual and Performing Arts', 'Health', 'Physical Education'],
        instructionRequirement: 'Instruction must be in English and cover required subjects. No minimum hours specified.',
        recordkeepingRequirement: 'Maintain attendance records and keep them on file at the school address.',
        teacherQualifications: 'Teachers must be "capable of teaching." No credential or degree required.'
      },
      {
        name: 'Private School Satellite Program (PSP)',
        description: 'The parent teaches at home, and the child is enrolled in a private school satellite program (PSP), a private school that oversees home-taught students. The child does not attend classes there; the PSP keeps records and files the private school affidavit. Some PSPs also provide curriculum.',
        noticeRequirement: 'The private school files the affidavit on behalf of enrolled families.',
        instructionRequirement: 'Follows the satellite program requirements.',
        teacherQualifications: 'Parents serve as tutors under the direction of the private school.'
      },
      {
        name: 'Public School Independent Study',
        description: 'Enroll in a public school independent study program or charter school.',
        noticeRequirement: 'Enrollment through the school district or charter school.',
        assessmentRequirement: 'Students participate in state testing as public school students.',
        teacherQualifications: 'Work with credentialed teachers from the program.'
      },
      {
        name: 'Private Tutor',
        description: 'Instruction by a private tutor who holds a California teaching credential.',
        instructionRequirement: 'At least 3 hours per day for 175 days per year.',
        teacherQualifications: 'Tutor must hold a valid California teaching credential.'
      }
    ],
    noticeRequirement: 'Private School Affidavit must be filed annually between October 1-15. PSP families file through their program.',
    subjects: ['English (including language arts)', 'Mathematics', 'Social Sciences', 'Science', 'Visual and Performing Arts', 'Health', 'Physical Education'],
    instructionRequirement: 'Private school option: no minimum hours. Private tutor: 3 hours per day for 175 days.',
    assessmentRequirement: 'No testing required for private school or PSP options.',
    recordkeepingRequirement: 'Maintain attendance records. Keep faculty and course of study records on file.',
    teacherQualifications: 'Private school: capable of teaching (no credential required). Private tutor: credential required.',
    submissionForReview: 'No submission of plans, progress reports, portfolios, or test results to a public official for review. The Private School Affidavit is a notice filing only.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'some', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'some', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'California Department of Education Homeschooling',
        url: 'https://www.cde.ca.gov/sp/ps/homeschool.asp',
        description: 'Official state education department homeschool page',
        primary: true
      },
      {
        title: 'California Education Code Section 33190',
        url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=33190&lawCode=EDC',
        description: 'Private school affidavit filed between October 1 and 15',
        supports: ['noticeRequirement', 'submissionForReview']
      },
      {
        title: 'California Education Code Section 48222',
        url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=48222&lawCode=EDC',
        description: 'Private school exemption: capable teachers, required branches of study, attendance register',
        supports: ['recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'California Education Code Section 51210',
        url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=51210&lawCode=EDC',
        description: 'Course of study for grades 1 to 6 (the required branches of study)',
        supports: ['subjects']
      },
      {
        title: 'California Education Code Section 48224',
        url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=48224&lawCode=EDC',
        description: 'Private tutor exemption: credential, 3 hours a day, 175 days',
        supports: ['instructionRequirement', 'teacherQualifications']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement']
  },
  {
    state: 'Colorado',
    slug: 'colorado',
    abbreviation: 'CO',
    summary: 'Colorado requires parents to submit a notice of intent to homeschool and to have students tested or evaluated at grades 3, 5, 7, 9, and 11. Families may instead enroll in an independent or parochial school that offers a home-based program, or have a licensed teacher instruct the child.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard homeschool option with notification and periodic assessment requirements.',
        noticeRequirement: 'Submit written notice of intent to the local school district 14 days before starting homeschool and annually thereafter.',
        subjects: ['Reading', 'Writing', 'Speaking', 'Mathematics', 'History', 'Civics', 'Literature', 'Science', 'U.S. Constitution'],
        instructionRequirement: 'At least 172 days of instruction per year, averaging 4 hours per day.',
        assessmentRequirement: 'Students must be tested or evaluated at grades 3, 5, 7, 9, and 11. Scores must be submitted to the school district.',
        recordkeepingRequirement: 'Keep permanent records, including attendance, test and evaluation results, and immunization records.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Independent or Parochial School (Umbrella)',
        description: 'The parent teaches at home, and the child is enrolled in an independent or parochial school, often called an umbrella school, that offers a home-based program. The child does not attend classes there; the school, not the home school statute, sets the requirements.',
        noticeRequirement: 'No notice of intent under the home school statute. The family enrolls with the school.',
        instructionRequirement: 'Set by the school.',
        assessmentRequirement: 'Set by the school; the home school testing schedule does not apply.',
        teacherQualifications: 'Set by the school.'
      },
      {
        name: 'Licensed Teacher',
        description: 'Instruction at home by a teacher licensed in Colorado.',
        teacherQualifications: 'The instructor must hold a Colorado teaching license.'
      }
    ],
    noticeRequirement: 'Submit written notice of intent 14 days before starting and annually thereafter.',
    subjects: ['Reading', 'Writing', 'Speaking', 'Mathematics', 'History', 'Civics', 'Literature', 'Science', 'U.S. Constitution'],
    instructionRequirement: 'At least 172 days per year, averaging 4 hours per day.',
    assessmentRequirement: 'Students must be tested or evaluated at grades 3, 5, 7, 9, and 11. Under the home-based education statute, results are submitted to the school district or to a Colorado independent or parochial school.',
    recordkeepingRequirement: 'Keep permanent records, including attendance, test and evaluation results, and immunization records.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Under the home-based education statute, test or evaluation results at grades 3, 5, 7, 9, and 11 must be submitted to the school district that received the notice of intent, or to a Colorado independent or parochial school (with the school name given to the district). Families enrolled in an independent or parochial umbrella school are not under that filing rule.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'some' },
    programApproval: 'none',
    additionalNotes: 'On December 9, 2026, the Colorado State Board of Education voted 8 to 1 to adopt permanent rules for state funded, part time homeschool enrichment programs, requiring school districts, charter schools, and Boards of Cooperative Educational Services (BOCES) to directly operate those programs rather than outsourcing operations to private groups (local education providers may still contract with private groups for individual classes). These rules apply to publicly funded part time enrichment programs, not to independent homeschool compliance requirements.',
    sources: [
      {
        title: 'Colorado Department of Education Homeschool Information',
        url: 'https://www.cde.state.co.us/choice/homeschool',
        description: 'Official state education department homeschool page',
        primary: true
      },
      {
        title: 'Colorado Department of Education Homeschool Frequently Asked Questions',
        url: 'https://ed.cde.state.co.us/choice/homeschool-faq',
        description: 'Official FAQ: notice, 172 days, subjects, records, and submitting test or evaluation results to the district or an independent or parochial school',
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Colorado Revised Statutes Title 22 (section 22-33-104.5)',
        url: 'https://leg.colorado.gov/sites/default/files/images/olls/crs2023-title-22.pdf',
        description: 'Home-based education statute, in the 2023 Title 22 printout (search for 22-33-104.5)',
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-28'
  },
  {
    state: 'Connecticut',
    slug: 'connecticut',
    abbreviation: 'CT',
    summary: 'Connecticut does not yet require notice before homeschooling. Instruction must cover the required subjects, with no testing or approval. Public Act 26-37 (2026) adds an in-person withdrawal form and a child welfare records check starting with the 2027-28 school year, and an annual form due October 1 starting with the 2028-29 school year. The low regulation label reflects the law now in effect, through the 2026-27 school year, and will be reviewed when the new rules take effect on July 1, 2027.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide instruction equivalent to public school education.',
        noticeRequirement: 'No notice is required for the 2026-27 school year. Starting with the 2027-28 school year, a parent withdrawing a child from public school must sign a withdrawal form in person at the district office, and the withdrawal takes effect only after a Department of Children and Families records check of every adult in the home. Starting with the 2028-29 school year, parents file a form with the district by October 1 each year stating how the child will be educated.',
        subjects: ['Reading', 'Writing', 'Spelling', 'English Grammar', 'Geography', 'Arithmetic', 'United States History', 'Citizenship (including a study of the town, state, and federal governments)'],
        instructionRequirement: 'Instruction must be "equivalent" to public school instruction. No minimum hours specified.',
        recordkeepingRequirement: 'No records required by statute. As best practice, the Department suggests an attendance log and a portfolio for each child.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice is required for the 2026-27 school year. Under Public Act 26-37, withdrawing a child from public school will require an in-person withdrawal form and a Department of Children and Families records check of every adult in the home (from the 2027-28 school year), and parents will file an annual form with the district by October 1 (from the 2028-29 school year).',
    subjects: ['Reading', 'Writing', 'Spelling', 'English Grammar', 'Geography', 'Arithmetic', 'United States History', 'Citizenship (including study of town, state, and federal governments)'],
    instructionRequirement: 'Instruction must be equivalent to public school instruction.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No records required by statute. As best practice, the Department suggests an attendance log and a portfolio for each child.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official under current law.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'Public Act 26-37 (House Bill 5468), signed May 26, 2026, renames home instruction "parent-managed learning." Its withdrawal and records check rules start with the school year beginning July 1, 2027, and the annual October 1 form starts with the school year beginning July 1, 2028. The subject list does not change. The State Department of Education page does not yet reflect the new law. This page keeps the low regulation label until the 2027-28 rules take effect.',
    sources: [
      {
        title: 'Connecticut State Department of Education Homeschooling in Connecticut',
        url: 'https://portal.ct.gov/sde/homeschooling/homeschooling-in-connecticut',
        description: 'Official homeschool page with the best practice notice and records guidance',
        primary: true,
        supports: ['noticeRequirement', 'recordkeepingRequirement']
      },
      {
        title: 'Connecticut General Statutes Section 10-184',
        url: 'https://www.cga.ct.gov/current/pub/chap_168.htm#sec_10-184',
        description: 'Duties of parents: required subjects and equivalent instruction',
        supports: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Connecticut Public Act 26-37 (Substitute House Bill 5468)',
        url: 'https://www.cga.ct.gov/2026/ACT/PA/PDF/2026PA-00037-R00HB-05468-PA.PDF',
        description: '2026 law: in-person withdrawal, records check, and annual October 1 form',
        supports: ['noticeRequirement']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Delaware',
    slug: 'delaware',
    abbreviation: 'DE',
    summary: 'Delaware treats homeschools as nonpublic schools. Single-family and multi-family homeschools report enrollment and attendance to the Delaware Department of Education each year.',
    legalOptions: [
      {
        name: 'Single-Family Homeschool',
        description: 'A parent or legal guardian educates their own child, mainly in their own residence.',
        noticeRequirement: 'Report enrollment and attendance to the Delaware Department of Education each year through the Nonpublic School System.'
      },
      {
        name: 'Multi-Family Homeschool',
        description: 'Parents educate children from more than one family; one person acts as liaison to the Department for enrollment and attendance reporting.',
        noticeRequirement: 'Report enrollment and attendance to the Delaware Department of Education each year through the Nonpublic School System.'
      },
      {
        name: 'Single-Family Homeschool Coordinated With the Local School District',
        description: 'A single-family homeschool coordinated with the local school district.'
      }
    ],
    noticeRequirement: 'Register the homeschool with the Delaware Department of Education and report enrollment and attendance each year through the Nonpublic School System.',
    subjects: ['No specific subjects listed in state law. The Department does not approve or monitor curriculum.'],
    instructionRequirement: 'Not confirmed on a linked official page.',
    assessmentRequirement: 'No standardized testing required for single-family or multi-family schools.',
    recordkeepingRequirement: 'Report enrollment and attendance each year. The Department recommends keeping an academic portfolio (grades, attendance, test scores).',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, portfolios, or assessments for review. Annual enrollment and attendance reporting is registration only.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Delaware Department of Education Homeschools and Private Schools',
        url: 'https://education.delaware.gov/families/k12/homeschools-and-private-schools/',
        description: 'Official page: homeschool types, annual enrollment and attendance reporting, curriculum, and records guidance; no portfolio or assessment filing for review',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Delaware Code Title 14 Section 2703A',
        url: 'https://delcode.delaware.gov/title14/c027/sc01/index.html',
        description: 'Homeschool definitions (single-family, multi-family, and district coordinated)',
        supports: ['noticeRequirement']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['instructionRequirement', 'assessmentRequirement', 'teacherQualifications']
  },
  {
    state: 'Florida',
    slug: 'florida',
    abbreviation: 'FL',
    summary: 'Florida offers two main homeschool options: registering with the local school superintendent or enrolling in a private school. Registered homeschoolers must provide annual evaluation of student progress.',
    legalOptions: [
      {
        name: 'Home Education Program',
        description: 'Register with the local school superintendent and provide annual evaluation.',
        noticeRequirement: 'File a notice of intent with the county superintendent within 30 days of beginning homeschool.',
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Annual evaluation required. Options include: standardized test, evaluation by certified teacher, evaluation by psychologist, or other agreed method.',
        recordkeepingRequirement: 'Maintain a portfolio of records and materials (logs, writing samples, worksheets, workbooks). Portfolio must be preserved for two years.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Homeschool Through a Private School (Umbrella School)',
        description: 'The parent teaches at home, and the child is enrolled in a private school, often called an umbrella school, that offers a home education program. The child does not attend classes there; the private school keeps attendance and records, and the family does not register with the district.',
        noticeRequirement: 'No separate notice to the state required.',
        assessmentRequirement: 'Follows the private school requirements.',
        teacherQualifications: 'Follows the private school requirements.'
      }
    ],
    noticeRequirement: 'File notice of intent with county superintendent within 30 days of beginning homeschool.',
    subjects: ['No specific subjects are listed in the home education statute.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Annual evaluation required through one of several approved methods.',
    recordkeepingRequirement: 'Maintain a portfolio of records for two years. Submit annual evaluation to superintendent.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Home education families must file a copy of the annual educational evaluation with the district school superintendent each year. The portfolio is kept at home and produced only if the superintendent requests inspection.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'required' },
    programApproval: 'none',
    additionalNotes: 'File notice of termination with superintendent when homeschool program ends.',
    sources: [
      {
        title: 'Florida Statutes Section 1002.41',
        url: 'http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=1000-1099/1002/Sections/1002.41.html',
        description: 'Home education programs: notice, portfolio, and annual evaluation',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Florida Department of Education Home Education',
        url: 'https://www.fldoe.org/schools/school-choice/home-edu/',
        description: 'Official home education page with district contacts'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Georgia',
    slug: 'georgia',
    abbreviation: 'GA',
    summary: 'Georgia requires homeschool parents to submit a declaration of intent and provide instruction in required subjects. Students must take a standardized test every three years starting at the end of third grade.',
    legalOptions: [
      {
        name: 'Home Study Program',
        description: 'Standard homeschool option with annual declaration and periodic testing.',
        noticeRequirement: 'Submit a Declaration of Intent to the local superintendent within 30 days of starting homeschool and by September 1 each year thereafter.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
        assessmentRequirement: 'Students must take a standardized test every three years starting at the end of third grade. Parents retain results.',
        recordkeepingRequirement: 'Keep standardized test scores, and write an annual progress assessment report for each student in each required subject.',
        teacherQualifications: 'Parents must have at least a high school diploma or General Educational Development (GED) diploma.'
      }
    ],
    noticeRequirement: 'Submit Declaration of Intent within 30 days of starting and by September 1 annually.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
    assessmentRequirement: 'Standardized test every three years starting at end of third grade. Parents retain results.',
    recordkeepingRequirement: 'Keep standardized test scores, and write an annual progress assessment report for each student in each required subject.',
    teacherQualifications: 'Parent must have a high school diploma or GED.',
    submissionForReview: 'Parents retain standardized test scores and write an annual progress assessment; state law does not require those materials to be submitted to a public official.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Georgia Department of Education Home School Overview',
        url: 'https://url.gadoe.org/intqf',
        description: 'Official guidance: Declaration of Intent, subjects, 180 days of 4.5 hours, testing (parents retain results), progress reports, and parent diploma',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Georgia Department of Education Home School Information',
        url: 'https://gadoe.org/parent-family-resources/home-school/',
        description: 'Official homeschool page and Declaration of Intent portal'
      },
      {
        title: 'Official Code of Georgia Annotated (free public access)',
        url: 'https://www.lexisnexis.com/hottopics/gacode',
        description: 'Free public access to the Georgia Code; homeschool law is Section 20-2-690'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Hawaii',
    slug: 'hawaii',
    abbreviation: 'HI',
    summary: 'Hawaii requires a notice of intent to the local school principal, a record of the planned curriculum, an annual progress report, and standardized tests in grades 3, 5, 8, and 10.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard homeschool program with notification and reporting requirements.',
        noticeRequirement: 'Submit Form 4140 (Exceptions to Compulsory Education) or a letter of intent to the principal of your local public school before starting. A new notice is needed only when you move or your child changes school level.',
        subjects: ['No specific subjects listed. The planned curriculum must record the subject areas covered.'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Submit an annual progress report. Standardized tests are required in grades 3, 5, 8, and 10; test scores may serve as the progress report for that year.',
        recordkeepingRequirement: 'Keep a record of the planned curriculum: start and end dates, hours of instruction per week, subjects, how mastery is measured, and materials used.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Submit Form 4140 (Exceptions to Compulsory Education) or a letter of intent to the principal of your local public school before starting. A new notice is needed only when you move or your child changes school level.',
    subjects: ['No specific subjects listed. The planned curriculum must record the subject areas covered.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Submit an annual progress report. Standardized tests are required in grades 3, 5, 8, and 10; test scores may serve as the progress report for that year.',
    recordkeepingRequirement: 'Keep a record of the planned curriculum: start and end dates, hours of instruction per week, subjects, how mastery is measured, and materials used.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Families must submit an annual progress report to the local public school principal. Standardized test scores in grades 3, 5, 8, and 10 may serve as that report for those years.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'required' },
    programApproval: 'none',
    sources: [
      {
        title: 'Hawaii State Department of Education Homeschool',
        url: 'https://hawaiipublicschools.org/enrolling-in-school/homeschool/',
        description: 'Official homeschool page: notice, curriculum record, progress reports, and tested grades',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'assessmentRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Hawaii Revised Statutes Section 302A-1132',
        url: 'https://www.capitol.hawaii.gov/hrscurrent/Vol05_Ch0261-0319/HRS0302A/HRS_0302A-1132.htm',
        description: 'Compulsory attendance and its exceptions'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['instructionRequirement', 'teacherQualifications']
  },
  {
    state: 'Idaho',
    slug: 'idaho',
    abbreviation: 'ID',
    summary: 'Idaho requires instruction in the subjects commonly and usually taught in public schools. There is no notice, reporting, state testing, or teaching license requirement.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide instruction comparable to public schools.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Subjects commonly and usually taught in the public schools of Idaho (not listed individually in the statute)'],
        instructionRequirement: 'No minimum hours or days for home instruction are set by statute.',
        recordkeepingRequirement: 'No state records requirement. The Department recommends keeping your own attendance and work records.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Subjects commonly and usually taught in the public schools of Idaho (not listed individually in the statute)'],
    instructionRequirement: 'No minimum hours or days for home instruction are set by statute.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state records requirement. The Department recommends keeping your own attendance and work records.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Idaho Department of Education Home School FAQ',
        url: 'https://www.sde.idaho.gov/wp-content/uploads/2025/06/Home-School-FAQ.pdf',
        description: 'Official FAQ: no reporting, no state testing, no teaching license, and records guidance',
        primary: true,
        supports: ['noticeRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
      },
      {
        title: 'Idaho Code Section 33-202',
        url: 'https://legislature.idaho.gov/statutesrules/idstat/Title33/T33CH2/SECT33-202/',
        description: 'Compulsory attendance: instruction in subjects commonly and usually taught in public schools',
        supports: ['subjects', 'submissionForReview']
      },
      {
        title: 'Idaho Department of Education Home School',
        url: 'https://www.sde.idaho.gov/about-us/departments/school-choice/home-school/',
        description: 'Official homeschool page'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['instructionRequirement']
  },
  {
    state: 'Illinois',
    slug: 'illinois',
    abbreviation: 'IL',
    summary: 'Illinois treats homeschools as private schools. There is no registration, notification, or approval required. Instruction must be provided in English in the branches of education taught in public schools.',
    legalOptions: [
      {
        name: 'Private School (Home School)',
        description: 'Homeschools are considered private schools in Illinois.',
        noticeRequirement: 'No notice is required. The State Board of Education recommends notifying your child\'s current school in writing when you withdraw.',
        subjects: ['Language Arts', 'Mathematics', 'Biological and Physical Science', 'Social Science', 'Fine Arts', 'Physical Development and Health'],
        instructionRequirement: 'Instruction must be in English and cover the required subjects. There is no required number or length of school days.',
        recordkeepingRequirement: 'No recordkeeping is required. The State Board strongly encourages keeping good records.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice is required. The State Board of Education recommends notifying your child\'s current school in writing when you withdraw.',
    subjects: ['Language Arts', 'Mathematics', 'Biological and Physical Science', 'Social Science', 'Fine Arts', 'Physical Development and Health'],
    instructionRequirement: 'Instruction must be in English and cover the required subjects. There is no required number or length of school days.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No recordkeeping is required. The State Board strongly encourages keeping good records.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Illinois State Board of Education Homeschooling Guide',
        url: 'https://www.isbe.net/Documents/Illinois-Homeschooling.pdf',
        description: 'Official guide: required subjects, school days, testing, records, and paperwork',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement']
      },
      {
        title: 'Illinois State Board of Education Homeschooling',
        url: 'https://www.isbe.net/Pages/Homeschool.aspx',
        description: 'Official homeschooling page'
      },
      {
        title: '105 ILCS 5/26-1',
        url: 'https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=010500050K26-1',
        description: 'Compulsory attendance exemption: branches of education taught in public schools, in English',
        supports: ['subjects', 'instructionRequirement', 'submissionForReview']
      },
      {
        title: '105 ILCS 5/27-1',
        url: 'https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=010500050K27-1',
        description: 'Areas of instruction in public schools, which the State Board cites for the subject list',
        supports: ['subjects']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['teacherQualifications']
  },
  {
    state: 'Indiana',
    slug: 'indiana',
    abbreviation: 'IN',
    summary: 'Indiana treats homeschools as private schools. Reporting enrollment is optional. Instruction must be in English and equivalent to public school instruction, and parents keep daily attendance records.',
    legalOptions: [
      {
        name: 'Non-Accredited Nonpublic School (Home School)',
        description: 'Homeschools operate as non-accredited nonpublic schools.',
        noticeRequirement: 'No notice is required. Families may optionally report enrollment to the Indiana Department of Education.',
        instructionRequirement: 'Instruction must be in English and equivalent to that given in public schools. The Department advises 180 days of instruction each academic year.',
        recordkeepingRequirement: 'Keep an accurate daily attendance record, provided on request of the Secretary of Education or the local superintendent.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice is required. Families may optionally report enrollment to the Indiana Department of Education.',
    subjects: ['No specific subjects mandated by statute for non-accredited nonpublic schools.'],
    instructionRequirement: 'Instruction must be in English and equivalent to that given in public schools. The Department advises 180 days of instruction each academic year.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'Keep an accurate daily attendance record, provided on request of the Secretary of Education or the local superintendent.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No routine submission of plans, reports, portfolios, or assessments. Attendance records are kept and provided on request.',
    requires: { noticeRequirement: 'none', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Indiana Department of Education Homeschool Information',
        url: 'https://www.in.gov/doe/students/homeschool-information/',
        description: 'Official page: optional enrollment reporting and English language instruction; no plan or assessment filing for review',
        primary: true,
        supports: ['noticeRequirement', 'instructionRequirement', 'submissionForReview']
      },
      {
        title: 'Indiana Department of Education Homeschool Frequently Asked Questions',
        url: 'https://drive.google.com/file/d/1B9uAu9is8KSmxfiIRyYu-lMSA4Z2hE9t/view',
        description: 'Official FAQ linked from the Department page: attendance records kept and provided on request, equivalent instruction, 180 days',
        supports: ['instructionRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Indiana Code Title 20',
        url: 'https://iga.in.gov/laws/2024/ic/titles/20#20-33-2-28',
        description: 'Indiana Code compulsory attendance chapter (Sections 20-33-2-20 and 20-33-2-28)'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['subjects', 'assessmentRequirement', 'teacherQualifications']
  },
  {
    state: 'Iowa',
    slug: 'iowa',
    abbreviation: 'IA',
    summary: 'Iowa offers Competent Private Instruction, with or without a licensed teacher, and Independent Private Instruction. Filing Form A and annual evaluations apply only to some options, and Independent Private Instruction must cover mathematics, reading and language arts, science, and social studies.',
    legalOptions: [
      {
        name: 'Competent Private Instruction, Option 1 (licensed teacher)',
        description: 'Instruction provided or supervised by an Iowa licensed practitioner, including a district homeschool assistance program.',
        noticeRequirement: 'File Form A (CPI Report) with the school district by September 1.',
        instructionRequirement: 'At least 148 days a year, with at least 37 days each quarter.',
        teacherQualifications: 'A licensed practitioner provides or supervises the instruction.'
      },
      {
        name: 'Competent Private Instruction, Option 2 (parent, no license)',
        description: 'Instruction by a parent, guardian, or custodian without a current Iowa teaching license.',
        noticeRequirement: 'No Form A is required unless you choose dual enrollment or optional reporting; then Form A is due September 1.',
        instructionRequirement: 'At least 148 days a year, with at least 37 days each quarter.',
        assessmentRequirement: 'An annual evaluation applies only with dual enrollment or optional reporting.',
        teacherQualifications: 'No license required.'
      },
      {
        name: 'Independent Private Instruction',
        description: 'Unaccredited private or religious-based instruction that is not a nonpublic school.',
        noticeRequirement: 'No routine filing. Provide a report (instructor, location, and students) only if the superintendent or the Department asks in writing.',
        subjects: ['Mathematics', 'Reading and Language Arts', 'Science', 'Social Studies'],
        assessmentRequirement: 'No assessment required.'
      }
    ],
    noticeRequirement: 'Depends on the option. Form A is due September 1 for Competent Private Instruction with a licensed teacher, or with dual enrollment or optional reporting. Other options file nothing routinely.',
    subjects: ['Mathematics', 'Reading and Language Arts', 'Science', 'Social Studies (required for Independent Private Instruction)'],
    instructionRequirement: 'Competent Private Instruction, Option 1 and Option 2: at least 148 days a year, with at least 37 days each quarter. Independent Private Instruction has no minimum days or hours set by state law.',
    assessmentRequirement: 'An annual evaluation applies only to Competent Private Instruction under Option 2 with dual enrollment or optional reporting.',
    recordkeepingRequirement: 'Not confirmed on a linked official page.',
    teacherQualifications: 'Option 1 uses a licensed practitioner. Option 2 and Independent Private Instruction require no license.',
    submissionForReview: 'Competent Private Instruction with dual enrollment or optional reporting files an annual assessment with the district. Independent Private Instruction and other paths that file nothing routinely do not submit plans or assessments for review.',
    requires: { noticeRequirement: 'some', subjects: 'some', instructionRequirement: 'some', assessmentRequirement: 'some', recordkeepingRequirement: 'none', teacherQualifications: 'some', submissionForReview: 'some' },
    programApproval: 'none',
    sources: [
      {
        title: 'Iowa Department of Education Homeschooling (Private Instruction)',
        url: 'https://educateiowa.gov/pk-12/educational-choice/homeschooling',
        description: 'Official page: private instruction options, Form A, 148 days, and Independent Private Instruction subjects',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Iowa Code Chapter 299A',
        url: 'https://www.legis.iowa.gov/docs/code/299A.pdf',
        description: 'Private instruction statute'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['recordkeepingRequirement']
  },
  {
    state: 'Kansas',
    slug: 'kansas',
    abbreviation: 'KS',
    summary: 'Kansas treats homeschools as nonaccredited private schools. Parents register the school name and address with the State Board of Education, courses must be taught by competent instructors, and instruction time must be substantially equivalent to public school.',
    legalOptions: [
      {
        name: 'Non-Accredited Private School',
        description: 'Homeschools operate as non-accredited private schools.',
        noticeRequirement: 'Register the school name and address with the State Board of Education.',
        instructionRequirement: 'Classes must be held for a period substantially equivalent to the public school term (public schools: 186 days of at least 6 hours, or 1,116 hours a year for grades 1 to 11).',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No state license required, but courses must be taught by competent instructors.'
      }
    ],
    noticeRequirement: 'Register school name and address with the State Board of Education.',
    subjects: ['No specific subjects mandated.'],
    instructionRequirement: 'Classes must be held for a period substantially equivalent to the public school term (public schools: 186 days of at least 6 hours, or 1,116 hours a year for grades 1 to 11).',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No state license required, but courses must be taught by competent instructors.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond registering the school name and address.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'required', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Kansas State Department of Education Nonaccredited Private Schools',
        url: 'https://www.ksde.gov/student-success/learning-alternatives/nonaccredited-private-schools',
        description: 'Official homeschool page: registration, competent instructors, hours of instruction, and curriculum',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Kansas Statutes Section 72-3120',
        url: 'https://www.ksrevisor.org/statutes/chapters/ch72/072_031_0020.html',
        description: 'Compulsory attendance: competent instructor and substantially equivalent period of time',
        supports: ['instructionRequirement', 'teacherQualifications']
      },
      {
        title: 'Kansas Statutes Section 72-4345',
        url: 'https://www.ksrevisor.org/statutes/chapters/ch72/072_043_0045.html',
        description: 'Definition of a nonaccredited private elementary or secondary school'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement', 'recordkeepingRequirement']
  },
  {
    state: 'Kentucky',
    slug: 'kentucky',
    abbreviation: 'KY',
    summary: 'Kentucky requires parents to notify the local superintendent every year, within the first two weeks of the school year, and to keep attendance records and scholarship reports. The Department recommends, but the law does not set, subjects and a school term for non-certified homeschools.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home school with minimal oversight.',
        noticeRequirement: 'Notify the local superintendent of your intent to homeschool within the first two weeks of the school year, or within two weeks of withdrawal, and again every year. Include each child\'s name, age, and address.',
        subjects: ['Reading, writing, spelling, grammar, history, mathematics, and civics (recommended by the Kentucky Department of Education; required by statute only for certified private schools)'],
        instructionRequirement: 'No minimum term for non-certified homeschools. The Department recommends at least 1,062 hours over at least 170 days.',
        recordkeepingRequirement: 'Keep attendance records and scholarship reports (courses completed and grades), open to inspection by the local Director of Pupil Personnel.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Notify the local superintendent of your intent to homeschool within the first two weeks of the school year, or within two weeks of withdrawal, and again every year. Include each child\'s name, age, and address.',
    subjects: ['Reading, writing, spelling, grammar, history, mathematics, and civics (recommended by the Kentucky Department of Education; required by statute only for certified private schools)'],
    instructionRequirement: 'No minimum term for non-certified homeschools. The Department recommends at least 1,062 hours over at least 170 days.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'Keep attendance records and scholarship reports (courses completed and grades), open to inspection by the local Director of Pupil Personnel.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, portfolios, or assessments for review. Attendance and scholarship reports are kept and open to inspection, not routinely filed for academic review.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Kentucky Department of Education Homeschool Information Packet',
        url: 'https://www.education.ky.gov/federal/Documents/Kentucky%20Homeschool%20Information%20Packet.pdf',
        description: 'Official packet: notification, school term, records kept for inspection (not routinely filed for academic review), and curriculum',
        primary: true,
        supports: ['noticeRequirement', 'instructionRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Kentucky Department of Education Nonpublic Information Packet',
        url: 'https://www.education.ky.gov/federal/Documents/Kentucky%20Nonpublic%20Information%20Packet.pdf',
        description: 'Lists reading, writing, spelling, grammar, history, mathematics, and civics, recommended for noncertified schools',
        supports: ['subjects']
      },
      {
        title: 'Kentucky Revised Statutes Section 158.080',
        url: 'https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=56395',
        description: 'Courses and school calendar for certified private and parochial schools'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement']
  },
  {
    state: 'Louisiana',
    slug: 'louisiana',
    abbreviation: 'LA',
    summary: 'Louisiana families usually homeschool through a BESE (Board of Elementary and Secondary Education) approved home study program, which needs an application within 15 days of starting and a renewal each year with evidence of progress, or through a nonpublic school not seeking state approval.',
    legalOptions: [
      {
        name: 'BESE Approved Home Study Program',
        description: 'A home study program approved each year by the Board of Elementary and Secondary Education (BESE).',
        noticeRequirement: 'Initial application within 15 days of starting; renewal by October 1 or within 12 months of approval.',
        instructionRequirement: 'At least 180 days in the school year.',
        assessmentRequirement: 'Renewal evidence: curriculum packet, standardized test scores, or a certified teacher statement.',
        teacherQualifications: 'No teaching certification required.'
      },
      {
        name: 'Nonpublic School Not Seeking State Approval',
        description: 'A home-based private school that does not seek state approval. The Department publishes separate guidelines for this option.'
      }
    ],
    noticeRequirement: 'Approved home study: submit an initial application to the Louisiana Department of Education no later than 15 days after starting, then a renewal by October 1 (or within 12 months of approval, whichever is later).',
    subjects: ['No list of subjects. Parents must use a sustained curriculum of quality at least equal to that offered by public schools at the same grade level.'],
    instructionRequirement: 'At least 180 days in the school year.',
    assessmentRequirement: 'No state testing required. Each renewal needs one form of evidence: a curriculum packet, standardized test scores, or a statement from a certified teacher.',
    recordkeepingRequirement: 'Keep enough of the year\'s work (subjects outline, materials list, work samples, or test scores) to provide the renewal documentation.',
    teacherQualifications: 'No teaching certification required; a parent or tutor may teach.',
    submissionForReview: 'Board of Elementary and Secondary Education (BESE) approved home study renewals require a curriculum packet, standardized test scores, or a certified teacher statement. The nonpublic school not seeking state approval path does not file that renewal evidence.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'required', assessmentRequirement: 'some', recordkeepingRequirement: 'some', teacherQualifications: 'none', submissionForReview: 'some' },
    programApproval: 'some',
    sources: [
      {
        title: 'Louisiana Department of Education BESE Approved Home Study Guidelines',
        url: 'https://doe.louisiana.gov/docs/default-source/nonpublic-schools/bese-approved-home-study-guidelines-and-instructions.pdf?sfvrsn=6ce0b233_5',
        description: 'Official guidelines: application deadlines, curriculum standard, 180 days, renewal evidence, and teaching',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Louisiana Department of Education Home Study',
        url: 'https://www.louisianabelieves.com/schools/home-study',
        description: 'Official home study page with both options'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Maine',
    slug: 'maine',
    abbreviation: 'ME',
    summary: 'Maine requires parents to notify the local school superintendent annually and provide instruction in required subjects. Parents must provide annual assessment through one of several approved methods.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Standard home instruction option with notification and assessment requirements.',
        noticeRequirement: 'File a written notice of intent with the local school officials and the Commissioner of Education within 10 calendar days of starting. Each following year, file a letter of intent to continue by September 1 with a copy of an annual assessment.',
        subjects: ['English and Language Arts', 'Math', 'Science and Technology', 'Social Studies', 'Physical Education', 'Health Education', 'Library Skills', 'Fine Arts', 'Maine Studies (in one grade from grades 6-12)'],
        instructionRequirement: 'At least 175 days per year.',
        assessmentRequirement: 'An annual assessment of academic progress, using one of the forms listed in the statute (such as a standardized achievement test), filed with the September 1 letter.',
        recordkeepingRequirement: 'Keep the information you file until the home instruction program ends, and make it available to the Commissioner on request.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Approved Equivalent Instruction Program',
        description: 'Enroll in an approved equivalent instruction program.',
        noticeRequirement: 'Program provides notification on behalf of families.',
        assessmentRequirement: 'Follows program requirements.',
        teacherQualifications: 'Follows program requirements.'
      }
    ],
    noticeRequirement: 'File a written notice of intent with the local school officials and the Commissioner of Education within 10 calendar days of starting. Each following year, file a letter of intent to continue by September 1 with a copy of an annual assessment.',
    subjects: ['English and Language Arts', 'Math', 'Science and Technology', 'Social Studies', 'Physical Education', 'Health', 'Library Skills', 'Fine Arts', 'Maine Studies (grades 6-12)'],
    instructionRequirement: 'At least 175 days per year.',
    assessmentRequirement: 'An annual assessment of academic progress, using one of the forms listed in the statute (such as a standardized achievement test), filed with the September 1 letter.',
    recordkeepingRequirement: 'Keep the information you file until the home instruction program ends, and make it available to the Commissioner on request.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Each subsequent year, the letter of intent filed with local school officials and the Commissioner of Education must enclose one of the statute\'s forms of annual assessment of academic progress.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'required' },
    programApproval: 'none',
    sources: [
      {
        title: 'Maine Revised Statutes Title 20-A Section 5001-A',
        url: 'https://legislature.maine.gov/statutes/20-A/title20-Asec5001-A.html',
        description: 'Home instruction law: notice, 175 days, subjects, annual assessment, and records',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Maine Department of Education Home Instruction',
        url: 'https://www.maine.gov/doe/schools/schoolops/homeinstruction',
        description: 'Official home instruction page and forms'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Maryland',
    slug: 'maryland',
    abbreviation: 'MD',
    summary: 'Maryland requires parents to notify the local superintendent at least 15 days before starting home instruction and to teach eight subject areas. Families either keep a portfolio that the local school system may review up to three times a year, or homeschool under an umbrella school (a church school or state-approved nonpublic school that oversees the family\'s home instruction).',
    legalOptions: [
      {
        name: 'Home Instruction (Portfolio Review)',
        description: 'Parents teach at home and the local school system reviews a portfolio of the child\'s work.',
        noticeRequirement: 'Sign the state home instruction form and submit it to the local superintendent at least 15 days before starting. Verify that home instruction is continuing each year before the school year begins.',
        subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Art', 'Music', 'Health', 'Physical Education'],
        instructionRequirement: 'Regular, thorough instruction on a regular basis during the school year, long enough to carry out the program. No minimum hours or days are set.',
        assessmentRequirement: 'The local school system reviews the portfolio at the end of each semester at a mutually agreeable time and place, with no more than three reviews per school year. Standardized testing is optional on request.',
        recordkeepingRequirement: 'Maintain a portfolio of instructional materials, reading materials, and samples of the child\'s work, such as writing, worksheets, workbooks, creative materials, and tests.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Homeschool Under an Umbrella School (Church or Approved Nonpublic School)',
        description: 'The parent teaches at home under the supervision of an umbrella school: a school operated by a bona fide church organization or a nonpublic school approved by the State Board of Education (COMAR 13A.10.01.05). The child does not attend classes there; the umbrella school reviews the family\'s work instead of the local school system.',
        noticeRequirement: 'Submit the state home instruction form to the local superintendent at least 15 days before starting. The supervising school reports enrollment to the superintendent each year.',
        assessmentRequirement: 'No local school system portfolio review. The supervising school provides materials and parent conferences, or an assigned teacher who marks papers and grades tests.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Notify the local superintendent at least 15 days before starting, then verify continuation each year before the school year begins.',
    subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Art', 'Music', 'Health', 'Physical Education'],
    instructionRequirement: 'Regular, thorough instruction during the school year. No minimum hours or days are set.',
    assessmentRequirement: 'Portfolio review by the local school system, usually at the end of each semester and no more than three times per school year, unless supervised by a church school or approved nonpublic school.',
    recordkeepingRequirement: 'Maintain a portfolio of instructional materials and work samples.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Under the local school system path, the portfolio is reviewed by the local school system each semester (no more than three reviews a year). Families supervised by a church school or approved nonpublic school are not under that local portfolio review.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'some' },
    programApproval: 'none',
    sources: [
      {
        title: 'Code of Maryland Regulations (COMAR) 13A.10.01.01 Home Instruction Program',
        url: 'https://regs.maryland.gov/us/md/exec/comar/13A.10.01.01',
        description: 'Home instruction regulation: notice, subjects, regular and thorough instruction, and portfolio review',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Code of Maryland Regulations (COMAR) 13A.10.01.05 Home Instruction Under Supervision',
        url: 'https://regs.maryland.gov/us/md/exec/comar/13A.10.01.05',
        description: 'Home instruction supervised by a church school or approved nonpublic school',
        supports: ['noticeRequirement', 'assessmentRequirement', 'submissionForReview']
      },
      {
        title: 'Maryland State Department of Education Homeschooling',
        url: 'https://msde.maryland.gov/academics-0/home-instruction',
        description: 'Official home instruction page and forms'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Massachusetts',
    slug: 'massachusetts',
    abbreviation: 'MA',
    summary: 'Massachusetts requires parents to obtain approval from the local school committee or superintendent before beginning homeschool. Parents must submit an education plan and provide for periodic evaluation.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Home education program approved by the local school committee or superintendent.',
        noticeRequirement: 'Notify the school district (preferably in writing) and get the district\'s advance approval of a home schooling plan before starting. Notification alone does not authorize home schooling.',
        subjects: ['Orthography (spelling)', 'Reading', 'Writing', 'English Language and Grammar', 'Geography', 'Arithmetic', 'Drawing', 'Music', 'History and Constitution of the United States', 'Duties of Citizenship', 'Health Education', 'Physical Education', 'Good Behavior'],
        instructionRequirement: 'Instruction in all required studies must equal, in thoroughness and efficiency and in the progress made, that of the local public schools. Districts may consider the length and frequency of instruction.',
        assessmentRequirement: 'The district reviews the plan, including its method of evaluation; evaluation terms are set by each district\'s approval.',
        recordkeepingRequirement: 'Not confirmed on a linked official page; set by each district\'s approval terms.',
        teacherQualifications: 'Districts may consider the competency of the parent when approving the plan.'
      }
    ],
    noticeRequirement: 'Notify the school district (preferably in writing) and get the district\'s advance approval of a home schooling plan before starting. Notification alone does not authorize home schooling.',
    subjects: ['Orthography (spelling)', 'Reading', 'Writing', 'English Language and Grammar', 'Geography', 'Arithmetic', 'Drawing', 'Music', 'History and Constitution of the United States', 'Duties of Citizenship', 'Health Education', 'Physical Education', 'Good Behavior'],
    instructionRequirement: 'Instruction in all required studies must equal, in thoroughness and efficiency and in the progress made, that of the local public schools. Districts may consider the length and frequency of instruction.',
    assessmentRequirement: 'The district reviews the plan, including its method of evaluation; evaluation terms are set by each district\'s approval.',
    recordkeepingRequirement: 'Not confirmed on a linked official page; set by each district\'s approval terms.',
    teacherQualifications: 'Districts may consider the competency of the parent when approving the plan.',
    submissionForReview: 'The family must submit a home schooling plan for advance approval by the superintendent or school committee. Evaluation terms are set in that approval.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'required' },
    programApproval: 'required',
    additionalNotes: 'Massachusetts requires advance approval by the local school district. Requirements vary by district per the Charles case ruling. Contact local superintendent for specific requirements.',
    sources: [
      {
        title: 'Massachusetts Department of Elementary and Secondary Education Home Schooling',
        url: 'https://www.doe.mass.edu/homeschool/',
        description: 'Official page: advance district approval, the thoroughness standard, and what districts consider',
        primary: true,
        supports: ['noticeRequirement', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Massachusetts General Laws Chapter 76 Section 1',
        url: 'https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXII/Chapter76/Section1',
        description: 'Compulsory attendance: instruction approved in advance by the superintendent or school committee',
        supports: ['noticeRequirement', 'instructionRequirement']
      },
      {
        title: 'Massachusetts General Laws Chapter 71 Section 1',
        url: 'https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXII/Chapter71/Section1',
        description: 'Subjects required in public schools, which home instruction must cover',
        supports: ['subjects']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['recordkeepingRequirement']
  },
  {
    state: 'Michigan',
    slug: 'michigan',
    abbreviation: 'MI',
    summary: 'Michigan allows homeschooling without registration or notification to the state. Parents must provide instruction in required subjects, but there are no testing, approval, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Education (exemption f)',
        description: 'A parent or legal guardian educates the child at home in an organized educational program.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Reading', 'Spelling', 'Mathematics', 'Science', 'History', 'Civics', 'Literature', 'Writing', 'English Grammar'],
        teacherQualifications: 'Must be the parent or legal guardian.'
      },
      {
        name: 'Nonpublic School',
        description: 'A home school operating as a state approved nonpublic school, which must teach subjects comparable to those taught in the local public schools.',
        subjects: ['Subjects comparable to those taught in the public schools of the district']
      }
    ],
    noticeRequirement: 'No notice is required for a home school under exemption (f); the family does not report to the Michigan Department of Education.',
    subjects: ['Reading', 'Spelling', 'Mathematics', 'Science', 'History', 'Civics', 'Literature', 'Writing', 'English Grammar'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No minimum qualifications, except that the teacher must be the child\'s parent or legal guardian.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official for the home education exemption.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Michigan Department of Education Home School Exemption (f)',
        url: 'https://www.michigan.gov/mde/services/flexible-learning/options/nonpub-home/home-school-information/exemption-f-home-school',
        description: 'Official page: required subjects, no reporting, and teacher rule for exemption (f)',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'teacherQualifications']
      },
      {
        title: 'Michigan Compiled Laws Section 380.1561',
        url: 'https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-380-1561',
        description: 'Compulsory attendance and its exemptions, including home education',
        supports: ['subjects', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement']
  },
  {
    state: 'Minnesota',
    slug: 'minnesota',
    abbreviation: 'MN',
    summary: 'Minnesota requires an initial report to the superintendent and a letter of intent by October 1 each year, instruction in required subjects, and an annual standardized test for every child. Instructors must meet one of five qualification options.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard home school option with reporting and testing requirements.',
        noticeRequirement: 'Report to the superintendent by October 1 of the first school year after age 7 (or within 15 days of withdrawing from public school or moving), with each child\'s name, birth date, and address, the tests to be used, each instructor\'s name, and evidence of instructor qualification. Then file a letter of intent to continue by October 1 each year.',
        subjects: ['Reading and Writing', 'Literature', 'Fine Arts', 'Mathematics', 'Science', 'History', 'Geography', 'Economics', 'Government and Citizenship', 'Health', 'Physical Education'],
        instructionRequirement: 'No minimum hours or days specified by state law.',
        assessmentRequirement: 'Every child ages 7 through 16 must take a nationally norm-referenced standardized achievement test each year, agreed with the superintendent.',
        recordkeepingRequirement: 'Keep documentation that the required subjects are taught and that the annual test was given, including class schedules, copies of instructional materials, and descriptions of how achievement is assessed. Provide test scores if the child enrolls full time in public school.',
        teacherQualifications: 'Each instructor must meet one of five requirements: a Minnesota teaching license, supervision by a licensed teacher, an accredited or recognized school, a bachelor\'s degree, or being the parent of a child who is assessed each year.'
      }
    ],
    noticeRequirement: 'Report to the superintendent by October 1 of the first school year after age 7 (or within 15 days of withdrawing from public school or moving), with each child\'s name, birth date, and address, the tests to be used, each instructor\'s name, and evidence of instructor qualification. Then file a letter of intent to continue by October 1 each year.',
    subjects: ['Reading and Writing', 'Literature', 'Fine Arts', 'Mathematics', 'Science', 'History', 'Geography', 'Economics', 'Government and Citizenship', 'Health', 'Physical Education'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Every child ages 7 through 16 must take a nationally norm-referenced standardized achievement test each year, agreed with the superintendent.',
    recordkeepingRequirement: 'Keep documentation that the required subjects are taught and that the annual test was given, including class schedules, copies of instructional materials, and descriptions of how achievement is assessed. Provide test scores if the child enrolls full time in public school.',
    teacherQualifications: 'Each instructor must meet one of five requirements: a Minnesota teaching license, supervision by a licensed teacher, an accredited or recognized school, a bachelor\'s degree, or being the parent of a child who is assessed each year.',
    submissionForReview: 'Parents must agree with the superintendent on the annual nationally norm-referenced test and keep documentation that the test was given. Test scores are maintained by the family and provided on transfer or when a compulsory-attendance case begins, not filed each year for routine review.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Minnesota Statutes Section 120A.22',
        url: 'https://www.revisor.mn.gov/statutes/cite/120A.22',
        description: 'Compulsory instruction: subjects, instructor requirements, and annual assessment',
        primary: true,
        supports: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Minnesota Statutes Section 120A.24',
        url: 'https://www.revisor.mn.gov/statutes/cite/120A.24',
        description: 'Reports to the superintendent: initial report and annual letter of intent',
        supports: ['noticeRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Minnesota Department of Education Homeschool',
        url: 'https://education.mn.gov/MDE/fam/nphs/index.htm',
        description: 'Official nonpublic and home school page'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Mississippi',
    slug: 'mississippi',
    abbreviation: 'MS',
    summary: 'Mississippi requires parents to return a Certificate of Enrollment to the local school attendance officer each year.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction with minimal state oversight.',
        noticeRequirement: 'Return a Certificate of Enrollment to the local school attendance officer every year on or before August 15.',
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No records are required. The Department advises keeping a copy of the enrollment form.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Return a Certificate of Enrollment to the local school attendance officer every year on or before August 15. Senate Bill 2103 (2026) (Chapter 477) moved the statutory deadline from September 15 to August 15, and State Board Rule 30.7 matches that date.',
    subjects: ['No specific subjects mandated by statute.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No records are required. The Department advises keeping a copy of the enrollment form.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond the annual Certificate of Enrollment.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Mississippi Department of Education Home School',
        url: 'https://mdek12.org/ocsa/home-school/',
        description: 'Official page: yearly enrollment form due August 15, and recommendations; no plan or assessment filing for review',
        primary: true,
        supports: ['noticeRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Mississippi State Board of Education Rule 30.7 Home School Guidelines',
        url: 'https://mdek12.org/wp-content/uploads/sites/29/2026/10/Rule-30.7-Final-10.19.26.pdf',
        description: 'Board rule: certificate of enrollment contents and August 15 deadline',
        supports: ['noticeRequirement']
      },
      {
        title: 'Mississippi Code Section 37-13-91 (PDF posted by the Department)',
        url: 'https://mdek12.org/sites/default/files/documents/OAE/OCSA/Docs/home-school---ms-code-37-13-91%20(1).pdf',
        description: 'Department-posted statute PDF; may still show the pre-2026 September 15 deadline, which Senate Bill 2103 changed to August 15'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications']
  },
  {
    state: 'Missouri',
    slug: 'missouri',
    abbreviation: 'MO',
    summary: 'Missouri requires 1,000 hours of instruction a year, including 600 hours in core subjects, and records such as a plan book, work samples, and evaluations of progress.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home school with minimal state oversight.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'At least 1,000 hours of instruction a year, with at least 600 hours in reading, language arts, mathematics, social studies, and science (or related academic courses). At least 400 of those 600 hours must be at the regular home school location.',
        recordkeepingRequirement: 'Keep a plan book, diary, or other written record of subjects taught and activities; a portfolio of work samples; and a record of evaluations of academic progress (or equivalent evidence). These requirements do not apply to students 16 or older.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: 'At least 1,000 hours of instruction a year, with at least 600 hours in reading, language arts, mathematics, social studies, and science (or related academic courses). At least 400 of those 600 hours must be at the regular home school location.',
    assessmentRequirement: 'No testing required.',
    recordkeepingRequirement: 'Keep a plan book, diary, or other written record of subjects taught and activities; a portfolio of work samples; and a record of evaluations of academic progress (or equivalent evidence). These requirements do not apply to students 16 or older.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Parents keep a plan book, portfolio, and progress evaluations at home. No routine submission to a public official for review.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Missouri Revised Statutes Section 167.012',
        url: 'https://revisor.mo.gov/main/OneSection.aspx?section=167.012',
        description: 'Home school definition, 1,000 hours, subjects, and records',
        primary: true,
        supports: ['subjects', 'instructionRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Missouri Revised Statutes Section 167.031',
        url: 'https://revisor.mo.gov/main/OneSection.aspx?section=167.031',
        description: 'Compulsory attendance law'
      },
      {
        title: 'Missouri Department of Elementary and Secondary Education Homeschooling',
        url: 'https://dese.mo.gov/transcripts-diplomas/homeschooling',
        description: 'Official homeschooling page'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['noticeRequirement', 'assessmentRequirement', 'teacherQualifications']
  },
  {
    state: 'Montana',
    slug: 'montana',
    abbreviation: 'MT',
    summary: 'Montana requires a yearly notice to the county superintendent, attendance records, the minimum instruction hours set for public schools, and an organized course of study in the subjects required of public schools.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents provide home instruction with annual notification.',
        noticeRequirement: 'Notify the county superintendent of schools each school fiscal year that your child attends the home school.',
        instructionRequirement: 'At least the minimum aggregate hours of pupil instruction set for public schools (Sections 20-1-301 and 20-1-302).',
        recordkeepingRequirement: 'Keep pupil attendance records and make them available to the county superintendent on request.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Notify the county superintendent of schools each school fiscal year that your child attends the home school.',
    subjects: ['The subjects required of public schools as a basic instructional program (Section 20-7-111)'],
    instructionRequirement: 'At least the minimum aggregate hours of pupil instruction set for public schools (Sections 20-1-301 and 20-1-302).',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'Keep pupil attendance records and make them available to the county superintendent on request.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, portfolios, or assessments for review. Attendance records are kept and made available to the county superintendent on request.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Montana Code Annotated Section 20-5-109',
        url: 'https://mca.legmt.gov/bills/mca/title_0200/chapter_0050/part_0010/section_0090/0200-0050-0010-0090.html',
        description: 'Home school requirements: notice, attendance records, instruction hours, and course of study',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Montana Code Annotated Section 20-5-111',
        url: 'https://mca.legmt.gov/bills/mca/title_0200/chapter_0050/part_0010/section_0110/0200-0050-0010-0110.html',
        description: 'Parent responsibilities: curriculum, time, method, and evaluation',
        supports: ['assessmentRequirement', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['teacherQualifications']
  },
  {
    state: 'Nebraska',
    slug: 'nebraska',
    abbreviation: 'NE',
    summary: 'Nebraska requires parents to file a Statement of Election and Assurances with the Nebraska Department of Education by July 15 each year to operate an exempt (home) school. There is no testing, curriculum approval, or teaching certificate requirement, but people who teach or monitor instruction must not have certain felony convictions.',
    legalOptions: [
      {
        name: 'Exempt School (Home School)',
        description: 'Parents operate a home school as an exempt school, which Nebraska treats as a private school that is not state approved or accredited.',
        noticeRequirement: 'File the Statement of Election and Assurances with the Nebraska Department of Education, online or by mail, by July 15 each year. Families who move to Nebraska or leave an approved or accredited school after July 15 file when they begin (Rule 13). During an active child abuse or neglect investigation of a parent, guardian, or educational decision maker, a new exempt school election is invalid for 14 days after the Department of Health and Human Services notice, or until further notice from that Department (section 28-711.01).',
        subjects: ['Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Health'],
        instructionRequirement: 'At least 1,032 hours per year for elementary grades (K to 8) and 1,080 hours per year for secondary grades (9 to 12). Hours may be prorated for a mid-year start.',
        recordkeepingRequirement: 'No state-mandated recordkeeping. The Department advises keeping attendance records and a transcript, and immunization records or an exemption should be kept on file.',
        teacherQualifications: 'No teaching certificate or diploma required. Since July 18, 2026, people providing or monitoring instruction must not have been convicted of certain felony offenses listed in section 79-1601.'
      }
    ],
    noticeRequirement: 'File the Statement of Election and Assurances with the Nebraska Department of Education by July 15 each year. During an active child abuse or neglect investigation of a parent, guardian, or educational decision maker, section 28-711.01 bars transfer or disenrollment for 14 days after notice (or until further Department of Health and Human Services notice), and any new exempt school election filed in that period is invalid.',
    subjects: ['Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Health'],
    instructionRequirement: '1,032 hours per year for elementary grades (K to 8); 1,080 hours per year for secondary grades (9 to 12).',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping. Keeping attendance, transcript, and immunization records is advised.',
    teacherQualifications: 'No teaching certificate or diploma required. Instructors must not have certain felony convictions (section 79-1601, effective July 18, 2026).',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond the annual Statement of Election and Assurances.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'The Department of Education no longer collects curriculum information (LB 1027, 2024). Rule 13 governing exempt schools took effect June 28, 2026. Legislative Bill 937 (2026) added the instructor felony bar in section 79-1601 and the 14 day investigation hold in section 28-711.01, both effective July 18, 2026.',
    sources: [
      {
        title: 'Nebraska Department of Education Exempt School (Home School) Program',
        url: 'https://www.education.ne.gov/fos/exempt-schools/',
        description: 'Official exempt school page and forms, including the July 2026 statute notes',
        primary: true,
        supports: ['noticeRequirement', 'submissionForReview']
      },
      {
        title: 'Nebraska Department of Education Exempt School Frequently Asked Questions',
        url: 'https://www.education.ne.gov/wp-content/uploads/2026/06/2627ESP_FAQs.pdf',
        description: 'Official FAQ: July 15 deadline, hours, subjects, testing, and records',
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement']
      },
      {
        title: 'Nebraska Revised Statute 79-1601',
        url: 'https://nebraskalegislature.gov/laws/statutes.php?statute=79-1601',
        description: 'Exempt school statute: basic skills in language arts, mathematics, science, social studies, and health',
        supports: ['subjects', 'noticeRequirement', 'instructionRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Nebraska Revised Statute 28-711.01',
        url: 'https://nebraskalegislature.gov/laws/statutes.php?statute=28-711.01',
        description: 'During an active abuse or neglect investigation, transfer or disenrollment is barred for 14 days and a new exempt school election is invalid',
        supports: ['noticeRequirement']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Nevada',
    slug: 'nevada',
    abbreviation: 'NV',
    summary: 'Nevada requires a notice of intent to the local superintendent that includes an educational plan in English language arts, mathematics, science, and social studies.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard home school option with notification requirements.',
        noticeRequirement: 'File a notice of intent to homeschool with the local superintendent before starting, or within 10 days of formally withdrawing from public school, or within 30 days of moving to Nevada. The notice includes an educational plan.',
        subjects: ['English Language Arts', 'Mathematics', 'Science', 'Social Studies (including History, Geography, Economics, and Government)'],
        instructionRequirement: 'No minimum days or hours in the homeschool law. Subjects are taught as appropriate for the child\'s age and skill, and each subject need not be taught every year.',
        recordkeepingRequirement: 'No records are required beyond the educational plan, which the parent must be ready to present to a court if required.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File a notice of intent to homeschool with the local superintendent before starting, or within 10 days of formally withdrawing from public school, or within 30 days of moving to Nevada. The notice includes an educational plan.',
    subjects: ['English Language Arts', 'Mathematics', 'Science', 'Social Studies (including History, Geography, Economics, and Government)'],
    instructionRequirement: 'No minimum days or hours in the homeschool law. Subjects are taught as appropriate for the child\'s age and skill, and each subject need not be taught every year.',
    assessmentRequirement: 'No standardized testing required.',
    recordkeepingRequirement: 'No records are required beyond the educational plan, which the parent must be ready to present to a court if required.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'The notice of intent includes an educational plan that the parent must be ready to present to a court if required. That plan is not submitted for routine official review, and there is no progress or score filing.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Nevada Revised Statutes Chapter 388D',
        url: 'https://www.leg.state.nv.us/nrs/NRS-388D.html',
        description: 'Homeschool law: notice of intent (388D.020) and educational plan subjects (388D.050)',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Nevada Department of Education Homeschool Information',
        url: 'https://doe.nv.gov/family/homeschool/',
        description: 'Official homeschool page'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement', 'teacherQualifications']
  },
  {
    state: 'New Hampshire',
    slug: 'new-hampshire',
    abbreviation: 'NH',
    summary: 'Since July 1, 2026, New Hampshire no longer requires a general home education notice, subjects, records, or annual evaluations. A declaration is required only when withdrawing a child from public school or to use public school courses and programs.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Parents direct their child\'s education at home under RSA 193-A.',
        noticeRequirement: 'No notice is required to start a home education program. A declaration of home education is required only when withdrawing from a public school or to access public school courses and programs (New Hampshire Revised Statutes Annotated (RSA) 193-A:3).',
        subjects: ['No specific subjects required by state law.'],
        instructionRequirement: 'No minimum hours or days. Dates and hours do not need to match the district calendar.',
        assessmentRequirement: 'No evaluation or testing required.',
        recordkeepingRequirement: 'No records required.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice is required to start a home education program. A declaration is required only when withdrawing a child from public school or to access public school courses and programs.',
    subjects: ['No specific subjects required by state law.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No evaluation or testing required (annual evaluation repealed July 1, 2026).',
    recordkeepingRequirement: 'No records required.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments. Annual evaluation requirements were repealed effective July 1, 2026.',
    requires: { noticeRequirement: 'none', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'House Bill 1268 (2026), also called the Home Education Freedom Act and chaptered as 2026 New Hampshire Laws chapter 297, was signed on July 10, 2026, and its home education provisions took effect on July 1, 2026. It repealed the earlier general notice, subject, record, and annual evaluation requirements. Parents may file an optional certificate of completion with the Department of Education.',
    sources: [
      {
        title: 'New Hampshire Revised Statutes Annotated (RSA) Chapter 193-A',
        url: 'https://www.gc.nh.gov/rsa/html/XV/193-A/193-A-mrg.htm',
        description: 'Current home education law, as amended effective July 1, 2026: optional declaration and no required subjects, records, or evaluations',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'New Hampshire House Bill 1268, chaptered as 2026 New Hampshire Laws chapter 297',
        url: 'https://gc.nh.gov/bill_status/legacy/bs2016/billText.aspx?id=1715&sy=2026&txtFormat=html',
        description: 'Home Education Freedom Act: signed July 10, 2026, with home education provisions effective July 1, 2026',
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'New Hampshire Department of Education Home Education',
        url: 'https://www.education.nh.gov/who-we-are/division-of-education-and-analytic-resources/bureau-educational-opportunities/home-education',
        description: 'Official home education page explaining that commencement and termination notices are no longer required'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'New Jersey',
    slug: 'new-jersey',
    abbreviation: 'NJ',
    summary: 'New Jersey does not require parents to notify the state before homeschooling. Instruction must be equivalent to public school education, but there are no testing, curriculum approval, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide instruction equivalent to public school education.',
        noticeRequirement: 'No notice is required. The New Jersey Department of Education encourages parents to notify the local board of education.',
        subjects: ['Equivalent instruction to public schools. No specific subjects enumerated.'],
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No teaching certification required.'
      }
    ],
    noticeRequirement: 'No notice is required. The New Jersey Department of Education encourages parents to notify the local board of education.',
    subjects: ['Instruction must be "equivalent" to public school education (not specifically enumerated)'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No state or district standardized test is required, and the local board does not review the program.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No teaching certification required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments. The local board does not review the program.',
    requires: { noticeRequirement: 'none', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'Pending legislation: On December 17, 2026, New Jersey Senate Bill 5013 (S5013, Assembly counterpart A5965), sponsored by Sen. John Burzichelli, passed the Senate by a recorded roll call of 23 to 14 (with 3 not voting) and was referred to the Assembly Education Committee. If enacted, S5013 would require parents of children not attending public school to file an annual withdrawal form and wellness evaluation form (physical examination within 30 days) with their resident school district. This bill is not yet law, and the requirements above reflect current New Jersey law.',
    sources: [
      {
        title: 'New Jersey Department of Education Homeschooling Questions and Answers',
        url: 'https://www.nj.gov/education/safety/nontraditional/faq_homeschool.shtml',
        description: 'Official Q and A: equivalent instruction (quoting N.J.S.A. 18A:38-25), notice, curriculum, testing, and teachers',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-28',
    unverifiedItems: ['recordkeepingRequirement']
  },
  {
    state: 'New Mexico',
    slug: 'new-mexico',
    abbreviation: 'NM',
    summary: 'New Mexico requires parents to register a home school with the Public Education Department within 30 days of starting and by August 1 each year after. Instruction must cover five core subjects and be given by someone with at least a high school diploma or equivalent. There is no testing requirement.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home study program with minimal state oversight.',
        noticeRequirement: 'Register with the New Mexico Public Education Department, online or with the paper form, within 30 days of establishing the home school, then renew by August 1 each following year.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'No minimum days or hours are set in the home school statute.',
        recordkeepingRequirement: 'Maintain each student\'s immunization records or a waiver.',
        teacherQualifications: 'The person providing instruction must have at least a high school diploma or its equivalent.'
      }
    ],
    noticeRequirement: 'Register with the Public Education Department within 30 days of establishing the home school and by August 1 each year after.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: 'No minimum days or hours specified for home schools.',
    assessmentRequirement: 'No standardized testing required.',
    recordkeepingRequirement: 'Maintain immunization records or a waiver for each student.',
    teacherQualifications: 'High school diploma or equivalent required for the instructor.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond annual registration with the Public Education Department.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'New Mexico Public Education Department Home Schooling',
        url: 'https://web.ped.nm.gov/bureaus/options-for-parents-and-families/home-schooling/',
        description: 'Official page quoting Sections 22-1-2 and 22-1-2.1: notification, subjects, immunization records, and instructor diploma',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'New Mexico Statutes Sections 22-1-2 and 22-1-2.1',
        url: 'https://nmonesource.com/nmos/nmsa/en/item/4368/index.do#!fragment/zoupio-_Toc140503526/BQCwhgziBcwMYgK4DsDWszIQewE4BUBTADwBdoAvbRABwEtsBaAfX2zgEYAWABgFYATABoA2YQEoANMmylCEAIqJCuAJ7QA5BskQARtmzYluAIZQmSMsCik5PAOTYExOvT2uARuoBy7K1r5EEMhShAAKCMYIOsbmVhB2jkJunt6+AUHBoQQJWqIQ4QjRJuaWCLYOTvH5fsquGjmxCeQAyqgA1kQANgDCgfEAsmShxJHRsQIywfnuhZklWiOBSqgAssgAIjAA4qtQSBubAHRa+5T2cCBgpBR02HcQAArGOMjGEISkEERaKABmYlOqAAHtRCNREN4oAtEv5AuJWME-g5KABHOAAVyw-mEzzmEEQ7AYCGYRBgTGQYMQiOhsOwGPmzjJiL0LHRADkMBhUNQsCh+EiAFqomAYxlgRnE5nIEDOcDw7DSTRaWJnXxYfEOJjojFY-xqLQ0rmUPH8gVIFjE0mIclUvQ82Aa9Gc4Wi8U6kVS-jStQAGT+a0AJsrIMoQNT0dU5XhFfiIAA',
        description: 'Official New Mexico statutes (opens in the state\'s statute viewer)'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['instructionRequirement', 'assessmentRequirement']
  },
  {
    state: 'New York',
    slug: 'new-york',
    abbreviation: 'NY',
    summary: 'New York has detailed requirements including an annual notice of intent, individualized home instruction plan, quarterly reports, and annual assessment. Parents must teach required subjects and submit detailed documentation to the local school district.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction under state regulations with detailed reporting.',
        noticeRequirement: 'File a written notice of intent with the local superintendent by July 1 each school year (or within 14 days of starting mid-year). Submit an Individualized Home Instruction Plan (IHIP) within 4 weeks of receiving the district\'s materials, or by August 15, whichever is later.',
        subjects: ['Grades 1 to 6: arithmetic, reading, spelling, writing, the English language, geography, United States history, science, health education, music, visual arts, physical education, and bilingual education or English as a second language where needed', 'Grades 7 and 8: English, history and geography, science, mathematics, physical education, health education, art, music, practical arts, and library skills', 'Grades 9 to 12: English, social studies (including American history, participation in government, and economics), mathematics, science, art or music, health education, physical education, and electives', 'At least once in grades 1 to 8: United States and New York history and the United States and New York constitutions', 'All grades: patriotism and citizenship; health education on alcohol, drug, and tobacco misuse; highway safety and traffic regulation, including bicycle safety; and fire and arson prevention'],
        instructionRequirement: 'The substantial equivalent of 180 days of instruction each school year, plus 900 hours per year for grades 1 to 6 and 990 hours per year for grades 7 to 12.',
        assessmentRequirement: 'Annual assessment required. Options: standardized test (every other year for grades 4-8, every year for grades 9-12) or alternative evaluation. File quarterly reports and annual assessment with the district.',
        recordkeepingRequirement: 'Keep attendance records for each student and file quarterly reports with the district.',
        teacherQualifications: 'Instruction must be given by a competent teacher; no specific credential is required.'
      }
    ],
    noticeRequirement: 'File a written notice of intent with the local superintendent by July 1 each school year (or within 14 days of starting mid-year). Submit an Individualized Home Instruction Plan (IHIP) within 4 weeks of receiving the district\'s materials, or by August 15, whichever is later.',
    subjects: ['Grades 1 to 6: arithmetic, reading, spelling, writing, the English language, geography, United States history, science, health education, music, visual arts, physical education, and bilingual education or English as a second language where needed', 'Grades 7 and 8: English, history and geography, science, mathematics, physical education, health education, art, music, practical arts, and library skills', 'Grades 9 to 12: English, social studies (including American history, participation in government, and economics), mathematics, science, art or music, health education, physical education, and electives', 'At least once in grades 1 to 8: United States and New York history and the United States and New York constitutions', 'All grades: patriotism and citizenship; health education on alcohol, drug, and tobacco misuse; highway safety and traffic regulation, including bicycle safety; and fire and arson prevention'],
    instructionRequirement: 'The substantial equivalent of 180 days of instruction each school year, plus 900 hours per year for grades 1 to 6 and 990 hours per year for grades 7 to 12.',
    assessmentRequirement: 'Annual assessment required. File quarterly reports with school district.',
    recordkeepingRequirement: 'Keep attendance records for each student and file quarterly reports with the district.',
    teacherQualifications: 'Instruction must be given by a competent teacher; no specific credential is required.',
    submissionForReview: 'Families must submit an Individualized Home Instruction Plan (IHIP), quarterly reports, and the annual assessment to the local school district.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'required' },
    programApproval: 'none',
    sources: [
      {
        title: 'New York Codes, Rules and Regulations (NYCRR) Title 8 Section 100.10 Home Instruction',
        url: 'https://govt.westlaw.com/nycrr/Document/I3652de29c22211ddb29d8bee567fca9f?viewType=FullText&originationContext=documenttoc&transitionType=CategoryPageItem&contextData=(sc.Default)',
        description: 'Home instruction regulation: notice, Individualized Home Instruction Plan (IHIP), subjects, 180 days, hours, quarterly reports, annual assessment, and attendance records',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'New York State Education Department Home Instruction Questions and Answers',
        url: 'https://www.nysed.gov/nonpublic-schools/home-instruction-questions-and-answers',
        description: 'Official Q and A: timelines, IHIP, quarterly reports, attendance records',
        supports: ['noticeRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'New York State Education Department Home Instruction',
        url: 'https://www.nysed.gov/nonpublic-schools/home-instruction',
        description: 'Official home instruction page'
      },
      {
        title: 'New York Education Law Section 3204',
        url: 'https://www.nysenate.gov/legislation/laws/EDN/3204',
        description: 'Compulsory education: instruction by a competent teacher',
        supports: ['teacherQualifications']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'North Carolina',
    slug: 'north-carolina',
    abbreviation: 'NC',
    summary: 'North Carolina requires parents to file a notice of intent with the state and maintain attendance and immunization records. Annual standardized testing is required, and records must be available for state inspection.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home school with notification and testing requirements.',
        noticeRequirement: 'Submit a Notice of Intent to Operate a Home School to the Division of Non-Public Education before you begin, with documentation of the teacher\'s high school diploma.',
        subjects: ['No required subjects. The annual test must measure English grammar, reading, spelling, and mathematics.'],
        instructionRequirement: 'Instruction on a regular schedule for at least nine calendar months of the year, excluding holidays and vacations.',
        assessmentRequirement: 'Each student takes a nationally standardized achievement test every academic year. Keep results for at least one year and provide them to the Division if requested.',
        recordkeepingRequirement: 'Maintain attendance and immunization records. Keep standardized test results for at least one year.',
        teacherQualifications: 'Parents must have at least a high school diploma or its equivalent.'
      }
    ],
    noticeRequirement: 'Submit a Notice of Intent to Operate a Home School to the Division of Non-Public Education before you begin, with documentation of the teacher\'s high school diploma.',
    subjects: ['No required subjects. The annual test must measure English grammar, reading, spelling, and mathematics.'],
    instructionRequirement: 'Instruction on a regular schedule for at least nine calendar months of the year, excluding holidays and vacations.',
    assessmentRequirement: 'Each student takes a nationally standardized achievement test every academic year. Keep results for at least one year and provide them to the Division if requested.',
    recordkeepingRequirement: 'Maintain attendance and immunization records. Keep test records for at least one year.',
    teacherQualifications: 'Parent must have a high school diploma or equivalent.',
    submissionForReview: 'Annual nationally standardized test results are kept by the parent for at least one year and provided to the Division of Non-Public Education only if requested. There is no routine filing of plans, reports, portfolios, or scores for review.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'North Carolina Division of Non-Public Education Home School Requirements',
        url: 'https://www.doa.nc.gov/divisions/non-public-education/home-schools/requirements-recommendations',
        description: 'Official page: Notice of Intent, nine months, immunization and attendance records, annual testing, and teacher diploma',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'North Carolina General Statute 115C-564',
        url: 'https://www.ncleg.gov/EnactedLegislation/Statutes/PDF/BySection/Chapter_115C/GS_115C-564.pdf',
        description: 'Home school qualifications: annual testing and the instructor\'s high school diploma',
        supports: ['assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'North Carolina Division of Non-Public Education',
        url: 'https://www.doa.nc.gov/about-doa/divisions/division-non-public-education',
        description: 'Division home page'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'North Dakota',
    slug: 'north-dakota',
    abbreviation: 'ND',
    summary: 'North Dakota requires a yearly statement of intent, instruction in the subjects taught in public schools for 4 hours a day and 175 days a year, and standardized tests in grades 4, 6, 8, and 10 unless the parent qualifies for an exemption.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Parents provide home education with notification and potential testing requirements.',
        noticeRequirement: 'File a statement of intent with the local superintendent at least five days before starting (or within 14 days of moving into the district), and once each year after that.',
        subjects: ['The subjects required by law to be taught to public school students'],
        instructionRequirement: 'At least 4 hours a day for at least 175 days a year.',
        assessmentRequirement: 'Standardized achievement test in grades 4, 6, 8, and 10, unless the parent is licensed or approved to teach, holds a bachelor\'s degree, passed a national teacher exam, or files a philosophical, moral, or religious objection.',
        recordkeepingRequirement: 'Keep an annual record of courses taken and academic progress assessments, including any test results.',
        teacherQualifications: 'The parent must hold a high school diploma or GED (General Educational Development) diploma, or be monitored by a licensed teacher for the first two years.'
      },
      {
        name: 'Monitored Home Education',
        description: 'A parent without a high school diploma or GED may home educate if monitored by a licensed teacher for the first two years (Section 15.1-23-06). Monitoring also applies when a child scores below the 50th percentile on a required test.'
      }
    ],
    noticeRequirement: 'File a statement of intent with the local superintendent at least five days before starting (or within 14 days of moving into the district), and once each year after that.',
    subjects: ['The subjects required by law to be taught to public school students'],
    instructionRequirement: 'At least 4 hours a day for at least 175 days a year.',
    assessmentRequirement: 'Standardized achievement test in grades 4, 6, 8, and 10, unless the parent is licensed or approved to teach, holds a bachelor\'s degree, passed a national teacher exam, or files a philosophical, moral, or religious objection.',
    recordkeepingRequirement: 'Keep an annual record of courses taken and academic progress assessments, including any test results.',
    teacherQualifications: 'The parent must hold a high school diploma or GED (General Educational Development) diploma, or be monitored by a licensed teacher for the first two years.',
    submissionForReview: 'When a standardized achievement test is required in grades 4, 6, 8, or 10, the parent must file the results with the local superintendent (or county superintendent). Parents who qualify for a statutory testing exemption do not file scores.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'required' },
    programApproval: 'none',
    sources: [
      {
        title: 'North Dakota Century Code Chapter 15.1-23',
        url: 'https://www.ndlegis.gov/cencode/t15-1c23.pdf',
        description: 'Home education law: statement of intent, subjects, hours, records, testing, and parent qualifications',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'North Dakota Department of Public Instruction Home Education',
        url: 'https://www.nd.gov/dpi/familiescommunity/families/home-education',
        description: 'Official home education page'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Ohio',
    slug: 'ohio',
    abbreviation: 'OH',
    summary: 'Since October 2023, Ohio requires only a notice to the local superintendent with an assurance of instruction in English language arts, mathematics, science, history, government, and social studies. There are no hour, testing, or teacher requirements in the home education law.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Parent-directed education exempt from compulsory attendance under Section 3321.042.',
        noticeRequirement: 'Notice within 5 calendar days of starting (or moving or withdrawing), then by August 30 each year.',
        subjects: ['English Language Arts', 'Mathematics', 'Science', 'History', 'Government', 'Social Studies'],
        instructionRequirement: 'No minimum hours or days.',
        assessmentRequirement: 'None required.',
        recordkeepingRequirement: 'None required.',
        teacherQualifications: 'None required.'
      }
    ],
    noticeRequirement: 'Send a notice to the superintendent within 5 calendar days of starting home education, moving into a new district, or withdrawing from school, and by August 30 each year after. Include your name and address, the child\'s name, and an assurance that the required subjects will be taught.',
    subjects: ['English Language Arts', 'Mathematics', 'Science', 'History', 'Government', 'Social Studies'],
    instructionRequirement: 'No minimum hours or days in the home education law.',
    assessmentRequirement: 'No assessment required by the home education law.',
    recordkeepingRequirement: 'No records required by the home education law.',
    teacherQualifications: 'No qualifications required by the home education law.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments under the home education law.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Ohio Revised Code Section 3321.042',
        url: 'https://codes.ohio.gov/ohio-revised-code/section-3321.042',
        description: 'Home education law (House Bill 33, 2023): notice, subjects, and exemption from rules',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Ohio Department of Education and Workforce Home Schooling',
        url: 'https://education.ohio.gov/topics/ohio-education-options/home-schooling',
        description: 'Official home schooling page'
      },
      {
        title: 'Ohio Revised Code Section 3321.04',
        url: 'https://codes.ohio.gov/ohio-revised-code/section-3321.04',
        description: 'Compulsory attendance excuses (home education is exempt under 3321.042)'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Oklahoma',
    slug: 'oklahoma',
    abbreviation: 'OK',
    summary: 'Oklahoma has minimal homeschool regulations. There is no registration, notification, approval, or required subject list. Compulsory attendance law still requires other means of education for the full term the local public schools are in session.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents provide home instruction with minimal state oversight.',
        noticeRequirement: 'No notice is required by law. The State Department of Education suggests telling your local school principal that you plan to homeschool.',
        subjects: ['No subjects are required by law. The State Department of Education lists reading, writing, mathematics, science, citizenship, U.S. Constitution, health, safety, physical education, and conservation as recommended school subjects, and says those guidelines are not required by law.'],
        instructionRequirement: 'Education must be provided for the full term the local schools are in session. The Department describes that term as the equivalent of 180 days a year and six hours a day, and says that figure is guidance rather than a separate mandate.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice is required by law. The State Department of Education suggests telling your local school principal that you plan to homeschool.',
    subjects: ['No subjects are required by law. The State Department of Education lists reading, writing, mathematics, science, citizenship, U.S. Constitution, health, safety, physical education, and conservation as recommended school subjects, and says those guidelines are not required by law.'],
    instructionRequirement: 'Education must be provided for the full term the local schools are in session. The Department describes that term as the equivalent of 180 days a year and six hours a day, and says that figure is guidance rather than a separate mandate.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official.',
    requires: { noticeRequirement: 'none', subjects: 'none', instructionRequirement: 'required', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'Oklahoma has no registration, approval, curriculum approval, or testing requirements. Homeschools are not regulated beyond the compulsory attendance rule that other means of education cover the full public school term.',
    sources: [
      {
        title: 'Oklahoma State Department of Education Home School',
        url: 'https://oklahoma.gov/education/services/school-governance/osde-compliance-services/school-choice/home-school.html',
        description: 'Official page: recommendations are not required by law; suggested notice, subject list, and 180 day guidance',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'submissionForReview']
      },
      {
        title: 'Oklahoma Statutes Title 70 Section 10-105',
        url: 'https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=90120',
        description: 'Compulsory attendance: other means of education for the full term',
        supports: ['instructionRequirement']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Oregon',
    slug: 'oregon',
    abbreviation: 'OR',
    summary: 'Oregon requires parents to notify the local education service district (ESD) in writing and to have students tested at grades 3, 5, 8, and 10.',
    legalOptions: [
      {
        name: 'Home Schooling',
        description: 'Parents provide home instruction with notification and testing requirements.',
        noticeRequirement: 'Notify your education service district (ESD) in writing when you begin homeschooling or withdraw your child from public school, and notify the new ESD if you move.',
        subjects: ['No specific curriculum required.'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Your child must take an approved comprehensive exam in grades 3, 5, 8, and 10, given by a qualified neutral person.',
        recordkeepingRequirement: 'No state-mandated recordkeeping, but records are recommended.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Notify your education service district (ESD) in writing when you begin homeschooling or withdraw your child from public school, and notify the new ESD if you move.',
    subjects: ['No specific curriculum required.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Your child must take an approved comprehensive exam in grades 3, 5, 8, and 10, given by a qualified neutral person.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Approved comprehensive exams are required in grades 3, 5, 8, and 10, but scores are retained by the family and submitted to the education service district only upon request of the superintendent.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Oregon Revised Statutes Chapter 339 (Section 339.035)',
        url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors339.html',
        description: 'Section 339.035: written notice to the ESD and testing in grades 3, 5, 8, and 10',
        primary: true,
        supports: ['noticeRequirement', 'assessmentRequirement', 'submissionForReview']
      },
      {
        title: 'Oregon Department of Education Home Schooling',
        url: 'https://www.oregon.gov/ode/learning-options/homeschool/pages/default.aspx',
        description: 'Official home schooling page'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['subjects', 'instructionRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Pennsylvania',
    slug: 'pennsylvania',
    abbreviation: 'PA',
    summary: 'Pennsylvania has detailed requirements including an affidavit of intent, educational objectives, annual portfolio review by an approved evaluator, and standardized testing at certain grades.',
    legalOptions: [
      {
        name: 'Home Education Program',
        description: 'Parents operate a home education program with detailed documentation requirements.',
        noticeRequirement: 'Before starting, and every year by August 1, file a notarized affidavit or unsworn declaration with the superintendent, with an outline of educational objectives by subject and immunization and health records.',
        subjects: ['Elementary (grades K to 6): English (spelling, reading, and writing); arithmetic; science; geography; history of the United States and Pennsylvania; civics; safety education, including regular and continuous instruction in the dangers and prevention of fires; health and physiology; physical education; music; and art', 'Secondary (grades 7 to 12): English (language, literature, speech, and composition); science; geography; social studies (civics, world history, and history of the United States and Pennsylvania); mathematics (general mathematics, algebra, and geometry); art; music; physical education; health; and safety education, including regular and continuous instruction in the dangers and prevention of fires'],
        instructionRequirement: 'Either 180 days of instruction, or 900 hours (elementary) or 990 hours (secondary) each year.',
        assessmentRequirement: 'A written evaluation of each student by a qualified evaluator, submitted to the district by June 30 each year. Students in grades 3, 5, and 8 take the statewide tests or an approved standardized test.',
        recordkeepingRequirement: 'Keep a portfolio with a log of reading materials, work samples, and any test results, which the evaluator reviews.',
        teacherQualifications: 'The supervising parent must have a high school diploma or its equivalent.'
      },
      {
        name: 'Private Tutoring',
        description: 'Instruction by a private tutor who meets certification requirements.',
        instructionRequirement: 'During conventional school hours.',
        teacherQualifications: 'Tutor must be a certified teacher in Pennsylvania.'
      }
    ],
    noticeRequirement: 'Before starting, and every year by August 1, file a notarized affidavit or unsworn declaration with the superintendent, with an outline of educational objectives by subject and immunization and health records.',
    subjects: ['Elementary (grades K to 6): English (spelling, reading, and writing); arithmetic; science; geography; history of the United States and Pennsylvania; civics; safety education, including regular and continuous instruction in the dangers and prevention of fires; health and physiology; physical education; music; and art', 'Secondary (grades 7 to 12): English (language, literature, speech, and composition); science; geography; social studies (civics, world history, and history of the United States and Pennsylvania); mathematics (general mathematics, algebra, and geometry); art; music; physical education; health; and safety education, including regular and continuous instruction in the dangers and prevention of fires'],
    instructionRequirement: 'Either 180 days of instruction, or 900 hours (elementary) or 990 hours (secondary) each year.',
    assessmentRequirement: 'A written evaluation of each student by a qualified evaluator, submitted to the district by June 30 each year. Students in grades 3, 5, and 8 take the statewide tests or an approved standardized test.',
    recordkeepingRequirement: 'Keep a portfolio with a log of reading materials, work samples, and any test results, which the evaluator reviews.',
    teacherQualifications: 'The supervising parent must have a high school diploma or its equivalent.',
    submissionForReview: 'A written evaluation of each student by a qualified evaluator must be submitted to the district superintendent by June 30 each year. The evaluator reviews the portfolio, and in grades 3, 5, and 8 the portfolio includes required test results.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'required' },
    programApproval: 'none',
    sources: [
      {
        title: 'Pennsylvania Department of Education Home Education and Private Tutoring Guide',
        url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/education/documents/instruction/home-education-and-private-tutoring/home%20education%20and%20private%20tutoring%20guide.pdf',
        description: 'Official guide: affidavit, subjects, 180 days or 900 and 990 hours, evaluation, testing, portfolio, and supervisor diploma',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Pennsylvania Department of Education Basic Education Circular: Home Education Program',
        url: 'https://www.pa.gov/agencies/education/resources/policies-acts-and-laws/basic-education-circulars-becs/purdons-statutes/home-education-program',
        description: 'Department circular: August 1 affidavit, June 30 evaluation, and grade 3, 5, and 8 tests',
        supports: ['noticeRequirement', 'assessmentRequirement', 'submissionForReview']
      },
      {
        title: 'Pennsylvania Statutes Title 24 Section 13-1327.1',
        url: 'https://www.legis.state.pa.us/WU01/LI/LI/US/HTM/1949/0/0014.013.000.027.001..HTM',
        description: 'Home education program statute: required elementary and secondary courses, days or hours, evaluation, and supervisor diploma',
        supports: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Rhode Island',
    slug: 'rhode-island',
    abbreviation: 'RI',
    summary: 'Rhode Island requires approval of an at-home instruction plan by the local school committee. The parent and committee agree on how progress will be evaluated.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction with local school committee approval.',
        noticeRequirement: 'Get your at-home instruction plan approved by the local school committee before you begin.',
        subjects: ['Reading', 'Writing', 'Geography', 'Arithmetic', 'U.S. History', 'Rhode Island History', 'Principles of government (U.S. and Rhode Island Constitutions)'],
        instructionRequirement: 'The period of attendance must be substantially equal to public school, and instruction must be thorough and efficient.',
        assessmentRequirement: 'The parent and school committee agree on how progress will be evaluated, which may include testing at regular intervals.',
        recordkeepingRequirement: 'Keep attendance registers like those of public schools and return them as required.',
        teacherQualifications: 'No minimum education requirement for parents.'
      }
    ],
    noticeRequirement: 'Get your at-home instruction plan approved by the local school committee before you begin.',
    subjects: ['Reading', 'Writing', 'Geography', 'Arithmetic', 'U.S. History', 'Rhode Island History', 'Government (United States and Rhode Island Constitutions)'],
    instructionRequirement: 'The period of attendance must be substantially equal to public school, and instruction must be thorough and efficient.',
    assessmentRequirement: 'The parent and school committee agree on how progress will be evaluated, which may include testing at regular intervals.',
    recordkeepingRequirement: 'Keep attendance registers like those of public schools and return them as required.',
    teacherQualifications: 'No minimum education requirement for parents.',
    submissionForReview: 'The at-home instruction plan must be approved by the local school committee before instruction begins, and attendance registers are returned as required. Progress evaluation methods are agreed with the school committee.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'required' },
    programApproval: 'required',
    additionalNotes: 'Requirements may vary by school district. Contact the local school committee for specific procedures.',
    sources: [
      {
        title: 'Rhode Island Department of Education Homeschooling',
        url: 'https://ride.ri.gov/students-families/education-programs/home-schooling',
        description: 'Official page: local approval, requirements, evaluation, and parent qualifications',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Rhode Island General Laws Section 16-19-2',
        url: 'https://webserver.rilegislature.gov/statutes/TITLE16/16-19/16-19-2.htm',
        description: 'Approval requirements: attendance period, registers, and required subjects',
        supports: ['subjects', 'instructionRequirement', 'recordkeepingRequirement', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'South Carolina',
    slug: 'south-carolina',
    abbreviation: 'SC',
    summary: 'South Carolina offers three home schooling options: approval by the local school district, membership in the South Carolina Association of Independent Home Schools, or membership in another home school association with at least 50 members.',
    legalOptions: [
      {
        name: 'Option 1: School District Approval',
        description: 'Home schooling approved by the district board of trustees (Section 59-65-40).',
        noticeRequirement: 'Apply to and receive approval from the district board of trustees.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies', 'Composition and Literature (grades 7 to 12)'],
        instructionRequirement: 'At least 180 days a year and 4.5 hours a day.',
        assessmentRequirement: 'Annual statewide testing, given by a certified school district employee.',
        recordkeepingRequirement: 'Plan book, portfolio, and evaluation records; semiannual progress report with attendance to the district.',
        teacherQualifications: 'High school diploma or GED, or a bachelor\'s degree.'
      },
      {
        name: 'Option 2: South Carolina Association of Independent Home Schools',
        description: 'Home schooling under the South Carolina Association of Independent Home Schools (Section 59-65-45).',
        noticeRequirement: 'Join the association; it reports enrollment to districts by January 30.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies', 'Composition and Literature (grades 7 to 12)'],
        instructionRequirement: 'At least 180 days a year.',
        teacherQualifications: 'High school diploma or GED.'
      },
      {
        name: 'Option 3: Home School Association (50 or more members)',
        description: 'Home schooling under an association with at least 50 members (Section 59-65-47).',
        noticeRequirement: 'Join the association; it reports enrollment to districts by January 30.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies', 'Composition and Literature (grades 7 to 12)'],
        instructionRequirement: 'At least 180 days a year.',
        recordkeepingRequirement: 'Plan book, portfolio, and semiannual progress report with attendance.',
        teacherQualifications: 'High school diploma or GED.'
      }
    ],
    noticeRequirement: 'Depends on the option: get approval from the local school district board of trustees (Option 1), or join the South Carolina Association of Independent Home Schools (Option 2) or another home school association with at least 50 members (Option 3).',
    subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies', 'Composition and Literature (grades 7 to 12)'],
    instructionRequirement: 'At least 180 days a year under every option. Option 1 also requires at least 4.5 hours a day.',
    assessmentRequirement: 'Option 1: students take the annual statewide tests. Options 2 and 3: no state testing in the statute; the association sets its own academic standards.',
    recordkeepingRequirement: 'Options 1 and 3: keep a plan book or diary, a portfolio of work samples, and progress records, with a semiannual progress report (submitted to the district under Option 1).',
    teacherQualifications: 'The parent must hold at least a high school diploma or GED (General Educational Development) certificate. Option 1 also accepts a bachelor\'s degree.',
    submissionForReview: 'Option 1 (district approval) requires a semiannual progress report submitted to the local school district. Options 2 and 3 (home school associations) do not file those progress reports with the district.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'some', recordkeepingRequirement: 'some', teacherQualifications: 'required', submissionForReview: 'some' },
    programApproval: 'some',
    sources: [
      {
        title: 'South Carolina Code Sections 59-65-40, 59-65-45, and 59-65-47',
        url: 'https://www.scstatehouse.gov/code/t59c065.php',
        description: 'The three home schooling options and their requirements',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'South Carolina Department of Education Home Schooling',
        url: 'https://ed.sc.gov/districts-schools/state-accountability/home-schooling/',
        description: 'Official home schooling page'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'South Dakota',
    slug: 'south-dakota',
    abbreviation: 'SD',
    summary: 'South Dakota requires a one-time Alternative Instruction Notification for each child. Instruction must cover the basic skills of language arts and mathematics, and the instructor does not need to be certified.',
    legalOptions: [
      {
        name: 'Alternative Instruction',
        description: 'Home instruction after filing an Alternative Instruction Notification.',
        noticeRequirement: 'One-time notification for each child, updated within 30 days of a change.',
        subjects: ['Language Arts', 'Mathematics'],
        instructionRequirement: 'Instruction must lead to mastery of the English language.',
        assessmentRequirement: 'No testing required.',
        recordkeepingRequirement: 'No records required.',
        teacherQualifications: 'No certification required.'
      }
    ],
    noticeRequirement: 'File an Alternative Instruction Notification with the Department of Education once for each child, and update it within 30 days of a change (such as moving districts or stopping home schooling).',
    subjects: ['Language Arts', 'Mathematics'],
    instructionRequirement: 'Instruction must lead to mastery of the English language. No person may instruct more than 22 children.',
    assessmentRequirement: 'No testing is required by Section 13-27-3.',
    recordkeepingRequirement: 'No records are required by Section 13-27-3.',
    teacherQualifications: 'The instructor is not required to be certified.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond the Alternative Instruction Notification.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'South Dakota Codified Laws Section 13-27-3',
        url: 'https://sdlegislature.gov/Statutes/13-27-3',
        description: 'Alternative instruction: notification, basic skills, and instructor rules',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'South Dakota Department of Education Home Schooling',
        url: 'https://doe.sd.gov/oatq/homeschooling.aspx',
        description: 'Official page: Alternative Instruction Notification and updates',
        supports: ['noticeRequirement', 'teacherQualifications']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Tennessee',
    slug: 'tennessee',
    abbreviation: 'TN',
    summary: 'Tennessee families homeschool independently, with a notice of intent to the local district before each school year, or through a church-related umbrella school, where the parent still teaches at home and the umbrella school handles records and testing. Families can also choose an accredited online school.',
    legalOptions: [
      {
        name: 'Independent Home School',
        description: 'The parent is the teacher of record and files with the local school district.',
        noticeRequirement: 'Notice of intent before the start of each school year.',
        instructionRequirement: 'At least 4 hours a day for the number of instructional days required of public schools (180 days).',
        assessmentRequirement: 'In grades 5, 7, and 9, a parent-selected nationally normed standardized test in English language arts and mathematics (proctored by someone not related to the student) or the same state board-approved standardized assessment required of public school students (not a grade 9 end-of-course exam).',
        recordkeepingRequirement: 'Keep attendance records, open to inspection by the local director of schools, and submit them to the director at the end of each school year.',
        teacherQualifications: 'High school diploma or approved equivalency credential.'
      },
      {
        name: 'Homeschool Through a Church-Related Umbrella School (Category IV)',
        description: 'The parent teaches at home, and the child is enrolled in a church-related school, often called an umbrella school, that runs a home school program. The child does not attend classes there; the umbrella school provides oversight and keeps the records.',
        noticeRequirement: 'No Intent to Home School form; proof of enrollment may be requested.',
        assessmentRequirement: 'Set by the church-related school.',
        recordkeepingRequirement: 'The church-related school keeps records.',
        teacherQualifications: 'Set by the church-related school; a diploma may be required for grades 9 to 12.'
      }
    ],
    noticeRequirement: 'Independent home school: submit a notice of intent to the local school district before the start of each school year. Church-related umbrella schools need no Intent to Home School form.',
    subjects: ['No specific subjects required by state law.'],
    instructionRequirement: 'Independent home school: at least 4 hours a day for the number of instructional days required of public schools (180 days). Umbrella schools set their own schedules.',
    assessmentRequirement: 'Independent home school students in grades 5, 7, and 9 take a parent-selected nationally normed standardized test in English language arts and mathematics, or the same state board-approved assessment required of public school students. Public Chapter 912 (House Bill 1729), effective May 1, 2026, deleted the former low-score consultation, remediation, and forced-enrollment rules. The Classic Learning Test is recognized alongside the ACT and SAT for certain statewide purposes, and CLT10 is among the preparatory exams home school students may take at a public school if space is available.',
    recordkeepingRequirement: 'Independent home school: keep attendance records, open to inspection by the local director of schools, and submit them to the director at the end of each school year. For umbrella schools, the church-related school keeps records.',
    teacherQualifications: 'Independent home school: the parent must hold a high school diploma or an approved equivalency credential.',
    submissionForReview: 'Independent home school students in grades 5, 7, and 9 must have standardized test results provided to the local director of schools and the State Board of Education. Church-related umbrella school students are not under that independent home school testing and filing rule.',
    requires: { noticeRequirement: 'some', subjects: 'none', instructionRequirement: 'some', assessmentRequirement: 'some', recordkeepingRequirement: 'some', teacherQualifications: 'some', submissionForReview: 'some' },
    programApproval: 'none',
    sources: [
      {
        title: 'Tennessee Department of Education Home Schooling in Tennessee',
        url: 'https://www.tn.gov/education/families/school-options/home-schooling-in-tn.html',
        description: 'Official page: options, notice of intent, testing grades, and parent credential',
        primary: true,
        supports: ['noticeRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Tennessee Code Annotated (free public access)',
        url: 'https://www.lexisnexis.com/hottopics/tncode',
        description: 'Free public access to the Tennessee Code; home school law is Section 49-6-3050'
      },
      {
        title: 'Tennessee Department of Education Independent Home School Requirements',
        url: 'https://www.tn.gov/content/dam/tn/education/nonpublic/Independent_Home_School_Requirements.pdf',
        description: 'Official summary: 4 hours a day for 180 days, attendance records, and the two testing options for grades 5, 7, and 9',
        supports: ['instructionRequirement', 'recordkeepingRequirement', 'assessmentRequirement', 'submissionForReview']
      },
      {
        title: 'Tennessee House Bill 1729 / Public Chapter 912 (2026)',
        url: 'https://wapp.capitol.tn.gov/apps/BillInfo/Default.aspx?BillNumber=HB1729&GA=114',
        description: 'As enacted May 1, 2026: parent-selected nationally normed grades 5, 7, and 9 testing option; deletes former low-score remediation and forced-enrollment rules; CLT and CLT10 for ACT and SAT adjacent and prep exam access',
        supports: ['assessmentRequirement']
      },
      {
        title: 'Tennessee HB 1729 House Amendment 1 (HA0714)',
        url: 'https://www.capitol.tn.gov/Bills/114/Amend/HA0714.pdf',
        description: 'Enacted substitute text: rewritten Section 49-6-3050(b)(5) testing options and deletion of (b)(6)',
        supports: ['assessmentRequirement', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['subjects']
  },
  {
    state: 'Texas',
    slug: 'texas',
    abbreviation: 'TX',
    summary: 'Texas treats homeschools as private schools. There is no registration, notification, approval, or testing required. Parents must pursue a course of study that includes good citizenship and the basic subjects.',
    legalOptions: [
      {
        name: 'Home School (Private School)',
        description: 'Under Texas Education Agency v. Leeper (Texas Supreme Court, 1994), a bona fide home school is treated as a private school for the compulsory attendance exemption.',
        noticeRequirement: 'No notice to the state required. A district may request one written letter of assurance.',
        subjects: ['Reading', 'Spelling', 'Grammar', 'Mathematics', 'Good Citizenship'],
        instructionRequirement: 'A written or visual curriculum pursued in a bona fide manner. No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice to the state is required. When withdrawing from public school, a signed letter of withdrawal is enough. A district may ask once, in writing, for a letter of assurance that the child is being homeschooled.',
    subjects: ['Reading', 'Spelling', 'Grammar', 'Mathematics', 'Good Citizenship'],
    instructionRequirement: 'Instruction must follow a written or visual curriculum (books, workbooks, other written materials, or materials on a screen) pursued in a bona fide manner. No minimum hours or days.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'Texas homeschool law rests on the 1994 Texas Supreme Court decision in Texas Education Agency v. Leeper, which recognized bona fide home schools as private schools. The Texas Education Agency does not regulate, monitor, approve, or register homeschools.',
    sources: [
      {
        title: 'Texas Education Agency: Home Schools (letter to school districts)',
        url: 'https://tea.texas.gov/administrator-addressed-taa/taa-letters/home-schools',
        description: 'Official Texas Education Agency guidance: withdrawal, letter of assurance, and the curriculum goals of reading, spelling, grammar, mathematics, and good citizenship',
        primary: true,
        supports: ['noticeRequirement', 'subjects']
      },
      {
        title: 'Texas Education Agency Home Schooling',
        url: 'https://tea.texas.gov/families-and-students/finding-school-your-child/home-schooling',
        description: 'Official Texas Education Agency homeschool overview, including the Leeper ruling and good citizenship'
      },
      {
        title: 'Texas Education Agency v. Leeper, 893 S.W.2d 432 (Tex. 1994)',
        url: 'https://www.courtlistener.com/opinion/1528595/texas-education-agency-v-leeper/',
        description: 'Texas Supreme Court decision recognizing bona fide home schools as private schools (free copy on CourtListener)',
        supports: ['subjects', 'instructionRequirement', 'submissionForReview']
      },
      {
        title: 'Texas Education Code Section 25.086 (private school exemption)',
        url: 'https://statutes.capitol.texas.gov/Docs/ED/htm/ED.25.htm#25.086',
        description: 'Compulsory attendance exemption for private or parochial schools that teach good citizenship. It does not list the other subjects.'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Utah',
    slug: 'utah',
    abbreviation: 'UT',
    summary: 'Utah requires only a one-time notification to the local school board when a parent withdraws a child from school or chooses not to enroll. State law bars districts from requiring records, instructor credentials, facility inspections, or testing.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents are solely responsible for instructional materials, schedule, method, and evaluation.',
        noticeRequirement: 'Give a one-time initial notification, which may be a letter of intent, to the local school board of the district of residence when withdrawing a child or choosing not to enroll. The board must acknowledge it within 30 days. Families who notified on or before May 7, 2025, including through the former affidavit, do not need to notify again.',
        subjects: ['No specific subjects required by state law.'],
        instructionRequirement: 'No minimum hours or days. Parents decide the time, place, and method of instruction.',
        recordkeepingRequirement: 'Districts may not require records of instruction or attendance.',
        teacherQualifications: 'Districts may not require credentials for people providing home school instruction.'
      }
    ],
    noticeRequirement: 'One-time initial notification to the local school board when withdrawing a child or choosing not to enroll.',
    subjects: ['No specific subjects required by state law.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Parents evaluate their own instruction. Districts may not require standardized or other testing.',
    recordkeepingRequirement: 'Districts may not require records of instruction or attendance.',
    teacherQualifications: 'Districts may not require instructor credentials.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments. Districts may not require testing or instructional records.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    additionalNotes: 'Utah Code 53G-6-204 (as amended in 2025) replaced the annual affidavit with a one-time notification and prohibits districts from requiring attendance records, instructor credentials, facility inspections, or testing. On request, the local school board must share recommended grade level knowledge and skills.',
    sources: [
      {
        title: 'Utah Code Section 53G-6-204',
        url: 'https://le.utah.gov/xcode/Title53G/Chapter6/53G-6-S204.html',
        description: 'Home school exemption: notification and limits on district requirements',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'Vermont',
    slug: 'vermont',
    abbreviation: 'VT',
    summary: 'Vermont requires a Notice of Intent or Annual Notice to the Agency of Education, the equivalent of 175 days of instruction, and an end-of-year assessment that families keep on file.',
    legalOptions: [
      {
        name: 'Home Study Program',
        description: 'Parents provide home instruction with annual reporting requirements.',
        noticeRequirement: 'File a Notice of Intent (first year) or Annual Notice with the Vermont Agency of Education, ideally before school starts in your district. First-time enrollments also send a Vermont public school record or an Independent Professional Evidence form. Notify the Agency within 10 business days if you withdraw from home study.',
        subjects: ['Basic communication skills, including reading, writing, and the use of numbers', 'Citizenship, history, and government in Vermont and the United States', 'Physical education and comprehensive health education, including the effects of tobacco, alcohol, and drugs', 'English, American, and other literature', 'The natural sciences', 'The fine arts'],
        instructionRequirement: 'The equivalent of 175 days of instruction a year.',
        assessmentRequirement: 'Assess each student at the end of the school year and keep the result. It is no longer sent to the Agency unless you want it reviewed.',
        recordkeepingRequirement: 'Keep your Minimum Course of Study and documentation of each student\'s progress.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File a Notice of Intent (first year) or Annual Notice with the Vermont Agency of Education, ideally before school starts in your district. First-time enrollments also send a Vermont public school record or an Independent Professional Evidence form. Notify the Agency within 10 business days if you withdraw from home study.',
    subjects: ['Basic communication skills, including reading, writing, and the use of numbers', 'Citizenship, history, and government in Vermont and the United States', 'Physical education and comprehensive health education, including the effects of tobacco, alcohol, and drugs', 'English, American, and other literature', 'The natural sciences', 'The fine arts'],
    instructionRequirement: 'The equivalent of 175 days of instruction a year.',
    assessmentRequirement: 'Assess each student at the end of the school year and keep the result. It is no longer sent to the Agency unless you want it reviewed.',
    recordkeepingRequirement: 'Keep your Minimum Course of Study and documentation of each student\'s progress.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'Since July 1, 2023, families attest that they maintain a Minimum Course of Study and an end-of-year assessment, but those materials are kept by the family and are no longer submitted to the Agency of Education for review. First-time enrollment may include a public school record or Independent Professional Evidence about disability status, which is not an academic plan or progress review.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Vermont Agency of Education Home Study',
        url: 'https://education.vermont.gov/vermont-schools/school-operations/home-study',
        description: 'Official page: Notice of Intent, 175 days, end-of-year assessment, and records after the July 2023 changes',
        primary: true,
        supports: ['noticeRequirement', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Vermont Statutes Title 16 Section 166b',
        url: 'https://legislature.vermont.gov/statutes/section/16/025/00166b',
        description: 'Home study statute'
      },
      {
        title: 'Vermont Statutes Title 16 Section 906',
        url: 'https://legislature.vermont.gov/statutes/section/16/023/00906',
        description: 'Minimum course of study for public schools, independent schools, and home study programs',
        supports: ['subjects', 'submissionForReview']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['teacherQualifications']
  },
  {
    state: 'Virginia',
    slug: 'virginia',
    abbreviation: 'VA',
    summary: 'Virginia offers multiple homeschool options. The standard option requires annual notice, instruction by a qualified person, and annual assessment. Religious exemptions and other options have different requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Home instruction under Section 22.1-254.1.',
        noticeRequirement: 'Annual notice by August 15 with a subject list and evidence of qualification.',
        subjects: ['No required subjects; list the subjects to be studied.'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'By August 1: a test at or above the fourth stanine, or an evaluation showing adequate progress.',
        teacherQualifications: 'High school diploma, qualified teacher, program of study or curriculum, or evidence of ability.'
      },
      {
        name: 'Religious Exemption',
        description: 'An excuse from school attendance for bona fide religious training or belief under Section 22.1-254.'
      }
    ],
    noticeRequirement: 'Notify the division superintendent each August, no later than August 15, with a list of subjects for the coming year and evidence of meeting one of the four parent qualifications. Families who start mid-year notify as soon as practicable.',
    subjects: ['No required subjects. The annual notice lists the subjects to be studied.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'By August 1 after each school year, give the superintendent a standardized test composite at or above the fourth stanine (or equivalent ACT, SAT, or PSAT score), or an evaluation showing adequate progress.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'The parent must meet one of four options: hold a high school diploma, be a teacher with Board-prescribed qualifications, provide a program of study or curriculum, or show the ability to provide an adequate education.',
    submissionForReview: 'Under the home instruction statute, evidence of progress (a standardized test composite or an evaluation) must be given to the division superintendent by August 1 after each school year. Religious exemption under a separate statute does not require that filing.',
    requires: { noticeRequirement: 'required', subjects: 'none', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'none', teacherQualifications: 'required', submissionForReview: 'some' },
    programApproval: 'none',
    sources: [
      {
        title: 'Code of Virginia Section 22.1-254.1',
        url: 'https://law.lis.virginia.gov/vacode/title22.1/chapter14/section22.1-254.1/',
        description: 'Home instruction law: notice, qualifications, and annual evidence of progress',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'Virginia Department of Education Home Instruction',
        url: 'https://www.doe.virginia.gov/parents-students/for-parents/home-instruction',
        description: 'Official home instruction page'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['recordkeepingRequirement']
  },
  {
    state: 'Washington',
    slug: 'washington',
    abbreviation: 'WA',
    summary: 'Washington requires parents to file an annual declaration of intent and to have students tested or assessed annually. Parents must either be supervised by a certified teacher, have college credits, or complete a home-based instruction course.',
    legalOptions: [
      {
        name: 'Home-Based Instruction',
        description: 'Parents provide home-based instruction with annual declaration and assessment.',
        noticeRequirement: 'File a declaration of intent with the local superintendent by September 15 or within two weeks of starting homeschool. File annually.',
        subjects: ['Occupational Education', 'Science', 'Mathematics', 'Language', 'Social Studies', 'History', 'Health', 'Reading', 'Writing', 'Spelling', 'Art', 'Music (appreciation included)'],
        instructionRequirement: 'Hours equal to the total annual program hours per grade level set for approved private schools.',
        assessmentRequirement: 'Each year, a standardized achievement test approved by the State Board of Education, or an assessment by a certificated person.',
        recordkeepingRequirement: 'Keep test scores or annual assessments and immunization records, and forward them (with any other instructional records) if your child transfers to a school.',
        teacherQualifications: 'The parent must be supervised by a certificated person, have 45 college quarter credit hours (or the semester equivalent), complete a course in home-based instruction, or be deemed qualified by the local superintendent.'
      }
    ],
    noticeRequirement: 'File declaration of intent by September 15 or within two weeks of starting. File annually.',
    subjects: ['Occupational Education', 'Science', 'Mathematics', 'Language', 'Social Studies', 'History', 'Health', 'Reading', 'Writing', 'Spelling', 'Art', 'Music'],
    instructionRequirement: 'Hours equal to the total annual program hours per grade level set for approved private schools.',
    assessmentRequirement: 'Each year, a standardized achievement test approved by the State Board of Education, or an assessment by a certificated person.',
    recordkeepingRequirement: 'Keep test scores or annual assessments and immunization records, and forward them (with any other instructional records) if your child transfers to a school.',
    teacherQualifications: 'The parent must be supervised by a certificated person, have 45 college quarter credit hours (or the semester equivalent), complete a course in home-based instruction, or be deemed qualified by the local superintendent.',
    submissionForReview: 'Annual standardized test scores or certificated assessments are kept in the child\'s permanent records and forwarded if the child transfers to a school. They are not filed with the district for routine review.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'required', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Revised Code of Washington 28A.200.010',
        url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=28A.200.010',
        description: 'Parent duties: annual declaration by September 15, records, and annual testing',
        primary: true,
        supports: ['noticeRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'submissionForReview']
      },
      {
        title: 'Revised Code of Washington 28A.225.010',
        url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=28A.225.010',
        description: 'Home-based instruction: required subjects, hours, and parent qualifications',
        supports: ['subjects', 'instructionRequirement', 'teacherQualifications']
      },
      {
        title: 'Washington Office of Superintendent of Public Instruction Home-Based Instruction',
        url: 'https://ospi.k12.wa.us/student-success/learning-alternatives/home-based-instruction',
        description: 'Official home-based instruction page'
      }
    ],
    lastReviewed: '2026-12-02'
  },
  {
    state: 'West Virginia',
    slug: 'west-virginia',
    abbreviation: 'WV',
    summary: 'West Virginia requires a one-time notice of intent, instruction in five core subjects, an annual academic assessment, and an instructor with a high school diploma or equivalent.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Home instruction after a one-time notice to the county superintendent (Section 18-8-1).',
        noticeRequirement: 'One-time notice of intent.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Science', 'Social Studies'],
        instructionRequirement: 'No set instructional year.',
        assessmentRequirement: 'Annual assessment; submit results for grades 3, 5, 8, and 11 by June 30.',
        teacherQualifications: 'High school diploma or equivalent, or a post-secondary degree or certificate.'
      }
    ],
    noticeRequirement: 'Give the county superintendent a one-time notice of intent with each child\'s name, address, and age and an assurance of instruction in the required subjects. If the child is enrolled in public school, file on or before the day home instruction begins.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Science', 'Social Studies'],
    instructionRequirement: 'No set instructional year.',
    assessmentRequirement: 'Obtain an academic assessment every year (standardized test, public school testing, portfolio review by a certified teacher, or an agreed alternative). Submit results for grades 3, 5, 8, and 11 to the county superintendent by June 30.',
    recordkeepingRequirement: 'No specific state requirements, but records are recommended.',
    teacherQualifications: 'The instructor must submit evidence of a high school diploma or equivalent, or a post-secondary degree or certificate.',
    submissionForReview: 'Academic assessment results for grades 3, 5, 8, and 11 must be submitted to the county superintendent by June 30.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'required', recordkeepingRequirement: 'none', teacherQualifications: 'required', submissionForReview: 'required' },
    programApproval: 'none',
    sources: [
      {
        title: 'West Virginia Department of Education Homeschool State Code',
        url: 'https://wvde.us/academics/school-choice/homeschool-state-code',
        description: 'Official page summarizing Section 18-8-1: notice, subjects, credentials, and assessment',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'West Virginia Code Section 18-8-1',
        url: 'https://code.wvlegislature.gov/18-8-1/',
        description: 'Compulsory school attendance and home instruction'
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['recordkeepingRequirement']
  },
  {
    state: 'Wisconsin',
    slug: 'wisconsin',
    abbreviation: 'WI',
    summary: 'Wisconsin requires parents to file an annual enrollment statement with the Department of Public Instruction. Instruction must be provided in required subjects, but there are no testing or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home-Based Private Educational Program',
        description: 'Parents operate a home-based private educational program.',
        noticeRequirement: 'File the PI-1206 Homeschool Enrollment Report with the Wisconsin Department of Public Instruction every school year.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science', 'Health'],
        instructionRequirement: 'At least 875 hours per year.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File the PI-1206 Homeschool Enrollment Report with the Wisconsin Department of Public Instruction every school year.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science', 'Health'],
    instructionRequirement: 'At least 875 hours per year.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments beyond the annual PI-1206 Homeschool Enrollment Report.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'required', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Wisconsin Department of Public Instruction Home-Based Private Educational Programs',
        url: 'https://dpi.wi.gov/parental-education-options/home-based',
        description: 'Official page: PI-1206 each year, 875 hours, and six subject areas; no plan or assessment filing for review',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'submissionForReview']
      },
      {
        title: 'Wisconsin Statutes Section 118.165',
        url: 'https://docs.legis.wisconsin.gov/statutes/statutes/118/165',
        description: 'Private school criteria: 875 hours and sequentially progressive curriculum',
        supports: ['subjects', 'instructionRequirement']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Wyoming',
    slug: 'wyoming',
    abbreviation: 'WY',
    summary: 'Wyoming requires a home-based educational program to teach a basic academic program of reading, writing, mathematics, civics, history, literature, and science. No yearly curriculum filing is required.',
    legalOptions: [
      {
        name: 'Home-Based Educational Program',
        description: 'Parents provide a home-based educational program that follows a basic academic curriculum. Since July 1, 2025 (House Bill 46), the curriculum is no longer submitted to the local school board.',
        noticeRequirement: 'No annual filing is required by Section 21-4-102. If you withdraw a child under 18 without notifying the district of a home-based program, you must meet in person with a district counselor or administrator to consent to the withdrawal.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Civics', 'History', 'Literature', 'Science'],
        instructionRequirement: 'No minimum days or hours are set by state law for a home-based educational program.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No annual filing is required by Section 21-4-102. If you withdraw a child under 18 without notifying the district of a home-based program, you must meet in person with a district counselor or administrator to consent to the withdrawal.',
    subjects: ['Reading', 'Writing', 'Mathematics', 'Civics', 'History', 'Literature', 'Science'],
    instructionRequirement: 'No minimum days or hours are set by state law for a home-based educational program.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    submissionForReview: 'No submission of plans, reports, portfolios, or assessments to a public official under current home-based education law.',
    requires: { noticeRequirement: 'none', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'none', teacherQualifications: 'none', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Wyoming Statutes Title 21',
        url: 'https://wyoleg.gov/statutes/compress/title21.pdf',
        description: 'Sections 21-4-101 and 21-4-102: basic academic program subjects, home-based program rule, and withdrawal',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'submissionForReview']
      },
      {
        title: 'Wyoming Department of Education Homeschooling',
        url: 'https://edu.wyoming.gov/parents/homeschooling/',
        description: 'Official homeschooling page; basic academic curriculum, and no day or hour number; notes that since July 1, 2025 the curriculum is no longer submitted to the district',
        supports: ['instructionRequirement']
      },
      {
        title: 'Wyoming House Bill 46 (2025), Enrolled Act',
        url: 'https://www.wyoleg.gov/2025/Enroll/HB0046.pdf',
        description: 'Removed the annual curriculum submission to the local school board, effective July 1, 2025',
        supports: ['noticeRequirement']
      }
    ],
    lastReviewed: '2026-12-02',
    unverifiedItems: ['assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'District of Columbia',
    slug: 'district-of-columbia',
    abbreviation: 'DC',
    summary: 'The District of Columbia requires a Notification of Intent to Homeschool at least 15 business days before starting and a continuation notice by August 15 each year. Instruction must cover eight subject areas, parents keep a portfolio for at least one year, and the instructing parent needs a high school diploma or equivalent, or a waiver.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents homeschool after notifying the Office of the State Superintendent of Education.',
        noticeRequirement: 'Notification of Intent at least 15 business days before starting; continuation notice by August 15 each year.',
        subjects: ['Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Art', 'Music', 'Health', 'Physical Education'],
        instructionRequirement: 'Thorough and regular instruction of sufficient duration.',
        assessmentRequirement: 'Portfolio available for review on request.',
        recordkeepingRequirement: 'Keep a portfolio for at least one year.',
        teacherQualifications: 'High school diploma or equivalent, or a waiver.'
      }
    ],
    noticeRequirement: 'File a Notification of Intent to Homeschool with the Office of the State Superintendent of Education at least 15 business days before starting, and a Notification of Homeschool Continuation by August 15 each following year.',
    subjects: ['Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Art', 'Music', 'Health', 'Physical Education'],
    instructionRequirement: 'Thorough and regular instruction of sufficient duration. No minimum hours or days.',
    assessmentRequirement: 'No testing required. The Office of the State Superintendent of Education may review the portfolio on request.',
    recordkeepingRequirement: 'Keep a portfolio of the student\'s work and materials for at least one year and make it available for review on request.',
    teacherQualifications: 'The parent must have a high school diploma or its equivalent, or petition for a waiver.',
    submissionForReview: 'The portfolio is kept for at least one year and made available for review only if the Office of the State Superintendent of Education requests it. There is no routine filing of plans, reports, or assessments.',
    requires: { noticeRequirement: 'required', subjects: 'required', instructionRequirement: 'none', assessmentRequirement: 'none', recordkeepingRequirement: 'required', teacherQualifications: 'required', submissionForReview: 'none' },
    programApproval: 'none',
    sources: [
      {
        title: 'Office of the State Superintendent of Education Homeschooling',
        url: 'https://osse.dc.gov/page/homeschooling-district-local-requirements',
        description: 'Official homeschool page: notification, subjects, portfolio, and parent requirements',
        primary: true,
        supports: ['noticeRequirement', 'subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications', 'submissionForReview']
      },
      {
        title: 'DC Code Section 38-202',
        url: 'https://code.dccouncil.gov/us/dc/council/code/sections/38-202',
        description: 'District of Columbia compulsory attendance law'
      }
    ],
    lastReviewed: '2026-12-02'
  }
]

// State counts for these categories are computed from each state's `requires` entry (see counts.ts).
const commonRequirements: HomeschoolData['commonRequirements'] = [
  {
    field: 'noticeRequirement',
    category: 'Notice to State or Local Authority',
    description: 'Parents notify or register with the state education agency, the local school district, or the superintendent, often once a year. The notice usually includes the names and ages of the children.'
  },
  {
    field: 'subjects',
    category: 'Required Subjects',
    description: 'The law names subjects that must be taught, such as reading, mathematics, science, and social studies, or requires the subjects taught in public schools.'
  },
  {
    field: 'instructionRequirement',
    category: 'Minimum Instruction Days or Hours',
    description: 'The law sets a minimum number of instruction days or hours, or a term that matches the public school year.'
  },
  {
    field: 'recordkeepingRequirement',
    category: 'Recordkeeping',
    description: 'Parents must keep attendance records, a portfolio of student work, test results, or other documentation of the program.'
  },
  {
    field: 'assessmentRequirement',
    category: 'Assessment or Testing',
    description: 'Students take a standardized test or receive another evaluation of their progress, from every year to only certain grades.'
  },
  {
    field: 'teacherQualifications',
    category: 'Parent Qualifications',
    description: 'The teaching parent must hold a credential such as a high school diploma or a GED certificate, or meet one of several qualification options.'
  },
  {
    field: 'submissionForReview',
    category: 'Submission for Official Review',
    description: 'The family must submit plans, progress reports, portfolios, test results, or evaluations to a public official or school district for review. Filing a plain notice of intent does not count.'
  }
]

const disclaimer = `The information provided on this page is for general informational purposes only and does not constitute legal advice. Homeschool laws and regulations change frequently, and requirements may vary by local school district. Always verify current requirements with your state department of education and consult the official statutes and regulations. Consider consulting with a qualified attorney or homeschool organization for guidance specific to your situation. Lesson Hollow is not responsible for any errors or omissions in this information.`

const states: StateRequirement[] = stateRecords.map(withComputedRegulation)

export const homeschoolData: HomeschoolData = {
  states,
  disclaimer,
  commonRequirements
}

export function getStateBySlug(slug: string): StateRequirement | undefined {
  return states.find(s => s.slug === slug)
}

export function getAllStates(): StateRequirement[] {
  return states
}

export function getStateByAbbreviation(abbr: string): StateRequirement | undefined {
  return states.find(s => s.abbreviation.toLowerCase() === abbr.toLowerCase())
}
