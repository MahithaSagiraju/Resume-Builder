import { generateId } from './generateId';

export const defaultResumeData = {
  personal: {
    fullName: 'Alexandra Chen',
    professionalTitle: 'Senior Full Stack Developer',
    email: 'alexandra.chen@email.com',
    phone: '+1 (555) 234-7890',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexandrachen',
    github: 'github.com/alexandrachen',
    portfolio: 'alexandrachen.dev',
    summary:
      'Results-driven software engineer with 6+ years building scalable web applications. Passionate about clean architecture, user-centric design, and mentoring junior developers. Proven track record delivering high-impact products at fast-paced startups.',
    profileImage: '',
  },
  skills: [
    { id: generateId(), name: 'React / Next.js', level: 'Expert' },
    { id: generateId(), name: 'TypeScript', level: 'Expert' },
    { id: generateId(), name: 'Node.js', level: 'Advanced' },
    { id: generateId(), name: 'PostgreSQL', level: 'Advanced' },
    { id: generateId(), name: 'AWS / Docker', level: 'Intermediate' },
    { id: generateId(), name: 'GraphQL', level: 'Advanced' },
  ],
  education: [
    {
      id: generateId(),
      school: 'Stanford University',
      degree: 'Master of Science',
      branch: 'Computer Science',
      startYear: '2016',
      endYear: '2018',
      grade: '3.9 GPA',
    },
    {
      id: generateId(),
      school: 'UC Berkeley',
      degree: 'Bachelor of Science',
      branch: 'Electrical Engineering & CS',
      startYear: '2012',
      endYear: '2016',
      grade: '3.8 GPA',
    },
  ],
  experience: [
    {
      id: generateId(),
      company: 'TechFlow Inc.',
      role: 'Senior Full Stack Developer',
      duration: 'Jan 2022 — Present',
      responsibilities:
        'Led migration of monolith to microservices, reducing deploy time by 60%.\nBuilt real-time analytics dashboard serving 50K+ daily users.\nMentored team of 4 engineers; established code review standards.',
    },
    {
      id: generateId(),
      company: 'StartupLabs',
      role: 'Full Stack Developer',
      duration: 'Jun 2019 — Dec 2021',
      responsibilities:
        'Developed customer-facing SaaS platform from MVP to Series A.\nImplemented CI/CD pipeline and automated testing (85% coverage).\nCollaborated with design team on component library.',
    },
  ],
  projects: [
    {
      id: generateId(),
      title: 'DevMetrics Dashboard',
      description:
        'Open-source developer productivity dashboard with GitHub integration and team insights.',
      technologies: 'React, D3.js, Node.js, MongoDB',
      github: 'github.com/alexandrachen/devmetrics',
      liveLink: 'devmetrics.app',
    },
    {
      id: generateId(),
      title: 'TaskFlow API',
      description:
        'RESTful task management API with OAuth2, webhooks, and rate limiting.',
      technologies: 'Express, PostgreSQL, Redis, Docker',
      github: 'github.com/alexandrachen/taskflow',
      liveLink: '',
    },
  ],
  certifications: [
    {
      id: generateId(),
      name: 'AWS Solutions Architect Associate',
      organization: 'Amazon Web Services',
      year: '2023',
    },
    {
      id: generateId(),
      name: 'Professional Scrum Master I',
      organization: 'Scrum.org',
      year: '2021',
    },
  ],
  sectionOrder: ['skills', 'education', 'experience', 'projects', 'certifications'],
};
