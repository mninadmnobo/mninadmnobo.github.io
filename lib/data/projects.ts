import type { Work } from '@/lib/types/profile'

/** Academic projects, in CV order. */
export const projects: Work[] = [
  {
    id: 'mindtrace',
    title: 'MindTrace',
    subtitle: 'AI-Powered Dementia Care Application',
    year: '2025',
    tech: ['Kotlin', 'Spring Boot', 'Spring AI', 'PostgreSQL', 'Redis', 'Firebase', 'Docker', 'Azure'],
    points: [
      'Developed an application for dementia patients and caregivers with personalized assistance and caregiver support.',
      'Designed the Android UI in Kotlin with Spring AI integration for intuitive and personalized AI interactions.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/mninadmnobo/MindTrace' },
      { label: 'Feature Demo', href: 'https://www.youtube.com/watch?v=BpRmKZYAOhM' },
      { label: 'Infrastructure Demo', href: 'https://www.youtube.com/watch?v=i0GG_g0eZck' },
    ],
  },
  {
    id: 'gemma-vetcare',
    title: 'Gemma VetCare',
    subtitle: 'AI-Assisted Farming Support System',
    year: '2025',
    tech: ['Kotlin', 'Android Studio', 'Spring Boot', 'Spring AI', 'MongoDB'],
    points: [
      'Developed an Android app for livestock disease diagnosis using cattle images and Bangla symptom descriptions.',
      'Integrated AI-based nutrition prediction and feed recommendations to support rural farmers with veterinary access.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/mninadmnobo/GemmaVetCare' },
      { label: 'Feature Demo', href: 'https://www.youtube.com/watch?v=EoxyudCIVSo' },
    ],
  },
  {
    id: 'tcp-window-scaling',
    title: 'TCP Window Scaling Attack',
    subtitle: 'Network Security',
    year: '2025',
    tech: ['Python', 'TCP/IP', 'Network Security', 'Wireshark', 'Linux'],
    points: [
      'Implemented a three-VM setup (Server, Client, Attacker) to simulate ARP poisoning and TCP window scaling attacks.',
      'Implemented defense and analyzed network traffic using Wireshark to evaluate attack behavior and defense effectiveness.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/mninadmnobo/TCP-Window_Scaling_Attack' }],
  },
  {
    id: 'graphics-pipeline',
    title: 'Computer Graphics Pipeline',
    subtitle: 'Rasterization & Ray Tracing',
    year: '2025',
    tech: ['C++17', 'OpenGL/GLUT', 'Rasterization', 'Ray Tracing'],
    points: [
      'Implemented a graphics pipeline with vector/matrix transformations, OpenGL rendering, rasterization, and Z-buffering.',
      'Developed ray tracing with recursive reflections, shadows, texture mapping, and physically based rendering (PBR).',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/mninadmnobo/Computer-Graphics-Pipeline' }],
  },
  {
    id: 'smart-gardening',
    title: 'Smart Gardening Automation',
    subtitle: 'Embedded Systems',
    year: '2024',
    tech: ['Arduino', 'Embedded C++', 'DHT11', 'Soil/Rain Sensors', 'Bluetooth', 'Stepper Motor'],
    points: [
      'Developed an Arduino-based system for automated watering, fertilizer dispensing and environmental monitoring.',
      'Implemented temperature-based shade control, Bluetooth remote operation, and real-time sensor feedback via LCD.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/mninadmnobo/Smart-Gardenning-Automation' },
      { label: 'Feature Demo', href: 'https://www.youtube.com/watch?v=m3LLqLAPCik' },
    ],
  },
  {
    id: 'compiler-construction',
    title: 'End-to-End Compiler Construction',
    subtitle: 'Compiler Design',
    year: '2024',
    tech: ['C++17', 'Flex', 'Bison/Yacc', '8086 Assembly'],
    points: [
      'Implemented symbol tables, lexical analysis, and syntax and semantic analysis for a subset of the C programming language.',
      'Developed 8086 assembly code generation with stack-based memory management and peephole optimization.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/mninadmnobo/CompilerSessional' }],
  },
]
