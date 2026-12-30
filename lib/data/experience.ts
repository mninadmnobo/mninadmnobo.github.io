import type { ExperienceGroup } from '@/lib/types/profile'

/**
 * Experience, grouped exactly as the CV groups it: Academic, Professional,
 * then Leadership & Entrepreneurship.
 */
export const experienceGroups: ExperienceGroup[] = [
  {
    id: 'academic',
    label: 'Academic Experience',
    roles: [
      {
        id: 'diu-lecturer',
        title: 'Lecturer',
        organization: 'Daffodil International University (DIU)',
        logo: { src: '/logos/DIU-logo.webp' },
        unit: 'Department of Information and Communication Engineering (ICE)',
        period: 'January 2027 – Present',
        current: true,
      },
    ],
  },
  {
    id: 'professional',
    label: 'Professional Experience',
    roles: [
      {
        id: 'saturn-textiles',
        title: 'AI Software Engineer (Part-time)',
        organization: 'Saturn Textiles Limited',
        logo: { src: '/logos/saturn-logo.jpg' },
        unit: 'Department of Research and Development (R&D)',
        period: 'July 2026 – December 2026',
        current: false,
        workstreams: [
          {
            title: 'Full-Stack Web Development',
            tech: ['Next.js', 'React', 'Spring Boot', 'GitHub Actions'],
            points: [
              'Developed full-stack applications using Next.js, React, and Spring Boot, including HR and administrative systems.',
              'Implemented application processing, inquiry management, automated email notifications, and CI/CD with GitHub Actions.',
            ],
            links: [
              { label: 'NEVOLYN Website', href: 'https://nevolyn.com/' },
              { label: 'FABINS Automation Website', href: 'https://fabins.nevolyn.com/' },
            ],
          },
          {
            title: 'Machine Learning & Computer Vision',
            tech: ['Python', 'PyTorch', 'Computer Vision', 'Deep Learning'],
            points: [
              'Developed computer vision and deep learning models for automated fabric defect detection in industrial inspection.',
              'Built automated 4-point quality scoring with generated inspection reports and annotated defect videos.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'leadership',
    label: 'Leadership & Entrepreneurship',
    roles: [
      {
        id: 'nevolyn-cofounder',
        title: 'Co-Founder',
        organization: 'NEVOLYN',
        logo: { src: '/logos/nevolyn-icon.png' },
        period: 'September 2026 – Present',
        current: true,
        points: [
          "Leading the company's strategy and project delivery in AI, software, web, and industrial automation solutions.",
        ],
        links: [
          { label: 'NEVOLYN', href: 'https://nevolyn.com/' },
          { label: 'Leadership Profile', href: 'https://nevolyn.com/#leaders/mninadmnobo' },
        ],
      },
      {
        id: 'wings-instructor',
        title: 'Instructor',
        organization: 'Wings Institute of Research, Innovation, Incubation and Commercialization (WINGS IRIIC)',
        logo: { src: '/logos/wingsiirc-logo.png', wide: true },
        period: 'November 2026 – Present',
        current: true,
        points: [
          'Contributing to research and development of a firefighting robot through engineering and technology integration.',
        ],
        links: [
          { label: 'WINGS IRIIC', href: 'https://wingsiriic.com.bd/' },
          { label: 'Instructor Profile', href: 'https://wingsiriic.com.bd/instructors/mohammad-ninad-mahmud-nobo' },
        ],
      },
    ],
  },
]
