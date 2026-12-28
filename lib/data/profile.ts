/**
 * Identity and contact details.
 *
 * Source of truth: `public/Mohammad_Ninad_Mahmud_Nobo_CV.tex`. When the CV
 * changes, change this file — nothing else on the site hardcodes these values.
 */
export const profile = {
  name: 'Mohammad Ninad Mahmud Nobo',
  shortName: 'Ninad Nobo',

  /** Role pills in the hero, in this order. */
  titles: ['Lecturer', 'Researcher', 'Software Engineer', 'AI/ML Engineer'],

  /** One-sentence bio under the name in the hero. Two parts: from sm up each is its own line. */
  bio: [
    'An educator, researcher, and AI engineer passionate about',
    'turning innovative ideas into impactful real-world solutions.',
  ],

  university: 'Bangladesh University of Engineering and Technology (BUET) | CSE',

  /** The CV summary, verbatim. */
  summary:
    'Computer Science graduate specialized in Artificial Intelligence, Machine Learning, Large Language Models, and software engineering across research and industry. Skilled in building production-grade software systems, including deep learning models, multi-agent AI pipelines, and web applications. Research spans LLM-based software testing, medical AI and applied machine learning.',

  currentRole: {
    title: 'Lecturer',
    organization: 'Daffodil International University (DIU)',
  },

  location: 'Dhaka, Bangladesh',
  email: 'mninadmnobo@gmail.com',
  phone: '+880 1939-444451',

  siteUrl: 'https://mninadmnobo.github.io',

  primary: {
    github: 'https://github.com/mninadmnobo',
    linkedin: 'https://www.linkedin.com/in/mninadmnobo',
    scholar: 'https://scholar.google.com/citations?user=y5-A2oAAAAAJ&hl=en&oi=ao',
    cv: '/cv',
    cvPdf: '/Mohammad_Ninad_Mahmud_Nobo_CV.pdf',
  },
} as const
