/** Education, from the CV. */
export const education = {
  institution: 'Bangladesh University of Engineering and Technology (BUET)',
  qualification: 'Bachelor of Science in Computer Science and Engineering (CSE)',
  period: 'January 2022 – June 2026',
  grade: 'CGPA 3.60 / 4.00',
  // Ordered so the chips pack into three even rows on desktop.
  coursework: [
    'Data Structures and Algorithms',
    'Machine Learning',
    'Microprocessor and Micro-controllers',
    'Database Management Systems',
    'Computer Architecture',
    'Compiler Design',
    'Artificial Intelligence',
    'Algorithm Engineering',
    'Operating Systems',
    'Computer Networks',
    'Computer Graphics',
  ],
  researchInterests: [
    'Large Language Model Systems',
    'Software Engineering',
    'Applied Machine Learning',
    'Medical AI',
  ],
} as const

/** School and college, with results. */
export const schooling = [
  {
    institution: 'Rajuk Uttara Model College (RUMC)',
    qualification: 'Secondary and Higher Secondary',
    period: '2013 – 2021',
    results: [
      'HSC (2020): GPA 5.00 — General Grade Scholarship',
      'SSC (2018): GPA 5.00',
      'JSC (2015): GPA 5.00 — Talentpool Scholarship',
    ],
  },
  {
    institution: 'Uttara High School and College (UHSC)',
    qualification: 'Primary',
    period: '2008 – 2012',
    results: ['PSC (2012): GPA 5.00'],
  },
] as const
