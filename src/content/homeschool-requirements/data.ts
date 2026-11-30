import type { StateRequirement, HomeschoolData } from './types'

const states: StateRequirement[] = [
  {
    state: 'Alabama',
    slug: 'alabama',
    abbreviation: 'AL',
    regulatoryLevel: 'low',
    summary: 'Alabama offers two primary homeschooling options: operating as a church school or using a private tutor. Church schools must file a notice with the state, while private tutors must be certified teachers.',
    legalOptions: [
      {
        name: 'Church School',
        description: 'Operate under a church school or church school covering. This is the most common option for Alabama homeschoolers.',
        noticeRequirement: 'File enrollment and attendance forms with the local superintendent by the first school day of each year.',
        subjects: ['Reading', 'Spelling', 'Writing', 'Arithmetic', 'English', 'Geography', 'History of the United States', 'Science', 'Health', 'Physical Education', 'Alabama History'],
        instructionRequirement: 'Instruction between 8:00 AM and 4:00 PM for the same number of days as public schools (typically 180 days).',
        recordkeepingRequirement: 'Maintain attendance records. Keep records for the current and preceding year.',
        teacherQualifications: 'No specific qualifications required for instructors at church schools.'
      },
      {
        name: 'Private Tutor',
        description: 'Instruction by a private tutor who meets state certification requirements.',
        noticeRequirement: 'No formal notice required to the state.',
        subjects: ['Reading', 'Spelling', 'Writing', 'Arithmetic', 'English', 'Geography', 'History of the United States', 'Science', 'Health', 'Physical Education', 'Alabama History'],
        instructionRequirement: '140 hours of instruction per year.',
        recordkeepingRequirement: 'Maintain attendance records.',
        teacherQualifications: 'Tutor must hold a certificate issued by the State Superintendent of Education.'
      }
    ],
    noticeRequirement: 'Church schools must file enrollment and attendance forms with the local superintendent annually. Private tutors have no state notice requirement.',
    subjects: ['Reading', 'Spelling', 'Writing', 'Arithmetic', 'English', 'Geography', 'History of the United States', 'Science', 'Health', 'Physical Education', 'Alabama History'],
    instructionRequirement: 'Church schools: same days as public schools during 8:00 AM to 4:00 PM. Private tutors: 140 hours per year.',
    assessmentRequirement: 'No standardized testing or assessment required by the state.',
    recordkeepingRequirement: 'Maintain attendance records. Church schools must keep records for the current year and preceding year.',
    teacherQualifications: 'No qualifications required for church school instructors. Private tutors must be state certified.',
    sources: [
      {
        title: 'Code of Alabama Section 16-28-3',
        url: 'https://alison.legislature.state.al.us/code-of-alabama?section=16-28-3',
        description: 'Alabama compulsory attendance law, including church school and private tutor options (see sections 16-28-1 through 16-28-7)'
      },
      {
        title: 'Alabama State Department of Education Home Schooling Information',
        url: 'https://instructional-services.alsde.edu/homeschool',
        description: 'Official state education department homeschool information'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Alaska',
    slug: 'alaska',
    abbreviation: 'AK',
    regulatoryLevel: 'low',
    summary: 'Alaska has minimal homeschool regulations. Parents may homeschool without filing notice, using any curriculum, and without testing requirements. Alaska also offers correspondence study programs through the public school system.',
    legalOptions: [
      {
        name: 'Home School (Independent)',
        description: 'Operate independently without oversight from the state.',
        noticeRequirement: 'No notice to the state is required.',
        instructionRequirement: 'No specific hour or day requirements.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No qualifications required.'
      },
      {
        name: 'Correspondence Study Program',
        description: 'Enroll in a state-approved correspondence program through a local school district. Students remain enrolled in the public school system.',
        noticeRequirement: 'Enrollment through participating school district.',
        instructionRequirement: 'Follows the correspondence program requirements.',
        assessmentRequirement: 'Students participate in statewide assessments as public school students.',
        teacherQualifications: 'Parents work with certified teachers provided by the program.'
      }
    ],
    noticeRequirement: 'No notice required for independent homeschooling.',
    subjects: ['No specific subjects mandated for independent homeschoolers.'],
    instructionRequirement: 'No minimum hours or days required for independent homeschoolers.',
    assessmentRequirement: 'No testing required for independent homeschoolers. Correspondence program students participate in statewide assessments.',
    recordkeepingRequirement: 'No state-mandated recordkeeping for independent homeschoolers.',
    teacherQualifications: 'No qualifications required.',
    sources: [
      {
        title: 'Alaska Statutes Section 14.30.010',
        url: 'https://www.akleg.gov/basis/statutes.asp?media=print&secStart=14.30.010&secEnd=14.30.010',
        description: 'Alaska compulsory education statute and homeschool exemption'
      },
      {
        title: 'Alaska Department of Education and Early Development Alternative Schooling Options',
        url: 'https://education.alaska.gov/alaskan_schools/schooloptions',
        description: 'Official state education department homeschool and correspondence options'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Arizona',
    slug: 'arizona',
    abbreviation: 'AZ',
    regulatoryLevel: 'low',
    summary: 'Arizona requires only a one-time affidavit of intent to homeschool filed with the county school superintendent. There are no testing, curriculum, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Primary homeschool option in Arizona with minimal requirements.',
        noticeRequirement: 'File an affidavit of intent with the county school superintendent within 30 days of beginning homeschool instruction.',
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No qualifications required.'
      }
    ],
    noticeRequirement: 'File a one-time affidavit of intent with the county school superintendent within 30 days of beginning homeschool.',
    subjects: ['No specific subjects mandated by the state.'],
    instructionRequirement: 'No minimum hours or days required.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping, though keeping records is recommended.',
    teacherQualifications: 'No qualifications required.',
    sources: [
      {
        title: 'Arizona Revised Statutes Section 15-802',
        url: 'https://www.azleg.gov/ars/15/00802.htm',
        description: 'Arizona school attendance and homeschool exemption statute'
      },
      {
        title: 'Arizona Department of Education Homeschool Information',
        url: 'https://www.azed.gov/parents',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Arkansas',
    slug: 'arkansas',
    abbreviation: 'AR',
    regulatoryLevel: 'low',
    summary: 'Arkansas requires parents to file a notice of intent to homeschool with the local superintendent each year. No specific curriculum, testing, or teacher qualifications are required.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard homeschool option in Arkansas.',
        noticeRequirement: 'File a notice of intent with the local superintendent by August 15 each year (or within 30 days of withdrawing from school).',
        instructionRequirement: 'No minimum hours or days specified by state law.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No qualifications required.'
      }
    ],
    noticeRequirement: 'File annual notice of intent with the local school superintendent by August 15 or within 30 days of withdrawing from school.',
    subjects: ['No specific subjects mandated by the state.'],
    instructionRequirement: 'No minimum hours or days required.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No qualifications required.',
    sources: [
      {
        title: 'Arkansas Code Section 6-15-503',
        url: 'https://advance.lexis.com/documentpage/?pdmfid=1000516&crid=48f42d71-9c14-4c49-af8d-9f49a3d44f3b',
        description: 'Arkansas home school statute'
      },
      {
        title: 'Arkansas Department of Education Home School Information',
        url: 'https://dese.ade.arkansas.gov/Offices/office-of-school-choice-and-parent-empowerment/home-schools/notice-of-intent',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'California',
    slug: 'california',
    abbreviation: 'CA',
    regulatoryLevel: 'moderate',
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
        description: 'Enroll in a private school satellite program that provides curriculum and oversight.',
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
    sources: [
      {
        title: 'California Education Code Sections 48222 and 33190',
        url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=48222&lawCode=EDC',
        description: 'California compulsory education and private school exemption statutes'
      },
      {
        title: 'California Department of Education Private Schools FAQ',
        url: 'https://www.cde.ca.gov/sp/ps/homeschool.asp',
        description: 'Official CDE page on homeschooling and private school affidavit'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Colorado',
    slug: 'colorado',
    abbreviation: 'CO',
    regulatoryLevel: 'moderate',
    summary: 'Colorado requires parents to submit a notice of intent to homeschool and to have students tested or evaluated at grades 3, 5, 7, 9, and 11. Parents may also operate as a private school, which has different requirements.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard homeschool option with notification and periodic assessment requirements.',
        noticeRequirement: 'Submit written notice of intent to the local school district 14 days before starting homeschool and annually thereafter.',
        subjects: ['Reading', 'Writing', 'Speaking', 'Mathematics', 'History', 'Civics', 'Literature', 'Science'],
        instructionRequirement: 'At least 172 days of instruction per year, averaging 4 hours per day.',
        assessmentRequirement: 'Students must be tested or evaluated at grades 3, 5, 7, 9, and 11. Scores must be submitted to the school district.',
        recordkeepingRequirement: 'Maintain attendance records and immunization records. Keep test results and other documentation.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Private School',
        description: 'Operate as a private school exempt from compulsory attendance.',
        noticeRequirement: 'No notice to the state required.',
        instructionRequirement: 'No specific requirements.',
        assessmentRequirement: 'No testing required.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Submit written notice of intent 14 days before starting and annually thereafter.',
    subjects: ['Reading', 'Writing', 'Speaking', 'Mathematics', 'History', 'Civics', 'Literature', 'Science'],
    instructionRequirement: 'At least 172 days per year, averaging 4 hours per day.',
    assessmentRequirement: 'Students must be tested or evaluated at grades 3, 5, 7, 9, and 11.',
    recordkeepingRequirement: 'Maintain attendance records, immunization records, and test results for two years.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Colorado Revised Statutes Section 22-33-104.5',
        url: 'https://leg.colorado.gov/sites/default/files/images/olls/crs2023-title-22.pdf',
        description: 'Colorado home-based education statute'
      },
      {
        title: 'Colorado Department of Education Homeschool Information',
        url: 'https://www.cde.state.co.us/choice/homeschool',
        description: 'Official CDE homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Connecticut',
    slug: 'connecticut',
    abbreviation: 'CT',
    regulatoryLevel: 'low',
    summary: 'Connecticut does not require parents to notify the state before homeschooling. Instruction must be provided in required subjects, but there is no testing, approval, or reporting required.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide instruction equivalent to public school education.',
        noticeRequirement: 'No notice to the state is required. Some local districts may request voluntary notice.',
        subjects: ['Reading', 'Writing', 'Spelling', 'English Grammar', 'Geography', 'Arithmetic', 'United States History', 'Citizenship (including a study of the town, state, and federal governments)'],
        instructionRequirement: 'Instruction must be "equivalent" to public school instruction. No minimum hours specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping, though maintaining records is recommended.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No state notice required.',
    subjects: ['Reading', 'Writing', 'Spelling', 'English Grammar', 'Geography', 'Arithmetic', 'United States History', 'Citizenship (including study of town, state, and federal governments)'],
    instructionRequirement: 'Instruction must be equivalent to public school instruction.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Connecticut General Statutes Section 10-184',
        url: 'https://www.cga.ct.gov/current/pub/chap_168.htm#sec_10-184',
        description: 'Connecticut compulsory education and home instruction statute'
      },
      {
        title: 'Connecticut State Department of Education Homeschooling Information',
        url: 'https://portal.ct.gov/sde/homeschooling/homeschooling-in-connecticut',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['noticeRequirement', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Delaware',
    slug: 'delaware',
    abbreviation: 'DE',
    regulatoryLevel: 'moderate',
    summary: 'Delaware allows homeschooling through several options including operating as a single-family private school, joining a multi-family school association, or enrolling with the local school district. Each option has different reporting requirements.',
    legalOptions: [
      {
        name: 'Single-Family School',
        description: 'Operate as a private school for your family only.',
        noticeRequirement: 'Report enrollment to the Delaware Department of Education annually by July 31.',
        subjects: ['English Language Arts', 'Mathematics', 'Science', 'Social Studies'],
        instructionRequirement: 'School year must be at least 180 days.',
        recordkeepingRequirement: 'Maintain attendance records.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Multi-Family School Association',
        description: 'Join a homeschool association that operates as a private school.',
        noticeRequirement: 'The association reports enrollment to the state.',
        subjects: ['English Language Arts', 'Mathematics', 'Science', 'Social Studies'],
        instructionRequirement: 'School year must be at least 180 days.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Home School Through Local District',
        description: 'Enroll with the local school district for oversight.',
        noticeRequirement: 'File written notification with the local superintendent.',
        subjects: ['English Language Arts', 'Mathematics', 'Science', 'Social Studies'],
        assessmentRequirement: 'May be required to demonstrate satisfactory progress.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Report enrollment to the Delaware Department of Education annually by July 31 (single-family schools).',
    subjects: ['English Language Arts', 'Mathematics', 'Science', 'Social Studies'],
    instructionRequirement: 'At least 180 days of instruction per year.',
    assessmentRequirement: 'No standardized testing required for single-family or multi-family schools.',
    recordkeepingRequirement: 'Maintain attendance records.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Delaware Code Title 14 Section 2703A',
        url: 'https://delcode.delaware.gov/title14/c027/sc01/index.html',
        description: 'Delaware home school statute'
      },
      {
        title: 'Delaware Department of Education Home School Program',
        url: 'https://education.delaware.gov/families/k12/homeschools-and-private-schools/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Florida',
    slug: 'florida',
    abbreviation: 'FL',
    regulatoryLevel: 'moderate',
    summary: 'Florida offers two main homeschool options: registering with the local school superintendent or enrolling in a private school. Registered homeschoolers must provide annual evaluation of student progress.',
    legalOptions: [
      {
        name: 'Home Education Program',
        description: 'Register with the local school superintendent and provide annual evaluation.',
        noticeRequirement: 'File a notice of intent with the county superintendent within 30 days of beginning homeschool.',
        instructionRequirement: 'No minimum hours or days specified, but instruction must be provided sequentially and progressively.',
        assessmentRequirement: 'Annual evaluation required. Options include: standardized test, evaluation by certified teacher, evaluation by psychologist, or other agreed method.',
        recordkeepingRequirement: 'Maintain a portfolio of records and materials (logs, writing samples, worksheets, workbooks). Portfolio must be preserved for two years.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Private School Enrollment',
        description: 'Enroll in a private school that offers a home education program.',
        noticeRequirement: 'No separate notice to the state required.',
        assessmentRequirement: 'Follows the private school requirements.',
        teacherQualifications: 'Follows the private school requirements.'
      }
    ],
    noticeRequirement: 'File notice of intent with county superintendent within 30 days of beginning homeschool.',
    subjects: ['No specific subjects mandated, but instruction must be "sequentially progressive."'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Annual evaluation required through one of several approved methods.',
    recordkeepingRequirement: 'Maintain a portfolio of records for two years. Submit annual evaluation to superintendent.',
    teacherQualifications: 'No specific qualifications required.',
    additionalNotes: 'File notice of termination with superintendent when homeschool program ends.',
    sources: [
      {
        title: 'Florida Statutes Section 1002.41',
        url: 'http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=1000-1099/1002/Sections/1002.41.html',
        description: 'Florida home education statute'
      },
      {
        title: 'Florida Department of Education Home Education',
        url: 'https://www.fldoe.org/schools/school-choice/home-edu/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Georgia',
    slug: 'georgia',
    abbreviation: 'GA',
    regulatoryLevel: 'moderate',
    summary: 'Georgia requires homeschool parents to submit a declaration of intent and provide instruction in required subjects. Students must take a standardized test every three years starting at the end of third grade.',
    legalOptions: [
      {
        name: 'Home Study Program',
        description: 'Standard homeschool option with annual declaration and periodic testing.',
        noticeRequirement: 'Submit a Declaration of Intent to the local superintendent within 30 days of starting homeschool and by September 1 each year thereafter.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
        assessmentRequirement: 'Students must take a standardized test every three years starting at the end of third grade. Parents retain results.',
        recordkeepingRequirement: 'Maintain attendance records. Write and retain an annual progress report for each student.',
        teacherQualifications: 'Parents must have at least a high school diploma or General Educational Development (GED) diploma.'
      }
    ],
    noticeRequirement: 'Submit Declaration of Intent within 30 days of starting and by September 1 annually.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
    assessmentRequirement: 'Standardized test every three years starting at end of third grade. Parents retain results.',
    recordkeepingRequirement: 'Maintain attendance records and annual progress reports for each student.',
    teacherQualifications: 'Parent must have a high school diploma or GED.',
    sources: [
      {
        title: 'Official Code of Georgia Section 20-2-690',
        url: 'https://www.lexisnexis.com/hottopics/gacode',
        description: 'Free public access to the Official Code of Georgia through LexisNexis (home study programs)'
      },
      {
        title: 'Georgia Department of Education Home School Information',
        url: 'https://gadoe.org/parent-family-resources/home-school/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Hawaii',
    slug: 'hawaii',
    abbreviation: 'HI',
    regulatoryLevel: 'moderate',
    summary: 'Hawaii requires parents to submit a notice of intent to homeschool and to maintain records. Students must participate in annual standardized testing or submit an annual progress report prepared by a certified teacher.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard homeschool program with notification and reporting requirements.',
        noticeRequirement: 'Submit a notice of intent to the principal of the local public school before starting homeschool.',
        subjects: ['Curriculum must be "structured and based on educational objectives."'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Annual assessment required by third grade through twelfth grade. Options: standardized test, written evaluation by certified teacher, or other assessment approved by principal.',
        recordkeepingRequirement: 'Maintain a record of the planned curriculum.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Submit notice of intent to local public school principal before starting homeschool.',
    subjects: ['Curriculum must be "structured and based on educational objectives."'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Annual assessment required for grades 3-12 through approved methods.',
    recordkeepingRequirement: 'Maintain a record of the planned curriculum.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Hawaii Revised Statutes Section 302A-1132',
        url: 'https://www.capitol.hawaii.gov/hrscurrent/Vol05_Ch0261-0319/HRS0302A/HRS_0302A-1132.htm',
        description: 'Hawaii compulsory attendance and home schooling statute'
      },
      {
        title: 'Hawaii Department of Education Homeschool',
        url: 'https://hawaiipublicschools.org/enrolling-in-school/homeschool/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Idaho',
    slug: 'idaho',
    abbreviation: 'ID',
    regulatoryLevel: 'low',
    summary: 'Idaho has no homeschool-specific statute. Parents must provide instruction in subjects comparable to public schools, but there is no notice, approval, testing, or specific teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide instruction comparable to public schools.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Subjects commonly taught in public schools'],
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Subjects commonly taught in public schools (not specifically enumerated by statute)'],
    instructionRequirement: 'Instruction must be "comparable" to public school instruction.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Idaho Code Section 33-202',
        url: 'https://legislature.idaho.gov/statutesrules/idstat/Title33/T33CH2/SECT33-202/',
        description: 'Idaho school attendance statute'
      },
      {
        title: 'Idaho State Department of Education Home School',
        url: 'https://www.sde.idaho.gov/about-us/departments/school-choice/home-school/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Illinois',
    slug: 'illinois',
    abbreviation: 'IL',
    regulatoryLevel: 'low',
    summary: 'Illinois treats homeschools as private schools. There is no registration, notification, or approval required. Instruction must be provided in English in the branches of education taught in public schools.',
    legalOptions: [
      {
        name: 'Private School (Home School)',
        description: 'Homeschools are considered private schools in Illinois.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Language Arts', 'Mathematics', 'Biological and Physical Sciences', 'Social Sciences', 'Fine Arts', 'Physical Development and Health'],
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Language Arts', 'Mathematics', 'Biological and Physical Sciences', 'Social Sciences', 'Fine Arts', 'Physical Development and Health'],
    instructionRequirement: 'Instruction must be in English and cover required subjects.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Illinois Compiled Statutes 105 ILCS 5/26-1',
        url: 'https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=010500050K26-1',
        description: 'Illinois compulsory attendance statute'
      },
      {
        title: 'Illinois State Board of Education Homeschooling',
        url: 'https://www.isbe.net/Pages/Homeschool.aspx',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Indiana',
    slug: 'indiana',
    abbreviation: 'IN',
    regulatoryLevel: 'low',
    summary: 'Indiana treats homeschools as private schools with minimal oversight. There is no registration or approval required. Instruction must be provided in English and be equivalent in time to public schools.',
    legalOptions: [
      {
        name: 'Non-Accredited Nonpublic School (Home School)',
        description: 'Homeschools operate as non-accredited nonpublic schools.',
        noticeRequirement: 'No notice to the state required.',
        instructionRequirement: 'Instruction must be equivalent in time to public school instruction (typically 180 days).',
        recordkeepingRequirement: 'Maintain attendance records.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['No specific subjects mandated by statute for non-accredited nonpublic schools.'],
    instructionRequirement: 'Instruction must be in English and equivalent in time to public schools.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'Maintain attendance records.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Indiana Code Section 20-33-2-28',
        url: 'https://iga.in.gov/laws/2024/ic/titles/20#20-33-2-28',
        description: 'Indiana compulsory attendance statute'
      },
      {
        title: 'Indiana Department of Education Nonpublic Schools',
        url: 'https://www.in.gov/doe/students/homeschool-information/',
        description: 'Official state education department page on nonpublic schools'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Iowa',
    slug: 'iowa',
    abbreviation: 'IA',
    regulatoryLevel: 'moderate',
    summary: 'Iowa offers multiple homeschool options with varying levels of oversight. Options include independent private instruction, competent private instruction with reporting, and dual enrollment with the public school system.',
    legalOptions: [
      {
        name: 'Independent Private Instruction (IPI)',
        description: 'Homeschool with minimal oversight. Parents must meet specific teacher qualifications.',
        noticeRequirement: 'File Form A (CPI/IPI Reporting Form) with the school district annually by September 1.',
        subjects: ['Mathematics', 'Reading and Language Arts', 'Science', 'Social Studies'],
        instructionRequirement: 'At least 148 days of instruction per year.',
        assessmentRequirement: 'No annual assessment required.',
        recordkeepingRequirement: 'Maintain records of instruction provided.',
        teacherQualifications: 'Instructor must be (1) licensed to teach in Iowa, (2) hold a teaching license from another state, or (3) have a bachelor\'s degree or higher.'
      },
      {
        name: 'Competent Private Instruction (CPI)',
        description: 'Homeschool under a licensed teacher or with annual assessment.',
        noticeRequirement: 'File Form A with the school district annually by September 1.',
        subjects: ['Mathematics', 'Reading and Language Arts', 'Science', 'Social Studies'],
        instructionRequirement: 'At least 148 days of instruction per year.',
        assessmentRequirement: 'Annual assessment required. Options include standardized test or portfolio evaluation.',
        recordkeepingRequirement: 'Maintain records of instruction provided.',
        teacherQualifications: 'If instructor is not licensed: must provide annual assessment or use a licensed teacher to supervise instruction.'
      },
      {
        name: 'Dual Enrollment',
        description: 'Students are enrolled part-time in public school while receiving home instruction.',
        noticeRequirement: 'Enrollment through local school district.',
        assessmentRequirement: 'Follows public school assessment requirements for enrolled courses.',
        teacherQualifications: 'Varies based on arrangement with school district.'
      }
    ],
    noticeRequirement: 'File Form A with school district annually by September 1.',
    subjects: ['Mathematics', 'Reading and Language Arts', 'Science', 'Social Studies'],
    instructionRequirement: 'At least 148 days of instruction per year.',
    assessmentRequirement: 'IPI: none required. CPI: annual assessment required.',
    recordkeepingRequirement: 'Maintain records of instruction provided.',
    teacherQualifications: 'IPI: licensed teacher or bachelor\'s degree. CPI: licensed teacher supervision or annual assessment.',
    sources: [
      {
        title: 'Iowa Code Section 299A',
        url: 'https://www.legis.iowa.gov/docs/code/299A.pdf',
        description: 'Iowa competent private instruction statute'
      },
      {
        title: 'Iowa Department of Education Competent Private Instruction',
        url: 'https://educateiowa.gov/pk-12/educational-choice/homeschooling',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Kansas',
    slug: 'kansas',
    abbreviation: 'KS',
    regulatoryLevel: 'low',
    summary: 'Kansas treats homeschools as non-accredited private schools. Parents must register the name and address of the school with the State Board of Education, but there are no curriculum, testing, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Non-Accredited Private School',
        description: 'Homeschools operate as non-accredited private schools.',
        noticeRequirement: 'Register the school name and address with the State Board of Education.',
        instructionRequirement: 'Instruction must be "substantially equivalent" to public school instruction. No minimum hours specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'Teachers must be "competent." No specific credentials required.'
      }
    ],
    noticeRequirement: 'Register school name and address with the State Board of Education.',
    subjects: ['No specific subjects mandated.'],
    instructionRequirement: 'Instruction must be "substantially equivalent" to public school instruction.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'Teachers must be "competent" (not defined by statute).',
    sources: [
      {
        title: 'Kansas Statutes Section 72-4345',
        url: 'https://www.ksrevisor.org/statutes/chapters/ch72/072_043_0045.html',
        description: 'Kansas compulsory attendance and private school statute'
      },
      {
        title: 'Kansas State Department of Education Nonaccredited Private Schools',
        url: 'https://www.ksde.gov/student-success/learning-alternatives/nonaccredited-private-schools',
        description: 'Official state education department page on private schools'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Kentucky',
    slug: 'kentucky',
    abbreviation: 'KY',
    regulatoryLevel: 'low',
    summary: 'Kentucky requires parents to notify the local board of education of their homeschool. Instruction must include required subjects, and parents must maintain attendance records, but there are no testing or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home school with minimal oversight.',
        noticeRequirement: 'Notify the local board of education annually with student name, age, address, and that instruction will be provided.',
        subjects: ['Reading', 'Writing', 'Spelling', 'Grammar', 'History', 'Mathematics', 'Civics'],
        instructionRequirement: 'At least 1,062 hours of instruction per year.',
        recordkeepingRequirement: 'Maintain attendance records and scholarship reports. Must submit names and ages of students to board of education annually.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Notify local board of education annually.',
    subjects: ['Reading', 'Writing', 'Spelling', 'Grammar', 'History', 'Mathematics', 'Civics'],
    instructionRequirement: 'At least 1,062 hours of instruction per year.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'Maintain attendance records and scholarship reports.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Kentucky Revised Statutes Section 159.030',
        url: 'https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=52929',
        description: 'Kentucky compulsory attendance statute'
      },
      {
        title: 'Kentucky Department of Education Home School',
        url: 'https://www.education.ky.gov/federal/Documents/Kentucky%20Homeschool%20Information%20Packet.pdf',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Louisiana',
    slug: 'louisiana',
    abbreviation: 'LA',
    regulatoryLevel: 'moderate',
    summary: 'Louisiana offers home study as an option that requires initial application and annual renewal. Parents must provide sustained curriculum of quality at least equal to public schools, and the state may require proof of a quality education.',
    legalOptions: [
      {
        name: 'Home Study Program',
        description: 'State-approved home study program with application process.',
        noticeRequirement: 'Submit an application for home study approval to the Louisiana Department of Education within 15 days of beginning homeschool. Renew annually.',
        subjects: ['Study of the Declaration of Independence and the United States Constitution', 'As for other subjects, curriculum must be of "quality at least equal to that offered by public schools"'],
        instructionRequirement: 'At least 180 days per year.',
        assessmentRequirement: 'State may request documentation of education quality.',
        recordkeepingRequirement: 'Maintain records sufficient to demonstrate quality of education.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Louisiana Board of Elementary and Secondary Education (BESE) Approved Home Study',
        description: 'Home study approved by the state board.',
        noticeRequirement: 'Submit application to BESE.',
        instructionRequirement: 'At least 180 days per year.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Submit application within 15 days of beginning homeschool. Renew annually.',
    subjects: ['Study of the Declaration of Independence and United States Constitution required. Other subjects must be of quality equal to public schools.'],
    instructionRequirement: 'At least 180 days per year.',
    assessmentRequirement: 'State may request documentation to verify quality of education.',
    recordkeepingRequirement: 'Maintain records sufficient to demonstrate educational quality.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Louisiana Revised Statutes Section 17:236',
        url: 'https://legis.la.gov/Legis/Law.aspx?d=80313',
        description: 'Louisiana compulsory school attendance statute'
      },
      {
        title: 'Louisiana Department of Education Home Study',
        url: 'https://www.louisianabelieves.com/schools/home-study',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Maine',
    slug: 'maine',
    abbreviation: 'ME',
    regulatoryLevel: 'moderate',
    summary: 'Maine requires parents to notify the local school superintendent annually and provide instruction in required subjects. Parents must provide annual assessment through one of several approved methods.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Standard home instruction option with notification and assessment requirements.',
        noticeRequirement: 'File written notice of intent with the local superintendent within 10 days of beginning homeschool. Submit updated notice annually.',
        subjects: ['English and Language Arts', 'Math', 'Science and Technology', 'Social Studies', 'Physical Education', 'Health Education', 'Library Skills', 'Fine Arts', 'Maine Studies (in one grade from grades 6-12)'],
        instructionRequirement: 'At least 175 days per year.',
        assessmentRequirement: 'Annual assessment required. Options include standardized testing, review by certified teacher, or other methods approved by commissioner.',
        recordkeepingRequirement: 'Maintain records of instruction and assessment results.',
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
    noticeRequirement: 'File written notice with superintendent within 10 days of starting and annually thereafter.',
    subjects: ['English and Language Arts', 'Math', 'Science and Technology', 'Social Studies', 'Physical Education', 'Health', 'Library Skills', 'Fine Arts', 'Maine Studies (grades 6-12)'],
    instructionRequirement: 'At least 175 days per year.',
    assessmentRequirement: 'Annual assessment required through approved methods.',
    recordkeepingRequirement: 'Maintain records of instruction and assessment results.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Maine Revised Statutes Title 20-A Section 5001-A',
        url: 'https://legislature.maine.gov/statutes/20-A/title20-Asec5001-A.html',
        description: 'Maine home instruction statute'
      },
      {
        title: 'Maine Department of Education Home Instruction',
        url: 'https://www.maine.gov/doe/schools/schoolops/homeinstruction',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Maryland',
    slug: 'maryland',
    abbreviation: 'MD',
    regulatoryLevel: 'moderate',
    summary: 'Maryland requires parents to notify the local superintendent at least 15 days before starting home instruction and to teach eight subject areas. Families either keep a portfolio that the local school system may review up to three times a year, or homeschool under the supervision of a church school or a state-approved nonpublic school.',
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
        name: 'Supervised by a Church School or Approved Nonpublic School',
        description: 'Homeschool under the supervision of a school operated by a bona fide church organization or a nonpublic school approved by the State Board of Education (COMAR 13A.10.01.05).',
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
    sources: [
      {
        title: 'COMAR 13A.10.01.01 Home Instruction Program',
        url: 'https://regs.maryland.gov/us/md/exec/comar/13A.10.01.01',
        description: 'Maryland home instruction regulation: notice, subjects, portfolio, and reviews'
      },
      {
        title: 'COMAR 13A.10.01.05 Home Instruction Under Supervision',
        url: 'https://regs.maryland.gov/us/md/exec/comar/13A.10.01.05',
        description: 'Maryland regulation for church school and approved nonpublic school supervision'
      },
      {
        title: 'Maryland State Department of Education Homeschooling',
        url: 'https://msde.maryland.gov/academics-0/home-instruction',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Massachusetts',
    slug: 'massachusetts',
    abbreviation: 'MA',
    regulatoryLevel: 'high',
    summary: 'Massachusetts requires parents to obtain approval from the local school committee or superintendent before beginning homeschool. Parents must submit an education plan and provide for periodic evaluation.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Home education program approved by the local school committee or superintendent.',
        noticeRequirement: 'Submit an education plan to the local school committee or superintendent for approval before beginning homeschool.',
        subjects: ['Reading', 'Writing', 'English Language and Grammar', 'Geography', 'Arithmetic', 'Drawing', 'Music', 'History and Constitution of the United States', 'Duties of Citizenship', 'Health (including CPR)', 'Physical Education', 'Good Behavior'],
        instructionRequirement: 'At least 180 days per year. Instruction during times similar to public school hours.',
        assessmentRequirement: 'Periodic evaluation as required by the local school committee. Methods may include standardized testing, progress reports, or portfolio review.',
        recordkeepingRequirement: 'Maintain records as required by the local school committee.',
        teacherQualifications: 'Parents must be competent to teach. Some districts may evaluate qualifications.'
      }
    ],
    noticeRequirement: 'Submit education plan for approval before beginning homeschool.',
    subjects: ['Reading', 'Writing', 'English Grammar', 'Geography', 'Arithmetic', 'Drawing', 'Music', 'U.S. History and Constitution', 'Citizenship', 'Health (including CPR)', 'Physical Education', 'Good Behavior'],
    instructionRequirement: 'At least 180 days per year during similar times as public schools.',
    assessmentRequirement: 'Periodic evaluation as determined by local school committee.',
    recordkeepingRequirement: 'Maintain records as required by local school committee.',
    teacherQualifications: 'Parent must be "competent" to teach. Local evaluation may apply.',
    additionalNotes: 'Massachusetts requires advance approval by the local school district. Requirements vary by district per the Charles case ruling. Contact local superintendent for specific requirements.',
    sources: [
      {
        title: 'Massachusetts General Laws Chapter 76 Section 1',
        url: 'https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXII/Chapter76/Section1',
        description: 'Massachusetts compulsory attendance statute'
      },
      {
        title: 'Massachusetts Department of Elementary and Secondary Education Home Schooling',
        url: 'https://www.doe.mass.edu/homeschool/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Michigan',
    slug: 'michigan',
    abbreviation: 'MI',
    regulatoryLevel: 'low',
    summary: 'Michigan allows homeschooling without registration or notification to the state. Parents must provide instruction in required subjects, but there are no testing, approval, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Parents provide home education without state oversight.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Mathematics', 'Reading', 'English', 'Science', 'Social Studies', 'U.S. Constitution', 'Michigan Constitution', 'Michigan History and Geography'],
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      },
      {
        name: 'Nonpublic School',
        description: 'Operate as a nonpublic school.',
        noticeRequirement: 'No state approval or notification required.',
        subjects: ['Mathematics', 'Reading', 'English', 'Science', 'Social Studies', 'U.S. Constitution', 'Michigan Constitution', 'Michigan History and Geography'],
        teacherQualifications: 'Teachers must be certified or meet other qualifications (some exemptions apply).'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Mathematics', 'Reading', 'English', 'Science', 'Social Studies', 'U.S. Constitution', 'Michigan Constitution', 'Michigan History and Geography'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No qualifications required for home education.',
    sources: [
      {
        title: 'Michigan Compiled Laws Section 380.1561',
        url: 'https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-380-1561',
        description: 'Michigan compulsory education statute'
      },
      {
        title: 'Michigan Department of Education Home Schooling',
        url: 'https://www.michigan.gov/mde/services/flexible-learning/options/nonpub-home/home-school-information/exemption-f-home-school',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['noticeRequirement', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement']
  },
  {
    state: 'Minnesota',
    slug: 'minnesota',
    abbreviation: 'MN',
    regulatoryLevel: 'moderate',
    summary: 'Minnesota requires parents to file an annual report with the local superintendent and provide instruction in required subjects. If the parent does not hold a baccalaureate degree, students must be tested annually.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard home school option with reporting and testing requirements.',
        noticeRequirement: 'File initial written notice with the superintendent by October 1 or within 15 days of withdrawing from school. File annual report by October 1 of each subsequent year.',
        subjects: ['Reading', 'Writing', 'Literature', 'Fine Arts', 'Math', 'Science', 'History', 'Geography', 'Government', 'Health', 'Physical Education'],
        instructionRequirement: 'No minimum hours or days specified by state law.',
        assessmentRequirement: 'Annual standardized testing required unless parent holds a baccalaureate degree (or higher). Results reported to superintendent.',
        recordkeepingRequirement: 'Maintain immunization records. Keep quarterly report cards if the parent does not hold a baccalaureate degree.',
        teacherQualifications: 'If parent holds a baccalaureate degree: no testing required. Otherwise: annual testing required.'
      }
    ],
    noticeRequirement: 'File written notice with superintendent by October 1 initially and annually thereafter.',
    subjects: ['Reading', 'Writing', 'Literature', 'Fine Arts', 'Math', 'Science', 'History', 'Geography', 'Government', 'Health', 'Physical Education'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Annual testing required unless parent has a baccalaureate degree or higher.',
    recordkeepingRequirement: 'Maintain immunization records. Keep quarterly report cards if parent lacks bachelor\'s degree.',
    teacherQualifications: 'No specific qualifications required, but testing exemption applies if parent holds a bachelor\'s degree.',
    sources: [
      {
        title: 'Minnesota Statutes Section 120A.22',
        url: 'https://www.revisor.mn.gov/statutes/cite/120A.22',
        description: 'Minnesota compulsory instruction statute'
      },
      {
        title: 'Minnesota Department of Education Homeschool',
        url: 'https://education.mn.gov/MDE/fam/nphs/index.htm',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Mississippi',
    slug: 'mississippi',
    abbreviation: 'MS',
    regulatoryLevel: 'low',
    summary: 'Mississippi requires parents to file a certificate of enrollment with the local school attendance officer. There are no specific curriculum, testing, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction with minimal state oversight.',
        noticeRequirement: 'File a certificate of enrollment with the local school attendance officer by September 15 each year.',
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File certificate of enrollment with school attendance officer by September 15 annually.',
    subjects: ['No specific subjects mandated by statute.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Mississippi Code Section 37-13-91',
        url: 'https://www.lexisnexis.com/hottopics/mscode/',
        description: 'Free public access to the Mississippi Code through LexisNexis (compulsory attendance and home instruction)'
      },
      {
        title: 'Mississippi Department of Education Home Schooling',
        url: 'https://mdek12.org/ocsa/home-school/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['subjects', 'instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'Missouri',
    slug: 'missouri',
    abbreviation: 'MO',
    regulatoryLevel: 'low',
    summary: 'Missouri requires parents to maintain certain records but has minimal oversight. There is no requirement to notify the state, and no testing or approval is required.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home school with minimal state oversight.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'At least 1,000 hours of instruction per year, with at least 600 hours in the five core subjects. At least 400 of the 600 hours must be at the regular home school location.',
        recordkeepingRequirement: 'Maintain records including a plan book, diary, or log of subjects and activities; a portfolio of samples or records of evaluations; and standardized test scores (if administered).',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: '1,000 hours per year with 600 hours in core subjects (400 at regular location).',
    assessmentRequirement: 'No testing required.',
    recordkeepingRequirement: 'Maintain plan book or log, portfolio of samples, and records of evaluations. Keep records until student reaches age 16.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Missouri Revised Statutes Section 167.031',
        url: 'https://revisor.mo.gov/main/OneSection.aspx?section=167.031',
        description: 'Missouri compulsory attendance statute'
      },
      {
        title: 'Missouri Department of Elementary and Secondary Education Home Schools',
        url: 'https://dese.mo.gov/transcripts-diplomas/homeschooling',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Montana',
    slug: 'montana',
    abbreviation: 'MT',
    regulatoryLevel: 'low',
    summary: 'Montana requires parents to file an annual notification with the county superintendent. There are no curriculum, testing, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents provide home instruction with annual notification.',
        noticeRequirement: 'File annual notification with the county superintendent of schools.',
        instructionRequirement: 'At least 180 days per year, 4 hours per day for grades 1-3 and 6 hours per day for grades 4-12.',
        recordkeepingRequirement: 'Maintain attendance and immunization records.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File annual notification with county superintendent.',
    subjects: ['No specific subjects mandated by statute.'],
    instructionRequirement: '180 days per year. 4 hours per day for grades 1-3; 6 hours per day for grades 4-12.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'Maintain attendance and immunization records.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Montana Code Annotated Section 20-5-109',
        url: 'https://mca.legmt.gov/bills/mca/title_0200/chapter_0050/part_0010/section_0090/0200-0050-0010-0090.html',
        description: 'Montana home school statute'
      },
      {
        title: 'Montana Code Annotated Section 20-5-111',
        url: 'https://mca.legmt.gov/bills/mca/title_0200/chapter_0050/part_0010/section_0110/0200-0050-0010-0110.html',
        description: 'Montana nonpublic and home school requirements'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Nebraska',
    slug: 'nebraska',
    abbreviation: 'NE',
    regulatoryLevel: 'low',
    summary: 'Nebraska requires parents to file a Statement of Election and Assurances with the Nebraska Department of Education by July 15 each year to operate an exempt (home) school. There is no testing, curriculum approval, or teaching certificate requirement, but people who teach or monitor instruction must not have certain felony convictions.',
    legalOptions: [
      {
        name: 'Exempt School (Home School)',
        description: 'Parents operate a home school as an exempt school, which Nebraska treats as a private school that is not state approved or accredited.',
        noticeRequirement: 'File the Statement of Election and Assurances with the Nebraska Department of Education, online or by mail, by July 15 each year. Families who move to Nebraska or leave an approved or accredited school after July 15 file when they begin (Rule 13).',
        subjects: ['Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Health'],
        instructionRequirement: 'At least 1,032 hours per year for elementary grades (K to 8) and 1,080 hours per year for secondary grades (9 to 12). Hours may be prorated for a mid-year start.',
        recordkeepingRequirement: 'No state-mandated recordkeeping. The Department advises keeping attendance records and a transcript, and immunization records or an exemption should be kept on file.',
        teacherQualifications: 'No teaching certificate or diploma required. Since July 18, 2026, people providing or monitoring instruction must not have been convicted of certain felony offenses listed in section 79-1601.'
      }
    ],
    noticeRequirement: 'File the Statement of Election and Assurances with the Nebraska Department of Education by July 15 each year.',
    subjects: ['Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Health'],
    instructionRequirement: '1,032 hours per year for elementary grades (K to 8); 1,080 hours per year for secondary grades (9 to 12).',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping. Keeping attendance, transcript, and immunization records is advised.',
    teacherQualifications: 'No teaching certificate or diploma required. Instructors must not have certain felony convictions (section 79-1601, effective July 18, 2026).',
    additionalNotes: 'The Department of Education no longer collects curriculum information (LB 1027, 2024). Rule 13 governing exempt schools took effect June 28, 2026.',
    sources: [
      {
        title: 'Nebraska Revised Statute 79-1601',
        url: 'https://nebraskalegislature.gov/laws/statutes.php?statute=79-1601',
        description: 'Nebraska exempt school statute'
      },
      {
        title: 'Nebraska Department of Education Exempt School (Home School) Program',
        url: 'https://www.education.ne.gov/fos/exempt-schools/',
        description: 'Official filing instructions, forms, Rule 13, and frequently asked questions'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Nevada',
    slug: 'nevada',
    abbreviation: 'NV',
    regulatoryLevel: 'moderate',
    summary: 'Nevada requires parents to file a notice of intent to homeschool with the local school district. Parents must provide instruction in required subjects and either file an educational plan or provide evidence of equivalent instruction.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Standard home school option with notification requirements.',
        noticeRequirement: 'File a notice of intent with the local school district within 10 days of beginning homeschool or withdrawing from school.',
        subjects: ['English (including Reading, Composition, and Writing)', 'Mathematics', 'Science', 'Social Studies (including History, Geography, Economics, and Government)'],
        instructionRequirement: 'At least 180 days per year. Time equivalent to public schools in required subjects.',
        recordkeepingRequirement: 'No state-mandated recordkeeping, but maintaining records is recommended.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File notice of intent with local school district within 10 days of beginning or withdrawing.',
    subjects: ['English (Reading, Composition, Writing)', 'Mathematics', 'Science', 'Social Studies (History, Geography, Economics, Government)'],
    instructionRequirement: '180 days per year with time equivalent to public schools in required subjects.',
    assessmentRequirement: 'No standardized testing required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Nevada Revised Statutes Section 392.070',
        url: 'https://www.leg.state.nv.us/nrs/NRS-392.html#NRS392Sec070',
        description: 'Nevada homeschool statute'
      },
      {
        title: 'Nevada Department of Education Homeschool Information',
        url: 'https://doe.nv.gov/family/homeschool/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'New Hampshire',
    slug: 'new-hampshire',
    abbreviation: 'NH',
    regulatoryLevel: 'low',
    summary: 'Since July 1, 2026, New Hampshire no longer requires home education notices, subjects, records, or annual evaluations. An optional declaration is needed only when withdrawing a child from public school or to use public school courses and programs.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Parents direct their child\'s education at home under RSA 193-A.',
        noticeRequirement: 'No notice required. An optional declaration of home education is required only when withdrawing from a public school or to access public school courses and programs (RSA 193-A:3).',
        subjects: ['No specific subjects required by state law.'],
        instructionRequirement: 'No minimum hours or days. Dates and hours do not need to match the district calendar.',
        assessmentRequirement: 'No evaluation or testing required.',
        recordkeepingRequirement: 'No records required.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required. A declaration is needed only when withdrawing from public school or to access public school programs.',
    subjects: ['No specific subjects required by state law.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No evaluation or testing required (annual evaluation repealed July 1, 2026).',
    recordkeepingRequirement: 'No records required.',
    teacherQualifications: 'No specific qualifications required.',
    additionalNotes: 'HB 1268 (2026) repealed the notice, subject, record, and annual evaluation requirements effective July 1, 2026. Parents may file an optional certificate of completion with the Department of Education.',
    sources: [
      {
        title: 'New Hampshire RSA 193-A',
        url: 'https://www.gencourt.state.nh.us/rsa/html/xv/193-a/193-a-mrg.htm',
        description: 'New Hampshire home education statute'
      },
      {
        title: 'New Hampshire Department of Education Home Education',
        url: 'https://www.education.nh.gov/who-we-are/division-of-education-and-analytic-resources/bureau-educational-opportunities/home-education',
        description: 'Official state education department home education page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'New Jersey',
    slug: 'new-jersey',
    abbreviation: 'NJ',
    regulatoryLevel: 'low',
    summary: 'New Jersey does not require parents to notify the state before homeschooling. Instruction must be equivalent to public school education, but there are no testing, curriculum approval, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide instruction equivalent to public school education.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Equivalent instruction to public schools. No specific subjects enumerated.'],
        instructionRequirement: 'No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Instruction must be "equivalent" to public school education (not specifically enumerated)'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'New Jersey Statutes 18A:38-25',
        url: 'https://lis.njleg.state.nj.us/nxt/gateway.dll?f=templates&fn=default.htm&vid=Publish:10.1048/Enu',
        description: 'New Jersey compulsory education statute'
      },
      {
        title: 'New Jersey Department of Education Homeschooling',
        url: 'https://www.nj.gov/education/safety/nontraditional/faq_homeschool.shtml',
        description: 'Official state education department homeschool FAQ'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['instructionRequirement', 'assessmentRequirement', 'recordkeepingRequirement', 'teacherQualifications']
  },
  {
    state: 'New Mexico',
    slug: 'new-mexico',
    abbreviation: 'NM',
    regulatoryLevel: 'low',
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
    sources: [
      {
        title: 'New Mexico Statutes Sections 22-1-2 and 22-1-2.1',
        url: 'https://nmonesource.com/nmos/nmsa/en/item/4368/index.do#!fragment/zoupio-_Toc140503526/BQCwhgziBcwMYgK4DsDWszIQewE4BUBTADwBdoAvbRABwEtsBaAfX2zgEYAWABgFYATABoA2YQEoANMmylCEAIqJCuAJ7QA5BskQARtmzYluAIZQmSMsCik5PAOTYExOvT2uARuoBy7K1r5EEMhShAAKCMYIOsbmVhB2jkJunt6+AUHBoQQJWqIQ4QjRJuaWCLYOTvH5fsquGjmxCeQAyqgA1kQANgDCgfEAsmShxJHRsQIywfnuhZklWiOBSqgAssgAIjAA4qtQSBubAHRa+5T2cCBgpBR02HcQAArGOMjGEISkEERaKABmYlOqAAHtRCNREN4oAtEv5AuJWME-g5KABHOAAVyw-mEzzmEEQ7AYCGYRBgTGQYMQiOhsOwGPmzjJiL0LHRADkMBhUNQsCh+EiAFqomAYxlgRnE5nIEDOcDw7DSTRaWJnXxYfEOJjojFY-xqLQ0rmUPH8gVIFjE0mIclUvQ82Aa9Gc4Wi8U6kVS-jStQAGT+a0AJsrIMoQNT0dU5XhFfiIAA',
        description: 'New Mexico home school definition and requirements'
      },
      {
        title: 'New Mexico Public Education Department Home Schooling',
        url: 'https://web.ped.nm.gov/bureaus/options-for-parents-and-families/home-schooling/',
        description: 'Official state education department homeschool page and registration'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'New York',
    slug: 'new-york',
    abbreviation: 'NY',
    regulatoryLevel: 'high',
    summary: 'New York has detailed requirements including an annual notice of intent, individualized home instruction plan, quarterly reports, and annual assessment. Parents must teach required subjects and submit detailed documentation to the local school district.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction under state regulations with detailed reporting.',
        noticeRequirement: 'File written notice of intent with the local superintendent by July 1 (or within 14 days of starting mid-year). Submit an Individualized Home Instruction Plan (IHIP) within 4 weeks of receipt of the district\'s response.',
        subjects: ['Patriotism and Citizenship', 'U.S. and NY History', 'Health (including alcohol, drug abuse, and traffic safety)', 'Fire and arson prevention', 'Highway Safety and Traffic Regulation', 'English Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Music', 'Visual Arts', 'Physical Education', 'Health', 'Bilingual education and English as a second language (where applicable)', 'Career Development', 'Technology', 'Library skills', 'Consumer and family sciences', 'Second language (grades 7-12)'],
        instructionRequirement: '900 hours per year for grades 1-6; 990 hours per year for grades 7-12.',
        assessmentRequirement: 'Annual assessment required. Options: standardized test (every other year for grades 4-8, every year for grades 9-12) or alternative evaluation. File quarterly reports and annual assessment with the district.',
        recordkeepingRequirement: 'Maintain attendance records. File quarterly reports with the school district. Retain all records for the period of the IHIP.',
        teacherQualifications: 'Parents must be "competent" to provide instruction. No specific credentials required.'
      }
    ],
    noticeRequirement: 'File notice of intent by July 1 or within 14 days of starting. Submit IHIP within 4 weeks.',
    subjects: ['Patriotism and Citizenship', 'U.S. and NY History', 'Health', 'Fire Safety', 'Highway Safety', 'English Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Music', 'Visual Arts', 'Physical Education', 'Technology', 'Library Skills', 'Second Language (grades 7-12)'],
    instructionRequirement: '900 hours for grades 1-6; 990 hours for grades 7-12 per year.',
    assessmentRequirement: 'Annual assessment required. File quarterly reports with school district.',
    recordkeepingRequirement: 'Maintain attendance records and file quarterly reports with district.',
    teacherQualifications: 'Parent must be "competent" (no specific credentials required).',
    sources: [
      {
        title: 'New York Education Law Section 3204',
        url: 'https://www.nysenate.gov/legislation/laws/EDN/3204',
        description: 'New York compulsory education law'
      },
      {
        title: 'New York State Education Department Home Instruction',
        url: 'https://www.nysed.gov/nonpublic-schools/home-instruction',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'North Carolina',
    slug: 'north-carolina',
    abbreviation: 'NC',
    regulatoryLevel: 'low',
    summary: 'North Carolina requires parents to file a notice of intent with the state and maintain attendance and immunization records. Annual standardized testing is required, and records must be available for state inspection.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents operate a home school with notification and testing requirements.',
        noticeRequirement: 'File a Notice of Intent with the North Carolina Division of Non-Public Education (DNPE) before beginning homeschool.',
        subjects: ['No specific subjects mandated by statute.'],
        instructionRequirement: 'At least 9 consecutive calendar months per year. No minimum hours specified.',
        assessmentRequirement: 'Students must take a nationally standardized test annually. Parents maintain test records.',
        recordkeepingRequirement: 'Maintain attendance and immunization records. Keep standardized test results for at least one year.',
        teacherQualifications: 'Parents must have at least a high school diploma or its equivalent.'
      }
    ],
    noticeRequirement: 'File Notice of Intent with DNPE before beginning homeschool.',
    subjects: ['No specific subjects mandated (standardized testing implicitly covers core subjects).'],
    instructionRequirement: 'At least 9 consecutive calendar months per year.',
    assessmentRequirement: 'Annual standardized testing required. Keep records for one year.',
    recordkeepingRequirement: 'Maintain attendance and immunization records. Keep test records for at least one year.',
    teacherQualifications: 'Parent must have a high school diploma or equivalent.',
    sources: [
      {
        title: 'North Carolina General Statute 115C-564',
        url: 'https://www.ncleg.gov/EnactedLegislation/Statutes/PDF/BySection/Chapter_115C/GS_115C-564.pdf',
        description: 'North Carolina home school statute'
      },
      {
        title: 'North Carolina Division of Non-Public Education',
        url: 'https://www.doa.nc.gov/about-doa/divisions/division-non-public-education',
        description: 'Official state office overseeing non-public and homeschools'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'North Dakota',
    slug: 'north-dakota',
    abbreviation: 'ND',
    regulatoryLevel: 'moderate',
    summary: 'North Dakota requires parents to file an annual notification and provide instruction in required subjects. If the parent does not hold a teaching certificate or baccalaureate degree, students must be tested in certain grades.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Parents provide home education with notification and potential testing requirements.',
        noticeRequirement: 'File a statement of intent with the local superintendent within 14 days of beginning homeschool or by September 1 of each year.',
        subjects: ['English Language Arts', 'Mathematics', 'Social Studies', 'Science', 'Health', 'Physical Education', 'Music', 'Art'],
        instructionRequirement: 'At least 175 days per year, 4 hours per day.',
        assessmentRequirement: 'If parent does not hold a teaching certificate, baccalaureate degree, or meet other criteria: standardized testing required in grades 4, 6, 8, and 10.',
        recordkeepingRequirement: 'Maintain records of courses, test results, and an annual progress assessment.',
        teacherQualifications: 'No specific qualifications required, but qualifications affect testing requirements.'
      },
      {
        name: 'Monitored Home Education',
        description: 'Home education monitored by a certified teacher. No testing required.',
        noticeRequirement: 'File annual notification with local superintendent.',
        assessmentRequirement: 'No standardized testing required (monitored by certified teacher).',
        teacherQualifications: 'Monitored by a certified teacher.'
      }
    ],
    noticeRequirement: 'File statement of intent within 14 days of starting or by September 1 annually.',
    subjects: ['English Language Arts', 'Mathematics', 'Social Studies', 'Science', 'Health', 'Physical Education', 'Music', 'Art'],
    instructionRequirement: '175 days per year, 4 hours per day.',
    assessmentRequirement: 'Testing in grades 4, 6, 8, and 10 unless parent is a certified teacher, holds a baccalaureate degree, or meets other criteria.',
    recordkeepingRequirement: 'Maintain course records, test results, and annual progress assessment.',
    teacherQualifications: 'No specific qualifications required, but qualifications affect testing requirements.',
    sources: [
      {
        title: 'North Dakota Century Code Section 15.1-23',
        url: 'https://www.ndlegis.gov/cencode/t15-1c23.pdf',
        description: 'North Dakota home education statute'
      },
      {
        title: 'North Dakota Department of Public Instruction Home Education',
        url: 'https://www.nd.gov/dpi/familiescommunity/families/home-education',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Ohio',
    slug: 'ohio',
    abbreviation: 'OH',
    regulatoryLevel: 'moderate',
    summary: 'Ohio requires parents to submit an annual notification to the local superintendent. Parents must provide instruction in required subjects and submit annual academic assessment results.',
    legalOptions: [
      {
        name: 'Home Education',
        description: 'Standard home education option with notification and assessment requirements.',
        noticeRequirement: 'Submit annual notification to the local superintendent. Initial notification due before the first day of instruction.',
        subjects: ['Language Arts', 'Geography', 'U.S. and Ohio History', 'Government', 'Mathematics', 'Health', 'Physical Education', 'Fine Arts', 'First Aid, Safety, and Fire Prevention', 'Science'],
        instructionRequirement: 'At least 900 hours per year.',
        assessmentRequirement: 'Annual academic assessment required. Options include standardized testing, written narrative by certified teacher, or other approved methods.',
        recordkeepingRequirement: 'Maintain records of curriculum and academic assessment results.',
        teacherQualifications: 'Parents must have at least a high school diploma or GED.'
      }
    ],
    noticeRequirement: 'Submit annual notification to local superintendent before the first day of instruction.',
    subjects: ['Language Arts', 'Geography', 'U.S. and Ohio History', 'Government', 'Mathematics', 'Health', 'Physical Education', 'Fine Arts', 'First Aid, Safety, Fire Prevention', 'Science'],
    instructionRequirement: 'At least 900 hours per year.',
    assessmentRequirement: 'Annual academic assessment required through approved methods.',
    recordkeepingRequirement: 'Maintain curriculum records and assessment results.',
    teacherQualifications: 'Parent must have a high school diploma or GED.',
    sources: [
      {
        title: 'Ohio Revised Code Section 3321.04',
        url: 'https://codes.ohio.gov/ohio-revised-code/section-3321.04',
        description: 'Ohio home education statute'
      },
      {
        title: 'Ohio Department of Education Home Schooling',
        url: 'https://education.ohio.gov/topics/ohio-education-options/home-schooling',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Oklahoma',
    slug: 'oklahoma',
    abbreviation: 'OK',
    regulatoryLevel: 'low',
    summary: 'Oklahoma has minimal homeschool regulations. There is no registration, notification, or approval required. Parents must provide instruction in required subjects for at least 180 days per year.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents provide home instruction with minimal state oversight.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Citizenship', 'U.S. Constitution', 'Oklahoma Constitution', 'Health', 'Safety', 'Physical Education', 'Conservation of natural resources'],
        instructionRequirement: 'At least 180 days per year.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Citizenship', 'U.S. Constitution', 'Oklahoma Constitution', 'Health', 'Safety', 'Physical Education', 'Conservation'],
    instructionRequirement: 'At least 180 days per year.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Oklahoma Statutes Title 70 Section 10-105',
        url: 'https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=90120',
        description: 'Oklahoma compulsory education statute'
      },
      {
        title: 'Oklahoma State Department of Education Home School',
        url: 'https://oklahoma.gov/education/services/school-governance/osde-compliance-services/school-choice/home-school.html',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['subjects', 'instructionRequirement'],
    additionalNotes: 'Oklahoma has no registration, approval, or testing requirements. Subject and day requirements are recommendations based on AG opinions, not legal mandates.'
  },
  {
    state: 'Oregon',
    slug: 'oregon',
    abbreviation: 'OR',
    regulatoryLevel: 'moderate',
    summary: 'Oregon requires parents to notify the local Education Service District (ESD) and to have students tested in certain grades. There is no required curriculum, but testing is mandatory at grades 3, 5, 8, and 10.',
    legalOptions: [
      {
        name: 'Home Schooling',
        description: 'Parents provide home instruction with notification and testing requirements.',
        noticeRequirement: 'Notify the local Education Service District (ESD) within 10 days of withdrawing from school or beginning homeschool.',
        subjects: ['No specific curriculum required.'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Students must be tested by an approved method in grades 3, 5, 8, and 10. If scores fall below the 15th percentile, the ESD may require additional testing.',
        recordkeepingRequirement: 'No state-mandated recordkeeping, but records are recommended.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Notify local ESD within 10 days of withdrawing or starting homeschool.',
    subjects: ['No specific curriculum required.'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Testing required in grades 3, 5, 8, and 10.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Oregon Revised Statutes 339.035',
        url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors339.html',
        description: 'Oregon home schooling statute'
      },
      {
        title: 'Oregon Department of Education Home Schooling',
        url: 'https://www.oregon.gov/ode/learning-options/homeschool/pages/default.aspx',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Pennsylvania',
    slug: 'pennsylvania',
    abbreviation: 'PA',
    regulatoryLevel: 'high',
    summary: 'Pennsylvania has detailed requirements including an affidavit of intent, educational objectives, annual portfolio review by an approved evaluator, and standardized testing at certain grades.',
    legalOptions: [
      {
        name: 'Home Education Program',
        description: 'Parents operate a home education program with detailed documentation requirements.',
        noticeRequirement: 'Submit a notarized affidavit to the local superintendent by August 1 (or when beginning homeschool) listing children, educational objectives, and proposed education program.',
        subjects: ['Elementary: English (spelling, reading, and writing), Arithmetic, Geography, History (U.S. and Pennsylvania), Civics, Health and Physiology, Physical Education, Music, Art, Safety (fire prevention and traffic safety)', 'Secondary: adds Science, Literature, Algebra and Geometry, World History, Language'],
        instructionRequirement: '900 hours per year for elementary; 990 hours per year for secondary.',
        assessmentRequirement: 'Portfolio review by certified teacher or licensed psychologist with written evaluation. Standardized testing in grades 3, 5, and 8.',
        recordkeepingRequirement: 'Maintain a portfolio including log of instruction, samples of student work, and standardized test results. Submit annual evaluation to superintendent.',
        teacherQualifications: 'Parent must have a high school diploma or equivalent.'
      },
      {
        name: 'Private Tutoring',
        description: 'Instruction by a private tutor who meets certification requirements.',
        instructionRequirement: 'During conventional school hours.',
        teacherQualifications: 'Tutor must be a certified teacher in Pennsylvania.'
      }
    ],
    noticeRequirement: 'Submit notarized affidavit to superintendent by August 1 or when beginning.',
    subjects: ['Elementary: English, Arithmetic, Geography, History, Civics, Health, Physical Education, Music, Art, Safety. Secondary: adds Science, Literature, Algebra, Geometry, World History, Language'],
    instructionRequirement: '900 hours for elementary; 990 hours for secondary per year.',
    assessmentRequirement: 'Annual portfolio review. Standardized testing in grades 3, 5, and 8.',
    recordkeepingRequirement: 'Maintain portfolio including log, work samples, and test results. Submit evaluation to superintendent annually.',
    teacherQualifications: 'Parent must have a high school diploma or equivalent.',
    sources: [
      {
        title: 'Pennsylvania Statutes Title 24 Section 13-1327.1',
        url: 'https://www.legis.state.pa.us/cfdocs/legis/LI/uconsCheck.cfm?txtType=HTM&yr=1949&sessInd=0&smthLwInd=0&act=14&chpt=13&sctn=27&subsctn=1',
        description: 'Pennsylvania home education statute'
      },
      {
        title: 'Pennsylvania Department of Education Home Education',
        url: 'https://www.pa.gov/agencies/education/resources/policies-acts-and-laws/basic-education-circulars-becs/purdons-statutes/home-education-program',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Rhode Island',
    slug: 'rhode-island',
    abbreviation: 'RI',
    regulatoryLevel: 'moderate',
    summary: 'Rhode Island requires parents to seek approval from the local school committee and to have students take standardized tests at certain intervals. The local committee may review instructional materials and student progress.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction with local school committee approval.',
        noticeRequirement: 'Obtain approval from the local school committee before beginning homeschool.',
        subjects: ['Reading', 'Writing', 'Geography', 'Arithmetic', 'U.S. History', 'Rhode Island History', 'Principles of government (U.S. and Rhode Island Constitutions)'],
        instructionRequirement: 'Instruction must be "substantially equal" to that provided in public schools.',
        assessmentRequirement: 'Students must take standardized tests at intervals prescribed by law. Provide evidence of satisfactory academic progress.',
        recordkeepingRequirement: 'Maintain attendance records and evidence of student progress.',
        teacherQualifications: 'No specific qualifications required, but school committee may evaluate.'
      }
    ],
    noticeRequirement: 'Obtain approval from local school committee before beginning homeschool.',
    subjects: ['Reading', 'Writing', 'Geography', 'Arithmetic', 'U.S. History', 'Rhode Island History', 'Government (U.S. and RI Constitutions)'],
    instructionRequirement: 'Instruction must be "substantially equal" to public school instruction.',
    assessmentRequirement: 'Standardized testing at prescribed intervals. Evidence of satisfactory progress.',
    recordkeepingRequirement: 'Maintain attendance records and evidence of progress.',
    teacherQualifications: 'No specific qualifications required, but subject to committee evaluation.',
    additionalNotes: 'Requirements may vary by school district. Contact the local school committee for specific procedures.',
    sources: [
      {
        title: 'Rhode Island General Laws Section 16-19-2',
        url: 'https://webserver.rilegislature.gov/statutes/TITLE16/16-19/16-19-2.htm',
        description: 'Rhode Island compulsory education and home instruction statute'
      },
      {
        title: 'Rhode Island Department of Education Homeschooling',
        url: 'https://ride.ri.gov/students-families/education-programs/home-schooling',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'South Carolina',
    slug: 'south-carolina',
    abbreviation: 'SC',
    regulatoryLevel: 'moderate',
    summary: 'South Carolina offers three homeschool options with varying levels of oversight. Parents can operate under the local school district, join an association approved by the Board of Education, or join an association maintaining SCAPES membership.',
    legalOptions: [
      {
        name: 'Option 1: School District Approval',
        description: 'Homeschool under the supervision of the local school district.',
        noticeRequirement: 'Apply to and receive approval from the local school district.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies (including U.S. and South Carolina history and the Constitution)', 'Composition'],
        instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
        assessmentRequirement: 'Students must participate in annual statewide testing or take approved standardized tests. HSAP (high school) testing or approved equivalent.',
        recordkeepingRequirement: 'Maintain records including curriculum, instruction, attendance records, and test scores. Submit to district for review.',
        teacherQualifications: 'Parents must have at least a high school diploma or GED.'
      },
      {
        name: 'Option 2: Homeschool Association (Board Approved)',
        description: 'Join an association approved by the Board of Education.',
        noticeRequirement: 'File notice with the association, which reports to the Board of Education.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies', 'Composition'],
        instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
        assessmentRequirement: 'Annual testing or assessment required. Association maintains records.',
        recordkeepingRequirement: 'Maintain records including curriculum, instruction, and assessment. Submit to association.',
        teacherQualifications: 'Parents must have at least a high school diploma or GED.'
      },
      {
        name: 'Option 3: Homeschool Association (SCAPES Member)',
        description: 'Join an association that maintains membership in the South Carolina Association of Independent Home Schools (SCAIHS) or similar.',
        noticeRequirement: 'File notice with the association.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies', 'Composition'],
        instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
        assessmentRequirement: 'Annual assessment required. Options determined by association.',
        recordkeepingRequirement: 'Maintain records. Association requirements vary.',
        teacherQualifications: 'At least a high school diploma or GED.'
      }
    ],
    noticeRequirement: 'Apply to school district (Option 1) or file with homeschool association (Options 2 and 3).',
    subjects: ['Reading', 'Writing', 'Mathematics', 'Science', 'Social Studies (including U.S. and SC history and Constitution)', 'Composition'],
    instructionRequirement: 'At least 180 days per year, 4.5 hours per day.',
    assessmentRequirement: 'Annual testing or assessment required (methods vary by option).',
    recordkeepingRequirement: 'Maintain curriculum, instruction, attendance, and test records.',
    teacherQualifications: 'Parent must have a high school diploma or GED.',
    sources: [
      {
        title: 'South Carolina Code Section 59-65-40, 59-65-45, 59-65-47',
        url: 'https://www.scstatehouse.gov/code/t59c065.php',
        description: 'South Carolina homeschool statutes'
      },
      {
        title: 'South Carolina Department of Education Homeschooling',
        url: 'https://ed.sc.gov/districts-schools/state-accountability/home-schooling/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'South Dakota',
    slug: 'south-dakota',
    abbreviation: 'SD',
    regulatoryLevel: 'low',
    summary: 'South Dakota requires parents to notify the local school superintendent and provide instruction in required subjects. Standardized testing is required at certain grades, but parents keep the results.',
    legalOptions: [
      {
        name: 'Home School',
        description: 'Parents provide home instruction with notification and testing requirements.',
        noticeRequirement: 'Notify the local school superintendent of intent to homeschool. Submit annually.',
        subjects: ['Language Arts', 'Mathematics', 'Social Studies', 'Science'],
        instructionRequirement: 'Equivalent instruction to public schools. No minimum hours specified.',
        assessmentRequirement: 'Students must take a standardized achievement test in grades 2, 4, 8, and 11. Parents keep the results (no submission required).',
        recordkeepingRequirement: 'Maintain test results and other records. No submission required.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Submit annual notification to local superintendent.',
    subjects: ['Language Arts', 'Mathematics', 'Social Studies', 'Science'],
    instructionRequirement: 'Equivalent instruction to public schools.',
    assessmentRequirement: 'Standardized testing in grades 2, 4, 8, and 11. Parents retain results.',
    recordkeepingRequirement: 'Maintain test results and records.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'South Dakota Codified Laws Section 13-27-3',
        url: 'https://sdlegislature.gov/Statutes/Codified_Laws/2080892',
        description: 'South Dakota home education statute'
      },
      {
        title: 'South Dakota Department of Education Home School',
        url: 'https://doe.sd.gov/oatq/homeschooling.aspx',
        description: 'Official state education department alternative instruction (homeschool) page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Tennessee',
    slug: 'tennessee',
    abbreviation: 'TN',
    regulatoryLevel: 'moderate',
    summary: 'Tennessee offers multiple homeschool options with varying requirements. Options include independent homeschool, church-related school, online public school enrollment, or registration with the local school district.',
    legalOptions: [
      {
        name: 'Independent Home School (Grades K-8)',
        description: 'Parents operate independently for grades K-8 with annual notice.',
        noticeRequirement: 'Send notice of intent to the local superintendent by August 1 or when beginning homeschool.',
        subjects: ['No specific subjects required by state law.'],
        instructionRequirement: 'At least 4 hours per day for 180 days per year.',
        assessmentRequirement: 'Students in grades 5, 7, and 9 must take a standardized test. Submit results to superintendent.',
        recordkeepingRequirement: 'Maintain attendance records.',
        teacherQualifications: 'Parents must have at least a high school diploma or GED.'
      },
      {
        name: 'Independent Home School (Grades 9-12)',
        description: 'High school students homeschooled independently have additional requirements.',
        noticeRequirement: 'Send notice of intent to local superintendent annually.',
        subjects: ['No specific subjects required by state law.'],
        instructionRequirement: 'At least 4 hours per day for 180 days per year.',
        assessmentRequirement: 'Annual standardized testing required. Submit results to superintendent.',
        recordkeepingRequirement: 'Maintain attendance records.',
        teacherQualifications: 'Parents must have at least a high school diploma or GED.'
      },
      {
        name: 'Church-Related School',
        description: 'Enroll in a church-related school that may offer a home study program.',
        noticeRequirement: 'No notice to the state required (school files with the state).',
        assessmentRequirement: 'Follows school requirements.',
        teacherQualifications: 'Follows school requirements.'
      },
      {
        name: 'Umbrella School (Category IV)',
        description: 'Register with an accredited umbrella school that provides oversight.',
        noticeRequirement: 'Registration through the umbrella school.',
        assessmentRequirement: 'Follows umbrella school requirements.',
        teacherQualifications: 'Follows umbrella school requirements.'
      }
    ],
    noticeRequirement: 'File notice of intent with local superintendent by August 1 (independent option).',
    subjects: ['No specific subjects required by state law.'],
    instructionRequirement: 'At least 4 hours per day for 180 days per year.',
    assessmentRequirement: 'Testing in grades 5, 7, and 9 (K-8) or annually (grades 9-12) for independent option.',
    recordkeepingRequirement: 'Maintain attendance records.',
    teacherQualifications: 'Parent must have a high school diploma or GED (independent option).',
    sources: [
      {
        title: 'Tennessee Department of Education Home School',
        url: 'https://www.tn.gov/education/families/school-options/home-schooling-in-tn.html',
        description: 'Tennessee home school information and requirements (Tenn. Code Ann. § 49-6-3050)'
      },
      {
        title: 'Tennessee Code Section 49-6-3050',
        url: 'https://www.lexisnexis.com/hottopics/tncode',
        description: 'Free public access to the Tennessee Code through LexisNexis (home school requirements)'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Texas',
    slug: 'texas',
    abbreviation: 'TX',
    regulatoryLevel: 'low',
    summary: 'Texas treats homeschools as private schools. There is no registration, notification, approval, or testing required. Parents must pursue a course of study that includes good citizenship and the basic subjects.',
    legalOptions: [
      {
        name: 'Home School (Private School)',
        description: 'Homeschools are legally classified as private schools in Texas.',
        noticeRequirement: 'No notice to the state required.',
        subjects: ['Reading', 'Spelling', 'Grammar', 'Mathematics', 'Good Citizenship'],
        instructionRequirement: 'Curriculum must be in visual form (books, workbooks, etc.). No minimum hours or days specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['Reading', 'Spelling', 'Grammar', 'Mathematics', 'Good Citizenship'],
    instructionRequirement: 'Curriculum must be in visual form (books, workbooks). No minimum hours or days.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Texas Education Code Section 25.086',
        url: 'https://statutes.capitol.texas.gov/Docs/ED/htm/ED.25.htm#25.086',
        description: 'Texas compulsory attendance exemptions statute'
      },
      {
        title: 'Texas Education Agency Home Schooling',
        url: 'https://tea.texas.gov/families-and-students/finding-school-your-child/home-schooling',
        description: 'Official state education agency homeschool page'
      }
    ],
    lastReviewed: '2026-11-29',
    unverifiedItems: ['instructionRequirement', 'recordkeepingRequirement', 'teacherQualifications'],
    additionalNotes: 'Texas homeschool law is based on the 1994 Leeper v. Arlington ISD court case. TEA does not regulate homeschools.'
  },
  {
    state: 'Utah',
    slug: 'utah',
    abbreviation: 'UT',
    regulatoryLevel: 'low',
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
    additionalNotes: 'Utah Code 53G-6-204 (as amended in 2025) replaced the annual affidavit with a one-time notification and prohibits districts from requiring attendance records, instructor credentials, facility inspections, or testing. On request, the local school board must share recommended grade level knowledge and skills.',
    sources: [
      {
        title: 'Utah Code Section 53G-6-204',
        url: 'https://le.utah.gov/xcode/Title53G/Chapter6/53G-6-S204.html',
        description: 'Utah home school statute (effective May 7, 2025)'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Vermont',
    slug: 'vermont',
    abbreviation: 'VT',
    regulatoryLevel: 'moderate',
    summary: 'Vermont requires parents to file an enrollment notice annually and provide instruction in required subjects. Parents must submit an annual assessment and keep records of instruction.',
    legalOptions: [
      {
        name: 'Home Study Program',
        description: 'Parents provide home instruction with annual reporting requirements.',
        noticeRequirement: 'File written enrollment notice with the Vermont Agency of Education by the first day of school or upon withdrawing. File annually.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Citizenship', 'History', 'Geography (United States and Vermont)', 'Literature', 'Sciences', 'Fine Arts', 'Physical Education', 'Health Education'],
        instructionRequirement: 'At least 175 days per year (or equivalent hours).',
        assessmentRequirement: 'Annual assessment required. Options include standardized testing, teacher assessment, or portfolio review.',
        recordkeepingRequirement: 'Maintain records of instruction and assessment results.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File annual enrollment notice with Vermont Agency of Education.',
    subjects: ['Reading', 'Writing', 'Mathematics', 'Citizenship', 'History', 'Geography (U.S. and Vermont)', 'Literature', 'Sciences', 'Fine Arts', 'Physical Education', 'Health'],
    instructionRequirement: 'At least 175 days per year (or equivalent hours).',
    assessmentRequirement: 'Annual assessment required through approved methods.',
    recordkeepingRequirement: 'Maintain records of instruction and assessment results.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Vermont Statutes Title 16 Section 166b',
        url: 'https://legislature.vermont.gov/statutes/section/16/025/00166b',
        description: 'Vermont home study program statute'
      },
      {
        title: 'Vermont Agency of Education Home Study',
        url: 'https://education.vermont.gov/vermont-schools/school-operations/home-study',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Virginia',
    slug: 'virginia',
    abbreviation: 'VA',
    regulatoryLevel: 'moderate',
    summary: 'Virginia offers multiple homeschool options. The standard option requires annual notice, instruction by a qualified person, and annual assessment. Religious exemptions and other options have different requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Standard homeschool option with notification and assessment requirements.',
        noticeRequirement: 'Submit notice of intent to the local superintendent by August 15 or when beginning homeschool. Submit annually thereafter.',
        subjects: ['No specific subjects mandated, but instruction must include the Standards of Learning objectives or equivalent.'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Students must be assessed annually. Options include standardized testing (at or above the 4th stanine), evaluation by certified teacher, or other approved methods.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'The instructing parent must hold a baccalaureate degree, be a certified teacher, use an approved curriculum, provide a program of study, or demonstrate ability to teach.'
      },
      {
        name: 'Religious Exemption',
        description: 'Exemption based on religious training or belief.',
        noticeRequirement: 'File for religious exemption with the local school board.',
        assessmentRequirement: 'No annual assessment required.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File notice of intent with local superintendent by August 15 annually.',
    subjects: ['No specific subjects mandated (Standards of Learning or equivalent recommended).'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Annual assessment required (standardized test at or above 4th stanine, or approved alternative).',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'Parent must meet one of several qualification options: bachelor\'s degree, teaching certification, approved curriculum, program of study, or demonstrated ability.',
    sources: [
      {
        title: 'Code of Virginia Section 22.1-254.1',
        url: 'https://law.lis.virginia.gov/vacode/title22.1/chapter14/section22.1-254.1/',
        description: 'Virginia home instruction statute'
      },
      {
        title: 'Virginia Department of Education Home Instruction',
        url: 'https://www.doe.virginia.gov/parents-students/for-parents/home-instruction',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Washington',
    slug: 'washington',
    abbreviation: 'WA',
    regulatoryLevel: 'moderate',
    summary: 'Washington requires parents to file an annual declaration of intent and to have students tested or assessed annually. Parents must either be supervised by a certified teacher, have college credits, or complete a home-based instruction course.',
    legalOptions: [
      {
        name: 'Home-Based Instruction',
        description: 'Parents provide home-based instruction with annual declaration and assessment.',
        noticeRequirement: 'File a declaration of intent with the local superintendent by September 15 or within two weeks of starting homeschool. File annually.',
        subjects: ['Occupational Education', 'Science', 'Mathematics', 'Language', 'Social Studies', 'History', 'Health', 'Reading', 'Writing', 'Spelling', 'Art', 'Music (appreciation included)'],
        instructionRequirement: 'At least 180 days per year. Average of at least 1,000 hours per year.',
        assessmentRequirement: 'Annual assessment required. Options include standardized testing or evaluation by certified teacher.',
        recordkeepingRequirement: 'Maintain records including declaration of intent and assessment results.',
        teacherQualifications: 'The parent must meet one of several qualifications: (1) be supervised by a certified teacher, (2) have 45 college quarter credits, (3) complete a home-based instruction course, or (4) be deemed qualified by the superintendent.'
      }
    ],
    noticeRequirement: 'File declaration of intent by September 15 or within two weeks of starting. File annually.',
    subjects: ['Occupational Education', 'Science', 'Mathematics', 'Language', 'Social Studies', 'History', 'Health', 'Reading', 'Writing', 'Spelling', 'Art', 'Music'],
    instructionRequirement: '180 days per year with average of 1,000 hours.',
    assessmentRequirement: 'Annual assessment required (standardized test or certified teacher evaluation).',
    recordkeepingRequirement: 'Maintain declaration of intent and assessment results.',
    teacherQualifications: 'Parent must be supervised by certified teacher, have 45 college credits, complete a course, or be deemed qualified.',
    sources: [
      {
        title: 'Revised Code of Washington 28A.200.010',
        url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=28A.200.010',
        description: 'Washington home-based instruction statute'
      },
      {
        title: 'Washington Office of Superintendent of Public Instruction Home-Based Instruction',
        url: 'https://ospi.k12.wa.us/student-success/learning-alternatives/home-based-instruction',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'West Virginia',
    slug: 'west-virginia',
    abbreviation: 'WV',
    regulatoryLevel: 'moderate',
    summary: 'West Virginia requires parents to file a notice of intent and to have students assessed annually. Parents must meet certain qualification requirements, though these requirements can be waived.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction with notification and assessment requirements.',
        noticeRequirement: 'File a notice of intent with the local superintendent at the beginning of each school year or two weeks before starting homeschool.',
        subjects: ['Reading', 'Language', 'Mathematics', 'Science', 'Social Studies'],
        instructionRequirement: 'No minimum hours or days specified.',
        assessmentRequirement: 'Annual assessment required. Options include standardized testing (at or above 50th percentile), portfolio review, or other approved methods.',
        recordkeepingRequirement: 'No specific state-mandated recordkeeping, but maintaining records is recommended.',
        teacherQualifications: 'The parent must have a high school diploma or equivalent, or be granted a waiver by the superintendent.'
      },
      {
        name: 'Approval Exemption',
        description: 'Parents with certain qualifications may operate with less oversight.',
        teacherQualifications: 'Parents with at least 4 years of formal education beyond high school may request reduced oversight.'
      }
    ],
    noticeRequirement: 'File notice of intent with superintendent at beginning of school year or two weeks before starting.',
    subjects: ['Reading', 'Language', 'Mathematics', 'Science', 'Social Studies'],
    instructionRequirement: 'No minimum hours or days specified.',
    assessmentRequirement: 'Annual assessment required (standardized test at 50th percentile or approved alternative).',
    recordkeepingRequirement: 'No specific state requirements, but records are recommended.',
    teacherQualifications: 'Parent must have high school diploma or equivalent (or waiver).',
    sources: [
      {
        title: 'West Virginia Code Section 18-8-1',
        url: 'https://code.wvlegislature.gov/18-8-1/',
        description: 'West Virginia compulsory school attendance statute'
      },
      {
        title: 'West Virginia Department of Education Home School',
        url: 'https://wvde.us/academics/school-choice/homeschool-state-code',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Wisconsin',
    slug: 'wisconsin',
    abbreviation: 'WI',
    regulatoryLevel: 'low',
    summary: 'Wisconsin requires parents to file an annual enrollment statement with the Department of Public Instruction. Instruction must be provided in required subjects, but there are no testing or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home-Based Private Educational Program',
        description: 'Parents operate a home-based private educational program.',
        noticeRequirement: 'File a Statement of Enrollment (PI-1206) with the Wisconsin Department of Public Instruction by October 15 each year.',
        subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science', 'Health'],
        instructionRequirement: 'At least 875 hours per year.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'File annual Statement of Enrollment (PI-1206) with DPI by October 15.',
    subjects: ['Reading', 'Language Arts', 'Mathematics', 'Social Studies', 'Science', 'Health'],
    instructionRequirement: 'At least 875 hours per year.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Wisconsin Statutes Section 118.165',
        url: 'https://docs.legis.wisconsin.gov/statutes/statutes/118/165',
        description: 'Wisconsin home-based private educational program statute'
      },
      {
        title: 'Wisconsin Department of Public Instruction Home-Based Private Educational Programs',
        url: 'https://dpi.wi.gov/parental-education-options/home-based',
        description: 'Official state education department home-based private education page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'Wyoming',
    slug: 'wyoming',
    abbreviation: 'WY',
    regulatoryLevel: 'low',
    summary: 'Wyoming requires parents to submit a curriculum to the local board of trustees annually. Curriculum must include required subjects, but there are no testing or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home-Based Educational Program',
        description: 'Parents provide home-based education with annual curriculum submission.',
        noticeRequirement: 'Submit a curriculum to the local board of trustees annually.',
        subjects: ['Reading', 'Writing', 'Mathematics', 'Civics', 'History', 'Literature', 'Science'],
        instructionRequirement: 'At least 175 days per year.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'Submit curriculum to local board of trustees annually.',
    subjects: ['Reading', 'Writing', 'Mathematics', 'Civics', 'History', 'Literature', 'Science'],
    instructionRequirement: 'At least 175 days per year.',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'Wyoming Statutes Section 21-4-102',
        url: 'https://wyoleg.gov/statutes/compress/title21.pdf',
        description: 'Wyoming compulsory attendance statute'
      },
      {
        title: 'Wyoming Department of Education Home-Based Educational Programs',
        url: 'https://edu.wyoming.gov/for-parents-students/home-school/',
        description: 'Official state education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  },
  {
    state: 'District of Columbia',
    slug: 'district-of-columbia',
    abbreviation: 'DC',
    regulatoryLevel: 'low',
    summary: 'The District of Columbia does not require registration, notification, or approval to homeschool. There are no testing, curriculum, or teacher qualification requirements.',
    legalOptions: [
      {
        name: 'Home Instruction',
        description: 'Parents provide home instruction without state oversight.',
        noticeRequirement: 'No notice to the District required.',
        subjects: ['No specific subjects mandated.'],
        instructionRequirement: 'Instruction must be provided "regularly and thoroughly." No minimum hours specified.',
        recordkeepingRequirement: 'No state-mandated recordkeeping.',
        teacherQualifications: 'No specific qualifications required.'
      }
    ],
    noticeRequirement: 'No notice required.',
    subjects: ['No specific subjects mandated.'],
    instructionRequirement: 'Instruction must be provided "regularly and thoroughly."',
    assessmentRequirement: 'No testing or assessment required.',
    recordkeepingRequirement: 'No state-mandated recordkeeping.',
    teacherQualifications: 'No specific qualifications required.',
    sources: [
      {
        title: 'DC Code Section 38-202',
        url: 'https://code.dccouncil.gov/us/dc/council/code/sections/38-202',
        description: 'District of Columbia compulsory attendance statute'
      },
      {
        title: 'Office of the State Superintendent of Education (OSSE) Homeschooling',
        url: 'https://osse.dc.gov/page/homeschooling-district-local-requirements',
        description: 'Official District education department homeschool page'
      }
    ],
    lastReviewed: '2026-11-29'
  }
]

const commonRequirements = [
  {
    category: 'Notice to State or Local Authority',
    description: 'Most states require parents to notify the state department of education, local school district, or superintendent of their intent to homeschool. This notification typically includes the names and ages of children being homeschooled.',
    stateCount: 38
  },
  {
    category: 'Required Subjects',
    description: 'A majority of states require instruction in core academic subjects such as reading, writing, mathematics, science, and social studies. Some states also require health, physical education, and citizenship.',
    stateCount: 35
  },
  {
    category: 'Minimum Instruction Days or Hours',
    description: 'Many states specify a minimum number of instruction days (commonly 175 to 180) or hours (commonly 900 to 1,000 hours annually) for homeschool programs.',
    stateCount: 28
  },
  {
    category: 'Recordkeeping',
    description: 'Several states require parents to maintain attendance records, portfolios of student work, or other documentation of the educational program.',
    stateCount: 25
  },
  {
    category: 'Assessment or Testing',
    description: 'Some states require periodic standardized testing or other forms of assessment to evaluate student progress. Testing requirements vary from annual to every few years.',
    stateCount: 22
  },
  {
    category: 'Parent Qualifications',
    description: 'A smaller number of states require the instructing parent to have a high school diploma, GED, or other qualifications. Most states have no specific parent qualification requirements.',
    stateCount: 12
  }
]

const disclaimer = `The information provided on this page is for general informational purposes only and does not constitute legal advice. Homeschool laws and regulations change frequently, and requirements may vary by local school district. Always verify current requirements with your state department of education and consult the official statutes and regulations. Consider consulting with a qualified attorney or homeschool organization for guidance specific to your situation. Lesson Hollow is not responsible for any errors or omissions in this information.`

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
