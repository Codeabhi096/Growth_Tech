// Purpose: Provide local Phase 1 portfolio projects and case study summaries.
// Key dependencies: Local media assets under /media/home/.
// State/Auth notes: Demo/editorial records only; replace with backend API in Phase 2.

export const portfolioCategories = [
  'All',
  'Web Platform',
  'E-commerce',
  'CRM & ERP',
  'Mobile App',
  'AI & Data',
  'Cloud'
];

export const portfolioProjects = [
  {
    slug: 'atlas-commerce',
    title: 'Atlas Commerce Platform',
    category: 'E-commerce',
    client: 'Atlas Retail Group',
    year: '2026',
    duration: '18 weeks',
    featured: true,
    isPaid: true,
    accessLabel: 'Paid Sample',
    price: '$49',
    image: '/media/portfolio/atlas-commerce.jpg',
    summary:
      'A unified multi-channel storefront and inventory engine designed to streamline catalog discovery, checkout, and regional fulfillment.',
    highlights: [
      'Modular headless storefront with sub-second page transitions',
      'Real-time inventory sync across web, warehouse, and retail POS',
      'Guided checkout flow reducing cart abandonment friction'
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    challenge:
      'Disconnected legacy storefronts caused inconsistent pricing, manual stock reconciliation, and slow mobile checkout across growing regional markets.',
    solution:
      'Sernite architected a centralized commerce API paired with a fast, accessible React storefront and role-based operations console.',
    outcome:
      'Teams gained a single source of truth for orders and inventory while customers experienced a consistent, mobile-first shopping journey.'
  },
  {
    slug: 'pulse-operations',
    title: 'Pulse Operations Suite',
    category: 'CRM & ERP',
    client: 'Pulse Systems',
    year: '2026',
    duration: '22 weeks',
    featured: true,
    isPaid: true,
    accessLabel: 'Paid Sample',
    price: '$59',
    image: '/media/portfolio/pulse-operations.jpg',
    summary:
      'A custom operational hub connecting customer onboarding, field service scheduling, invoicing, and live performance reporting.',
    highlights: [
      'Role-based dashboards for sales, dispatch, and finance teams',
      'Automated SLA tracking with escalations and audit trails',
      'REST API connectors for legacy accounting and email tools'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    challenge:
      'Critical customer requests lived across spreadsheets, email threads, and siloed tools, creating delivery bottlenecks and poor visibility.',
    solution:
      'We designed and built a tailored CRM/ERP workflow platform centered on clear handoffs, automated notifications, and executive reporting.',
    outcome:
      'Service teams reduced manual coordination overhead and leadership gained reliable, real-time visibility into pipeline and fulfillment.'
  },
  {
    slug: 'northstar-mobile',
    title: 'Northstar Mobile Experience',
    category: 'Mobile App',
    client: 'Northstar Financial',
    year: '2025',
    duration: '16 weeks',
    featured: true,
    isPaid: true,
    accessLabel: 'Paid Sample',
    price: '$49',
    image: '/media/portfolio/northstar-mobile.jpg',
    summary:
      'A cross-platform self-service mobile app enabling customers to track requests, approve documents, and message specialists securely.',
    highlights: [
      'Offline-ready request drafts and encrypted local caching',
      'Biometric sign-in with structured session management',
      'Accessible component system supporting dynamic text scaling'
    ],
    technologies: ['React Native', 'Node.js', 'Express', 'JWT'],
    challenge:
      'Customers relied on phone calls and email attachments for routine status checks and approvals, straining support teams.',
    solution:
      'Sernite delivered an intuitive mobile companion connected to a secure notification and document workflow backend.',
    outcome:
      'Self-service adoption increased while support teams could focus on higher-value advisory conversations.'
  },
  {
    slug: 'meridian-cloud-migration',
    title: 'Meridian Cloud Modernization',
    category: 'Cloud',
    client: 'Meridian Logistics',
    year: '2025',
    duration: '14 weeks',
    featured: false,
    isPaid: true,
    accessLabel: 'Paid Sample',
    price: '$69',
    image: '/media/portfolio/meridian-cloud.jpg',
    summary:
      'Containerized infrastructure modernization and CI/CD automation for a high-availability dispatch and tracking platform.',
    highlights: [
      'Zero-downtime phased migration from monolithic hosting',
      'Automated testing, linting, and deployment pipelines',
      'Structured logging, alerting, and cost-monitoring guardrails'
    ],
    technologies: ['Node.js', 'Docker', 'AWS', 'CI/CD'],
    challenge:
      'Manual deployments and fragile server scaling led to late-night outages during seasonal freight spikes.',
    solution:
      'We decomposed critical services, standardized environments with containers, and introduced repeatable release pipelines with health checks.',
    outcome:
      'Engineering teams gained predictable deployments and resilient auto-scaling under peak operational load.'
  },
  {
    slug: 'lumen-knowledge-ai',
    title: 'Lumen Knowledge Assistant',
    category: 'AI & Data',
    client: 'Lumen Advisory',
    year: '2026',
    duration: '12 weeks',
    featured: false,
    isPaid: true,
    accessLabel: 'Paid Sample',
    price: '$79',
    image: 'https://images.pexels.com/photos/8386437/pexels-photo-8386437.jpeg?auto=compress&cs=tinysrgb&w=1600',
    summary:
      'An internal AI-assisted search and summarization portal helping consultants locate policy answers and prior project templates quickly.',
    highlights: [
      'Source-cited answers linking directly to approved internal docs',
      'Role-aware retrieval honoring department access boundaries',
      'Feedback loop for teams to flag outdated guidance'
    ],
    technologies: ['React', 'Node.js', 'Python', 'Vector Search'],
    challenge:
      'Consultants spent hours searching shared drives for approved templates, compliance notes, and technical precedents.',
    solution:
      'We built a governed knowledge interface combining semantic search with clear document citations and access controls.',
    outcome:
      'Teams retrieved trustworthy internal guidance faster while maintaining strict governance over sensitive material.'
  },
  {
    slug: 'harbor-web-portal',
    title: 'Harbor Client Web Portal',
    category: 'Web Platform',
    client: 'Harbor Education',
    year: '2025',
    duration: '10 weeks',
    featured: false,
    isPaid: true,
    accessLabel: 'Paid Sample',
    price: '$39',
    image: '/media/portfolio/harbor-portal.jpg',
    summary:
      'An accessible web portal uniting enrollment workflows, schedules, resource libraries, and parent-educator communication.',
    highlights: [
      'WCAG-minded keyboard navigation and high-contrast typography',
      'Guided multi-step enrollment with instant validation feedback',
      'Responsive layouts tested across phones, tablets, and desktops'
    ],
    technologies: ['React', 'Vite', 'Express', 'MongoDB'],
    challenge:
      'Families struggled with PDF forms and desktop-only pages when completing seasonal enrollment and viewing updates.',
    solution:
      'Sernite rebuilt the portal as a fast, mobile-first web application with clear step indicators and structured admin workflows.',
    outcome:
      'Enrollment became simpler for families and staff spent less time chasing incomplete paperwork.'
  }
];
