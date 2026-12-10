export interface EducationItem {
  id: string;
  institution: string;
  location?: string;
  degree: string;
  focus: string;
  status: string;
}

export interface SkillCategory {
  id: 'languages' | 'frameworks' | 'tools';
  title: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  detailedSummary: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  description: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Aryan Kumawat',
  tagline: 'B.Tech CSE (AIML) Student & Full-Stack / AI Developer',
  bio: 'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning. Focused on engineering modern full-stack web applications, intuitive cybersecurity interfaces, and efficient algorithmic solutions.',
  phone: '+91 9001093009',
  location: 'Rajasthan, India',
  emailPlaceholder: 'aryankumawat.dev@example.com',
  githubUrl: 'https://github.com/aryankmt07',
  githubHandle: 'github.com/aryankmt07',
  heroImage: '/src/assets/images/hero_developer_workspace_1796405752161.jpg',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Degree Track',
    value: 'B.Tech CSE (AIML)',
  },
  {
    label: 'Core Focus',
    value: 'Full-Stack & AI Systems',
  },
  {
    label: 'Problem Solving',
    value: 'Active LeetCode Streaks',
  },
  {
    label: 'Location',
    value: 'Rajasthan & Bengaluru',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'reva-university',
    institution: 'REVA University, Bengaluru',
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    focus: 'Coursework in Artificial Intelligence, Machine Learning, Data Structures, Algorithms, Computer Graphics, and Full-Stack Software Engineering.',
    status: 'Undergraduate',
  },
  {
    id: 'narayana-pu',
    institution: 'Narayana PU College',
    degree: 'Pre-University Education (Class XII)',
    focus: 'Senior Secondary Science curriculum centered on Mathematics, Physics, Chemistry, and foundational analytical problem solving.',
    status: 'Completed',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Core programming, systems logic, and web markup foundations.',
    items: ['C', 'Python', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Web',
    summary: 'Component-driven interfaces, build tooling, and server runtime.',
    items: ['React', 'Vite', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'tools',
    title: 'Tools & Cloud',
    summary: 'Version control, collaborative workflows, deployment, and Unix environments.',
    items: ['Git', 'GitHub', 'Vercel', 'Linux'],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'scholarflow-ai',
    title: 'ScholarFlow AI',
    category: 'Full-Stack AI Platform',
    shortDescription:
      'College feedback and support platform with role-based portals, AI analysis, analytics, notifications, and report exports.',
    detailedSummary:
      'ScholarFlow AI is a full-stack student feedback platform that helps colleges collect concerns, protect anonymous submissions, and turn campus feedback into actionable improvements. It combines student and administrator portals with Gemini-powered sentiment analysis, structured issue summaries, real-time status tracking, analytics, and CSV/PDF reporting.',
    highlights: [
      'Role-based student and administrator experiences with secure local or Firebase authentication',
      'Gemini sentiment, urgency, category, PII-redaction, clustering, and recommendation workflows',
      'PostgreSQL analytics dashboards with filtering, KPI trends, issue heatmaps, and CSV/PDF exports',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Gemini AI',
      'Firebase',
    ],
    githubUrl: 'https://github.com/abhilashsharma515-create/Student-support-Feedback',
    imageUrl: '/src/assets/images/project_scholarflow_ai.svg',
    imageAlt: 'ScholarFlow AI dashboard with student feedback cards, analytics charts, and an indigo campus support theme',
  },
  {
    id: 'cybo-cybershield',
    title: 'Cybo (CyberShield)',
    category: 'Cybersecurity Interface',
    shortDescription:
      'Web-based cybersecurity monitoring and threat-awareness interface built with React, TypeScript, and Vite.',
    detailedSummary:
      'Cybo (CyberShield) is an interactive web platform designed to surface security posture indicators, threat-awareness workflows, and structured defensive telemetry inside a responsive browser interface.',
    highlights: [
      'Modular React and TypeScript component architecture for real-time security views',
      'Fast Vite bundling and responsive dark-slate visual hierarchy for rapid scanning',
      'Structured threat-awareness workflows focused on clarity and operational usability',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/aryankmt07',
    imageUrl: '/src/assets/images/project_cybo_shield_1796405751538.jpg',
    imageAlt: 'Isometric dark-slate and indigo cybersecurity defense interface visualization for Cybo CyberShield',
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    category: 'Systems & Graphics Engine',
    shortDescription:
      'C-based interactive 2D primitive rendering and geometric transformation engine (line, circle, polygon, scaling/rotation).',
    detailedSummary:
      'A low-level interactive graphics engine written in C implementing foundational rasterization algorithms alongside matrix-driven 2D geometric transformations.',
    highlights: [
      'Interactive rendering of lines, circles, and multi-vertex polygons from coordinate inputs',
      'Affine geometric transformation pipeline supporting dynamic scaling and rotation',
      'Deterministic C memory management and crisp coordinate-space calculation',
    ],
    techStack: ['C', 'Computer Graphics', 'Linear Algebra', 'Linux'],
    githubUrl: 'https://github.com/aryankmt07',
    imageUrl: '/src/assets/images/project_graphics_engine_1796405751656.jpg',
    imageAlt: 'Precision 2D wireframe polygons, concentric circles, and rotation axes on a dark-slate drafting grid',
  },
  {
    id: 'todo-task-manager',
    title: 'TO-DO Task Manager',
    category: 'Web Productivity App',
    shortDescription:
      'Responsive TypeScript task tracking web app with real-time state updates and priority filtering.',
    detailedSummary:
      'A clean, type-safe task management application engineered for immediate responsiveness, instant state synchronization, and streamlined priority triage across desktop and mobile viewports.',
    highlights: [
      'Strongly typed state transitions in TypeScript preventing invalid task mutations',
      'Real-time task creation, completion toggles, and instant priority-based filtering',
      'Responsive layout engineered for zero-friction daily task tracking',
    ],
    techStack: ['TypeScript', 'React', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/aryankmt07',
    imageUrl: '/src/assets/images/project_task_manager_1796405753881.jpg',
    imageAlt: 'Modular dark-slate task interface cards with indigo priority indicator bars',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'udemy-cert',
    title: 'Udemy Certification',
    issuer: 'Udemy',
    focus: 'Applied software development, modern web workflows, and hands-on engineering fundamentals.',
  },
  {
    id: 'ideateblr-cert',
    title: 'IdeateBLR Ideathon Certificate',
    issuer: 'IdeateBLR',
    focus: 'Collaborative ideation, rapid solution architecture, and technical problem framing.',
  },
  {
    id: 'ibm-cert',
    title: 'IBM Certification',
    issuer: 'IBM',
    focus: 'Technical foundation in computing, AI/ML concepts, and enterprise engineering practices.',
  },
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'sih-hackathon',
    title: 'Attended Smart India Hackathon (SIH)',
    context: 'National Innovation Initiative',
    description:
      'Participated in the Smart India Hackathon, collaborating under tight timelines to design and prototype practical technology solutions.',
  },
  {
    id: 'leetcode-streaks',
    title: 'Consistent LeetCode Problem Solver',
    context: 'Algorithms & Data Structures',
    description:
      'Maintains active daily solving streaks on LeetCode, strengthening proficiency in graphs, dynamic programming, and time-space optimization.',
  },
];
