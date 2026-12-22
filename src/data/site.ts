export const site = {
  name: 'Raihan Aditya Hermawan',
  firstName: 'Raihan',
  role: 'Software Engineer',
  location: 'Bandung City',
  email: 'rey.devp@gmail.com',
  github: 'https://github.com/rey-devp/',
  linkedin: 'https://www.linkedin.com/in/raihanadityah/',
  resumePath: 'resume.pdf',
  availability: 'Open for Internship / Full-time',
  description:
    'I am a software engineer passionate about building efficient, functional, and innovative digital experiences.',
  bio: 'Applied Bachelor of Informatics Engineering student at Universitas Logistik dan Bisnis Internasional, building full-stack web products with Go, React, and MongoDB.',
  stats: [
    { label: 'Experience', value: '2+ Years' },
    { label: 'Projects', value: '4 Featured' },
    { label: 'Focus', value: 'Full-Stack' },
  ],
} as const;

export const socials = [
  { label: 'GitHub', href: site.github, icon: 'github' },
  { label: 'LinkedIn', href: site.linkedin, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${site.email}`, icon: 'mail' },
] as const;

export const skillGroups = [
  {
    title: 'Backend Engineering',
    description: 'APIs, services, and data models that stay simple to maintain.',
    items: ['Go', 'Express.js', 'Laravel'],
  },
  {
    title: 'Frontend Engineering',
    description: 'Interfaces with clear hierarchy and purposeful motion.',
    items: ['React.js', 'JavaScript'],
  },
  {
    title: 'Data & Tooling',
    description: 'From persistence to shipping it live.',
    items: ['MongoDB', 'Git · GitHub', 'Vercel'],
  },
] as const;

export const projects = [
  {
    slug: 'chatbot-kawai',
    title: 'Chatbot Kawai',
    description:
      'An interactive web-based chatbot interface application designed to handle user interactions intelligently and responsively.',
    tags: ['React.js', 'REST API'],
    link: { label: 'Live Demo', href: 'https://kawai-frontend.vercel.app/' },
  },
  {
    slug: 'internal-web-application',
    title: 'Internal Web Application',
    description:
      'Developed and integrated both frontend and backend modules for an internal enterprise web system, focusing on structured data management, secure API communication, and operational efficiency. Source code and details are confidential under NDA.',
    tags: ['Full-Stack Web', 'REST API', 'Database'],
    link: null,
  },
  {
    slug: 'database-querier',
    title: 'Database Querier',
    description:
      'An agentic AI application, powered by the Gemini free tier, that leverages Large Language Models to translate natural language prompts into executable database queries, enabling autonomous and intelligent data retrieval.',
    tags: ['LLM', 'Go', 'MongoDB', 'API'],
    link: { label: 'Repository', href: 'https://github.com/rey-devp/database-querier' },
  },
  {
    slug: 'hand-tracking',
    title: 'Hand Tracking',
    description:
      'A real-time hand tracking application designed to detect and track hand landmarks and gestures via webcam input for interactive control.',
    tags: ['Computer Vision', 'Hand Detection'],
    link: { label: 'Repository', href: 'https://github.com/rey-devp/hand-tracking' },
  },
] as const;

export const experience = [
  {
    kind: 'Education',
    period: '2023 – Present',
    role: 'Applied Bachelor of Informatics Engineering',
    org: 'Universitas Logistik dan Bisnis Internasional · Bandung',
    description:
      'Focusing on software development through academic projects that sharpen programming and structured problem-solving skills.',
  },
  {
    kind: 'Organization',
    period: '2025 – Early 2026',
    role: 'Public Relations Staff – Department Orientation',
    org: 'Department Student Association · ULBI',
    description:
      'Managed communication channels for the event committee, designing and distributing broadcasts to ensure all information was delivered clearly and on time.',
  },
  {
    kind: 'Work',
    period: '2022',
    role: 'Multimedia Intern',
    org: 'Percetakan Attaya · Namlea',
    description:
      'Assisted with daily printing operations and gained hands-on experience in the creative industry, developing graphic design, team collaboration, and adaptability skills.',
  },
  {
    kind: 'Education',
    period: '2020 – 2023',
    role: 'Multimedia',
    org: 'SMKN 7 Buru Namlea',
    description: '',
  },
] as const;

export const certificates = [
  {
    title: 'Learn Go Course',
    issuer: 'Codecademy',
    category: 'Programming',
    year: '2025',
    file: 'sertifikat/Codeacademy certificate.pdf',
  },
  {
    title: 'Java Programming',
    issuer: 'Oracle Academy',
    category: 'Programming',
    year: '2024',
    file: 'sertifikat/clmsCertificate.pdf',
  },
] as const;
