// Purpose: Provide local Phase 1 career openings, culture highlights, and hiring steps.
// Key dependencies: None.
// State/Auth notes: Demo/editorial records only; applications persist locally in session UI until Phase 2.

export const careerDepartments = [
  'All',
  'Engineering',
  'Design',
  'Cloud & DevOps',
  'Product & Delivery'
];

export const careerBenefits = [
  {
    code: '01',
    title: 'Remote-first flexibility',
    description: 'Work from where you focus best, supported by clear async documentation and thoughtful overlap hours.'
  },
  {
    code: '02',
    title: 'Meaningful ownership',
    description: 'Collaborate directly with product leads and engineers to ship systems that solve real operational problems.'
  },
  {
    code: '03',
    title: 'Continuous learning',
    description: 'Regular architecture reviews, design critiques, and space to explore modern tools responsibly.'
  },
  {
    code: '04',
    title: 'Calm, sustainable pace',
    description: 'Predictable sprint planning, transparent priorities, and respect for focused deep-work time.'
  }
];

export const hiringSteps = [
  { step: '01', title: 'Application review', text: 'Our team reads every submission carefully — no automated keyword rejections.' },
  { step: '02', title: 'Intro conversation', text: 'A 30-minute chat to align on the role, your experience, and what you want to build next.' },
  { step: '03', title: 'Practical discussion', text: 'A collaborative walkthrough of a real-world engineering, design, or delivery scenario.' },
  { step: '04', title: 'Final chat & offer', text: 'Meet your future peers, ask any remaining questions, and receive a clear, timely decision.' }
];

export const careerOpenings = [
  {
    id: 'full-stack-engineer',
    title: 'Full Stack Developer (MERN)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '2–5 years',
    summary:
      'Build responsive React interfaces and dependable Node.js/Express APIs backed by MongoDB for client web platforms and internal dashboards.',
    responsibilities: [
      'Architect reusable React components with clean state boundaries and accessible markup.',
      'Design RESTful API endpoints with validation, authentication, and clear error handling.',
      'Collaborate with UI/UX designers to translate workflows into polished, responsive screens.'
    ],
    requirements: [
      'Strong hands-on experience with React, Node.js, Express, and MongoDB',
      'Understanding of JWT authentication, REST conventions, and Git workflows',
      'Clear written communication and attention to performance and maintainability'
    ]
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Product Designer',
    department: 'Design',
    location: 'Hybrid / Remote',
    type: 'Full-time',
    experience: '2–4 years',
    summary:
      'Shape intuitive, accessible user flows, wireframes, and scalable design systems across web applications, mobile apps, and admin consoles.',
    responsibilities: [
      'Run discovery sessions and map clear user journeys before visual design begins.',
      'Create interactive Figma prototypes and documented component libraries.',
      'Partner with developers during implementation to verify spacing, contrast, and states.'
    ],
    requirements: [
      'Portfolio demonstrating clear UX thinking and clean visual hierarchy',
      'Proficiency with Figma, design tokens, and responsive layout systems',
      'Familiarity with WCAG accessibility standards and usability testing'
    ]
  },
  {
    id: 'mobile-app-engineer',
    title: 'Mobile App Developer (React Native)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '2–5 years',
    summary:
      'Deliver reliable cross-platform iOS and Android applications focused on smooth performance, offline resilience, and intuitive navigation.',
    responsibilities: [
      'Build and maintain shared React Native features for Android and iOS releases.',
      'Integrate secure REST APIs, push notifications, and local caching strategies.',
      'Debug device-specific issues and support App Store / Play Store submissions.'
    ],
    requirements: [
      'Experience shipping production React Native or native mobile apps',
      'Solid JavaScript/TypeScript fundamentals and mobile state management',
      'Eye for touch ergonomics, animations, and platform conventions'
    ]
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    department: 'Cloud & DevOps',
    location: 'Remote',
    type: 'Full-time',
    experience: '3–6 years',
    summary:
      'Improve deployment reliability, observability, and cloud security for multi-service web and mobile applications.',
    responsibilities: [
      'Design CI/CD pipelines for automated linting, builds, tests, and safe rollouts.',
      'Manage containerized workloads, environment secrets, and backup routines.',
      'Monitor application health and help engineering teams optimize infrastructure cost.'
    ],
    requirements: [
      'Hands-on experience with AWS or Azure, Docker, and Linux administration',
      'Knowledge of CI/CD automation (GitHub Actions or similar)',
      'Strong security mindset around least-privilege access and secret handling'
    ]
  },
  {
    id: 'project-delivery-lead',
    title: 'Technical Project Coordinator',
    department: 'Product & Delivery',
    location: 'Hybrid',
    type: 'Full-time',
    experience: '2–4 years',
    summary:
      'Keep multidisciplinary teams aligned across discovery, sprint planning, stakeholder updates, and QA milestones.',
    responsibilities: [
      'Translate business goals into clear, prioritized delivery backlogs.',
      'Facilitate sprint reviews, track risks early, and keep documentation current.',
      'Serve as a calm, proactive point of contact for client stakeholders.'
    ],
    requirements: [
      'Experience coordinating web or software development projects',
      'Strong organizational habits and clear stakeholder communication',
      'Comfort collaborating with engineers, designers, and QA testers'
    ]
  }
];
