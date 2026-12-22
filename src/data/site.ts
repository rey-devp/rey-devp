export const site = {
  name: 'Raihan Aditya Hermawan',
  firstName: 'Raihan',
  role: 'Software Engineer',
  location: 'Bandung City',
  email: 'rey.devp@gmail.com',
  github: 'https://github.com/rey-devp/',
  linkedin: 'https://www.linkedin.com/in/raihan-aditya-hermawan-99a9a3328/',
  resumePath: 'resume.pdf',
  availability: 'Open for Internship / Full-time',
  description:
    'I am a software engineer passionate about building efficient, functional, and innovative digital experiences.',
  bio: 'I blend engineering and design to build interfaces that feel deliberate, calm, and precise without sacrificing performance or accessibility.',
  stats: [
    { label: 'Experience', value: '2+ Years' },
    { label: 'Projects', value: '10+' },
    { label: 'Focus', value: 'Web · Product' },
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
    items: ['Golang', 'Express JS', 'Laravel'],
  },
  {
    title: 'Frontend Engineering',
    description: 'Interfaces with clear hierarchy and purposeful motion.',
    items: ['React JS', 'JavaScript'],
  },
  {
    title: 'Data & Deployment',
    description: 'From persistence to shipping it live.',
    items: ['MongoDB', 'Vercel'],
  },
] as const;

export const projects = [
  {
    slug: 'chatbot-kawai',
    title: 'Chatbot Kawai',
    description:
      'An interactive web-based chatbot interface built to serve user interactions smartly and responsively.',
    tags: ['React JS', 'Frontend', 'API'],
    link: { label: 'Live Demo', href: 'https://kawai-frontend.vercel.app/' },
  },
  {
    slug: 'lumyena-store',
    title: 'Webstore LumYena Store',
    description:
      'An e-commerce platform for managing products and sales with an efficient data management system.',
    tags: ['Golang', 'MongoDB', 'Web'],
    link: { label: 'Repository', href: 'https://github.com/rey-devp/LumYena-Store' },
  },
] as const;

export const experience = [
  {
    period: '2023 – Present · 6th semester',
    role: 'Informatics Engineering Student',
    org: 'Logistics and International Business University',
    description:
      'Actively attending lectures with a focus on software development. Involved in various academic projects to hone programming and structured problem-solving skills.',
  },
  {
    period: '2025 – Early 2026',
    role: 'Public Relations Staff – Department Orientation',
    org: 'Department Student Association',
    description:
      'Responsible for managing committee communication channels. Designing and distributing communication networks effectively to ensure all event information is conveyed clearly and timely.',
  },
  {
    period: '2022 · 3 months',
    role: 'Internship (Multimedia)',
    org: 'Attaya Namlea Printing',
    description:
      'Gained hands-on experience in the creative industry by assisting with daily printing operations. Developed design skills, team collaboration, and adaptability in a professional work environment.',
  },
] as const;

export const certificates = [
  {
    title: 'Learn Go Course',
    issuer: 'Codecademy',
    category: 'Programming',
    file: 'sertifikat/Codeacademy certificate.pdf',
  },
  {
    title: 'Java Programming',
    issuer: 'Oracle Academy',
    category: 'Programming',
    file: 'sertifikat/clmsCertificate.pdf',
  },
] as const;
