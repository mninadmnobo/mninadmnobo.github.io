import type { Work } from '@/lib/types/profile'

/** Research experience, from the CV. Figures are the CV's own; add none that aren't there. */
export const research: Work[] = [
  {
    id: 'medcar',
    title: 'MedCAR: Conflict-Aware Multi-Agent Reasoning for Multimodal Clinical AI',
    year: '2026',
    badge: 'NeurIPS 2026 Workshops',
    tech: ['Python', 'Deep Learning', 'Medical AI'],
    points: [
      'Accepted to the Main Track of GenAI4Health and selected for poster presentation at WMHS, both at NeurIPS 2026.',
      'Developed a conflict-aware multi-agent reasoning system for clinical AI to detect and resolve contradictory model outputs.',
      'Achieved 79.0% conflict detection accuracy on the 503-case ChestAgentBench-X benchmark through trust calibration.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/mninadmnobo/MedCAR' },
      { label: 'Paper', href: 'https://openreview.net/forum?id=zdca7XqEnT' },
    ],
  },
  {
    id: 'autotestgenx',
    title: 'AutoTestGenX: Multi-Agent LLM Framework for End-to-End Web Testing',
    subtitle: 'Undergraduate Thesis',
    year: '2025 – 2026',
    tech: ['Python', 'LLM Engineering', 'Multi-Agent Systems', 'Web Testing', 'Browser Automation'],
    points: [
      'Designed a multi-agent LLM framework that turns natural-language requirements into end-to-end web test cases.',
      'Automated test execution in real browsers through browser automation, closing the loop from requirement to result.',
      'Built benchmark datasets and evaluated against ground-truth suites, achieving 84.0% coverage and 90% error detection.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/mninadmnobo/Test-Case-Generator' }],
  },
  {
    id: 'bengali-loop',
    title: 'Bengali-Loop: Community Benchmarks for Long-Form Bangla ASR and Speaker Diarization',
    year: '2026',
    badge: 'arXiv 2602.14291',
    tech: ['Python', 'Speech Processing', 'Automatic Speech Recognition', 'Speaker Diarization'],
    points: [
      'Contributed to community benchmarks for long-form Bangla Automatic Speech Recognition (ASR) and speaker diarization.',
      'Annotated long-form Bangla audio for both ASR and speaker diarization to build the benchmark data.',
      'Released as an open preprint on arXiv (2602.14291) for the Bangla speech research community.',
    ],
    links: [{ label: 'arXiv: 2602.14291', href: 'https://arxiv.org/abs/2602.14291' }],
  },
]
