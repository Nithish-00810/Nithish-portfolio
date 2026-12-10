import type { PortfolioData } from '../types/portfolio';

/**
 * Portfolio telemetry dataset for S Nithish (Nithish-00810).
 *
 * Note: StudyForge (OP-01) is the primary featured build. OP-02 through OP-04
 * are customizable starter/showcase entries aligned with S Nithish's active
 * stack and can be updated directly as new repositories are published.
 */
export const portfolioData: PortfolioData = {
  identity: {
    name: 'S Nithish',
    handle: 'Nithish-00810',
    role: 'CSE-Cybersecurity Student & Front-End Developer',
    status: 'ONLINE // 1ST YEAR B.E. CSE (CYBERSECURITY)',
    university: 'Prathyusha Engineering College',
    year: '1st Year (Present)',
    bio: "I'm a first-year CSE Cybersecurity student passionate about technology, programming, and creative problem-solving. I enjoy exploring Linux, developing web applications, and creating 3D models with Blender. Always curious, always learning, and driven to build innovative solutions.",
    focusAreas: [
      'Cybersecurity & Linux Systems',
      'Front-End Web Development',
      'Python & SQL Tooling',
      '3D Modeling with Blender',
    ],
  },
  skills: [
    {
      id: 'frontend-web',
      code: 'MOD-01 // FRONT-END & WEB',
      category: 'Front-End & Web Engineering',
      items: [
        { name: 'HTML', tag: 'MARKUP', status: 'CORE' },
        { name: 'CSS', tag: 'STYLING', status: 'CORE' },
        { name: 'React', tag: 'UI FRAMEWORK', status: 'ACTIVE' },
        { name: 'Tailwind CSS', tag: 'DESIGN SYSTEM', status: 'ACTIVE' },
        { name: 'TypeScript', tag: 'TYPE SAFETY', status: 'EXPLORING' },
      ],
    },
    {
      id: 'cyber-systems',
      code: 'MOD-02 // CYBERSECURITY & SYSTEMS',
      category: 'Cybersecurity & Systems',
      items: [
        { name: 'Linux', tag: 'OS / CLI', status: 'CORE' },
        { name: 'Python', tag: 'SCRIPTING', status: 'CORE' },
        { name: 'Git & GitHub', tag: 'VERSION CONTROL', status: 'ACTIVE' },
        { name: 'Bash / Shell', tag: 'AUTOMATION', status: 'EXPLORING' },
      ],
    },
    {
      id: 'creative-data',
      code: 'MOD-03 // CREATIVE & DATA',
      category: 'Creative & Data Tooling',
      items: [
        { name: 'SQL', tag: 'RELATIONAL DATA', status: 'ACTIVE' },
        { name: 'Blender', tag: '3D MODELING', status: 'ACTIVE' },
      ],
    },
  ],
  projects: [
    {
      id: 'cybertrace',
      codeName: 'OP-01 // CYBERTRACE',
      title: 'CyberTrace AI Agent',
      category: 'Cybersecurity',
      summary:
        'A defensive cybersecurity investigation agent that analyzes logs, emails, URLs, IPs, and files, then correlates evidence into a risk-scored investigation report with clear observed-vs-heuristic findings.',
      highlights: [
        'Modular analyzers for logs, phishing/email indicators, URL/IP intelligence, and file metadata with SHA-256 hashing',
        'Risk engine and event correlator that generate timelines, confidence scores, and actionable investigation summaries',
        'FastAPI backend with SQLite storage, per-user isolation, auth, evidence uploads, and PDF report generation',
      ],
      techStack: ['Python', 'FastAPI', 'SQLite', 'Security Analysis', 'ReportLab'],
      repoUrl: 'https://github.com/Nithish-00810/cybertrace',
      status: 'ACTIVE',
    },
    {
      id: 'studyforge',
      codeName: 'OP-02 // STUDYFORGE',
      title: 'StudyForge',
      category: 'Web App',
      summary:
        'An offline-first student productivity PWA for managing tasks, Pomodoro focus sessions, study planning, courses, and progress analytics with local-only data storage.',
      highlights: [
        'Task, course, syllabus/exam, and focus-timer workflows built for distraction-free study planning',
        'Offline-first PWA behavior with service worker caching and localStorage persistence (no backend required)',
        'Lightweight, dependency-free front-end designed to run on any static server',
      ],
      techStack: ['HTML', 'CSS', 'JavaScript', 'PWA', 'Service Worker'],
      repoUrl: 'https://github.com/Nithish-00810/studyforge-webapp',
      status: 'ACTIVE',
    },
    {
      id: 'spidey-qtile',
      codeName: 'OP-03 // SPIDEY_QTILE',
      title: 'Spidey Qtile',
      category: 'Linux & Ricing',
      summary:
        'A Spider-Man-inspired Qtile desktop configuration for Linux focused on a fast, keyboard-driven workflow with a clean, minimal, and customizable Python-based setup.',
      highlights: [
        'Custom Qtile configuration with themed bar, workspace flow, and keyboard-centric navigation',
        'Lightweight desktop environment tuned for speed and daily Linux use',
        'Modular Python config structure that is easy to extend and personalize',
      ],
      techStack: ['Python', 'Qtile', 'Linux', 'Dotfiles'],
      repoUrl: 'https://github.com/Nithish-00810/spidey-qtile',
      status: 'ACTIVE',
    },
    {
      id: 'cool-hypr-config',
      codeName: 'OP-04 // COOL_HYPR_CONFIG',
      title: 'Cool Hyprland Config',
      category: 'Linux & Ricing',
      summary:
        'A minimal, dark-themed Hyprland dotfiles setup for Arch Linux that brings together Waybar, Rofi, SwayNC, and Kitty into a cohesive keyboard-driven desktop experience.',
      highlights: [
        'Integrated Hyprland desktop stack with coordinated bar, launcher, notifications, and terminal configs',
        'Dark, efficiency-focused aesthetic tuned for lightweight hardware',
        'Reusable dotfiles structure for quickly replicating the full environment',
      ],
      techStack: ['Hyprland', 'Waybar', 'Rofi', 'Linux', 'Dotfiles'],
      repoUrl: 'https://github.com/Nithish-00810/cool-hypr-config',
      status: 'ACTIVE',
    },
  ],
  comms: {
    email: 'nithishselvam51@gmail.com',
    githubHandle: 'Nithish-00810',
    githubUrl: 'https://github.com/Nithish-00810',
    socials: [
      {
        label: 'GitHub',
        handle: 'Nithish-00810',
        url: 'https://github.com/Nithish-00810',
        platform: 'github',
      },
      {
        label: 'Email',
        handle: 'nithishselvam51@gmail.com',
        url: 'mailto:nithishselvam51@gmail.com',
        platform: 'mail',
      },
    ],
  },
};
