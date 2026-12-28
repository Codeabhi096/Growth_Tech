// Purpose: Provide local Phase 1 Case Studies data covering client context, challenges,
// solutions, implementation approaches, deliverables, outcomes, and related services.
// Key dependencies: None (uses unique verified Pexels image URLs).
// State/Auth notes: Demo/editorial records served through localAdapter; replace with API in Phase 2.

export const caseStudyCategories = [
  'All',
  'E-commerce',
  'CRM & ERP',
  'Cloud',
  'Healthcare',
  'AI & Data',
  'Financial Services'
];

export const caseStudiesData = [
  {
    slug: 'pulse-operations-suite',
    code: 'CS-01',
    title: 'Unifying Distributed Field Operations & Reporting',
    client: 'Pulse Systems',
    industry: 'Operations & Logistics',
    category: 'CRM & ERP',
    year: '2026',
    duration: '22 weeks',
    featured: true,
    image: 'https://images.pexels.com/photos/5912324/pexels-photo-5912324.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Operations dashboard displaying real-time analytics and performance metrics on a laptop screen.',
    summary:
      'Replaced disconnected spreadsheets and email threads with a role-based CRM and operations platform supporting dispatch, SLA tracking, and executive reporting.',
    context:
      'Pulse Systems manages field service teams across multiple regions. As ticket volume doubled, coordinators struggled to reconcile job statuses, customer updates, and billing across four separate tools.',
    challenge:
      'Fragmented workflows caused delayed handoffs between sales, dispatch, and finance. Leadership lacked a reliable weekly view of open SLAs, technician utilization, or overdue invoices.',
    solution:
      'Sernite architected a centralized web platform with structured ticket lifecycles, role-based views, automated SLA alerts, and REST API connectors to Pulse’s existing accounting software.',
    approach: [
      'Shadowed dispatchers and finance staff to map end-to-end handoffs and failure points.',
      'Designed clean role-specific dashboards in Figma and validated key workflows with frontline users.',
      'Delivered the platform in three phased releases—ticketing core, dispatch scheduling, and reporting.',
      'Ran parallel migration checks and staff onboarding workshops before retiring legacy sheets.'
    ],
    deliverables: [
      'Role-based CRM & dispatch web application',
      'Automated SLA escalation & status notification engine',
      'Executive KPI dashboard with CSV/PDF export',
      'REST API integration layer & technical runbook'
    ],
    outcomes: [
      { metric: 'Unified Hub', label: 'Single source of truth replacing 4 disconnected tools' },
      { metric: 'Faster Handoffs', label: 'Automated routing between sales, dispatch, and billing' },
      { metric: 'Live Visibility', label: 'Real-time SLA monitoring for regional managers' }
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    relatedServices: [
      { label: 'Custom CRM & ERP', path: '/crm-erp-development' },
      { label: 'Software Development', path: '/software-development' },
      { label: 'UI/UX Design', path: '/ui-ux-design' }
    ],
    projectPath: '/projects/pulse-operations'
  },
  {
    slug: 'carebridge-patient-portal',
    code: 'CS-02',
    title: 'Accessible Digital Intake & Scheduling for Care Teams',
    client: 'CareBridge Clinics',
    industry: 'Healthcare',
    category: 'Healthcare',
    year: '2026',
    duration: '14 weeks',
    featured: false,
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Doctor reviewing digital health records with a patient on a tablet during a clinic consultation.',
    summary:
      'Modernized patient appointment booking, pre-visit intake forms, and clinician schedule views into one accessible, mobile-first experience.',
    context:
      'CareBridge operates outpatient clinics serving diverse age groups. Patients frequently abandoned desktop-only PDF intake forms and relied on front-desk phone calls for routine rescheduling.',
    challenge:
      'Paper and PDF intake created duplicate data entry for reception staff, slowed check-in times, and left patients without clear confirmation or preparation instructions.',
    solution:
      'We built a WCAG-minded patient portal paired with a simplified clinic admin view featuring guided multi-step forms, accessible contrast, and structured appointment status tracking.',
    approach: [
      'Conducted usability interviews with patients and reception staff across two clinic locations.',
      'Established high-contrast typography, large touch targets, and clear plain-language form steps.',
      'Built validated client/server intake APIs with strict role separation for staff records.',
      'Rolled out in a single clinic pilot first, refined wording from feedback, then expanded network-wide.'
    ],
    deliverables: [
      'Responsive patient booking & digital intake portal',
      'Staff scheduling & check-in review dashboard',
      'WCAG-minded accessible component library',
      'Validation, error handling & deployment documentation'
    ],
    outcomes: [
      { metric: 'Mobile-First', label: 'Guided booking & intake built for phone and tablet screens' },
      { metric: 'Cleaner Intake', label: 'Structured validation reduced incomplete patient forms' },
      { metric: 'Calm Front Desk', label: 'Staff review verified records before patients arrive' }
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Accessibility'],
    relatedServices: [
      { label: 'Web Development', path: '/web-development' },
      { label: 'UI/UX Design', path: '/ui-ux-design' },
      { label: 'Mobile App Development', path: '/mobile-app-development' }
    ],
    projectPath: '/portfolio'
  },
  {
    slug: 'meridian-cloud-modernization',
    code: 'CS-03',
    title: 'Zero-Downtime Cloud Migration for Peak Logistics Demand',
    client: 'Meridian Logistics',
    industry: 'Freight & Supply Chain',
    category: 'Cloud',
    year: '2025',
    duration: '14 weeks',
    featured: false,
    image: 'https://images.pexels.com/photos/17489163/pexels-photo-17489163/free-photo-of-computer-server-in-data-center-room.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Modern server racks inside a climate-controlled cloud data center.',
    summary:
      'Transitioned a monolithic dispatch platform to containerized cloud infrastructure with automated CI/CD pipelines, health checks, and observability.',
    context:
      'Meridian’s tracking platform experienced seasonal traffic surges during regional freight peaks. Manual server deployments and single-host bottlenecks put customer SLAs at risk.',
    challenge:
      'Every release required late-night maintenance windows, rollbacks were manual, and engineers lacked centralized logging to diagnose slow API endpoints quickly.',
    solution:
      'Sernite containerized core Node.js services, introduced automated CI/CD checks, added structured monitoring with health endpoints, and executed a phased traffic cutover.',
    approach: [
      'Audited runtime bottlenecks, database query patterns, and environment configuration drift.',
      'Containerized backend APIs and standardized staging and production pipelines.',
      'Implemented automated smoke tests, health monitoring, and documented rollback playbooks.',
      'Shifted production traffic incrementally while monitoring error rates and latency.'
    ],
    deliverables: [
      'Containerized cloud runtime & environment templates',
      'Automated CI/CD build, test & release pipeline',
      'Centralized logging, uptime alerts & health endpoints',
      'Disaster recovery & rollback operations handbook'
    ],
    outcomes: [
      { metric: 'Zero Downtime', label: 'Phased cutover completed without interrupting live tracking' },
      { metric: 'Safe Releases', label: 'Repeatable CI/CD replaced manual late-night deploys' },
      { metric: 'Clear Telemetry', label: 'Fast root-cause visibility across services and APIs' }
    ],
    technologies: ['Node.js', 'Docker', 'AWS', 'CI/CD', 'MongoDB'],
    relatedServices: [
      { label: 'Cloud Computing', path: '/cloud-computing' },
      { label: 'Software Development', path: '/software-development' }
    ],
    projectPath: '/portfolio'
  },
  {
    slug: 'atlas-commerce-modernization',
    code: 'CS-04',
    title: 'Multi-Channel Storefront & Live Inventory Engine',
    client: 'Atlas Retail Group',
    industry: 'Retail & Commerce',
    category: 'E-commerce',
    year: '2026',
    duration: '18 weeks',
    featured: false,
    image: 'https://images.pexels.com/photos/17489157/pexels-photo-17489157/free-photo-of-close-up-of-computer-hardware.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'High-performance computing hardware representing scalable digital commerce infrastructure.',
    summary:
      'Built a fast, mobile-first commerce storefront connected to real-time warehouse stock, order workflows, and payment reconciliation.',
    context:
      'Atlas sells across online storefronts and regional physical locations. Rapid catalog growth exposed performance issues and frequent stock mismatches between channels.',
    challenge:
      'Customers encountered slow mobile product pages and out-of-stock cancellations after checkout, eroding trust and creating extra support tickets for fulfillment teams.',
    solution:
      'We designed a decoupled React storefront backed by a unified Express/MongoDB order and inventory API that keeps stock counts synchronized across retail and warehouse teams.',
    approach: [
      'Audited the mobile checkout funnel to remove unnecessary steps and slow assets.',
      'Modeled unified SKU, stock reservation, and order status schemas in MongoDB.',
      'Built responsive catalog browsing, filtering, cart, and order tracking flows.',
      'Load-tested peak promo scenarios and trained warehouse staff on the new order console.'
    ],
    deliverables: [
      'Responsive React e-commerce storefront & checkout',
      'Unified product, cart & order management REST API',
      'Real-time inventory sync dashboard for fulfillment staff',
      'Performance optimization & launch QA report'
    ],
    outcomes: [
      { metric: 'Synced Stock', label: 'Unified inventory view across web and warehouse channels' },
      { metric: 'Faster Mobile', label: 'Lightweight catalog discovery designed for mobile shoppers' },
      { metric: 'Clear Orders', label: 'End-to-end order visibility from checkout to dispatch' }
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    relatedServices: [
      { label: 'E-commerce Development', path: '/e-commerce-development' },
      { label: 'Web Development', path: '/web-development' },
      { label: 'UI/UX Design', path: '/ui-ux-design' }
    ],
    projectPath: '/projects/atlas-commerce'
  },
  {
    slug: 'northstar-advisory-analytics',
    code: 'CS-05',
    title: 'Real-Time Client Reporting & Risk Portal',
    client: 'Northstar Financial',
    industry: 'Financial Services',
    category: 'Financial Services',
    year: '2025',
    duration: '16 weeks',
    featured: false,
    image: 'https://images.pexels.com/photos/8511933/pexels-photo-8511933.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Financial analyst inspecting interactive charts and reporting dashboards on a laptop.',
    summary:
      'Delivered a secure self-service client portal with JWT authentication, role-based access control, and structured portfolio reporting views.',
    context:
      'Northstar advisors spent several hours each week compiling manual status summaries and emailing sensitive spreadsheets to clients requesting updates.',
    challenge:
      'Static attachments created version confusion, delayed responses to client queries, and fell short of the firm’s security and auditability expectations.',
    solution:
      'Sernite created a protected web portal with authenticated sessions, granular advisor/client permissions, document approval tracking, and clean interactive summary views.',
    approach: [
      'Defined security, session expiry, and role-boundary rules with Northstar’s compliance lead.',
      'Prototyped uncluttered financial summary cards prioritized for readability.',
      'Implemented protected backend APIs with strict server-side input validation and audit logs.',
      'Conducted cross-device testing and role-permission verification prior to launch.'
    ],
    deliverables: [
      'Authenticated client & advisor web portal',
      'JWT session handling & role-based access control',
      'Interactive status & document approval workflows',
      'Security verification & API documentation suite'
    ],
    outcomes: [
      { metric: 'Role Guarded', label: 'Strict server-side access checks across client accounts' },
      { metric: 'Self-Service', label: 'Clients check current updates without waiting on emails' },
      { metric: 'Audit Ready', label: 'Structured history of approvals and status changes' }
    ],
    technologies: ['React', 'Node.js', 'JWT', 'Express', 'MongoDB'],
    relatedServices: [
      { label: 'Web Development', path: '/web-development' },
      { label: 'Software Development', path: '/software-development' },
      { label: 'Cloud Computing', path: '/cloud-computing' }
    ],
    projectPath: '/portfolio'
  },
  {
    slug: 'lumen-ai-knowledge-pipeline',
    code: 'CS-06',
    title: 'Governed AI Search Across Internal Advisory Knowledge',
    client: 'Lumen Advisory',
    industry: 'Professional Services',
    category: 'AI & Data',
    year: '2026',
    duration: '12 weeks',
    featured: false,
    image: 'https://images.pexels.com/photos/5480781/pexels-photo-5480781.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Structured server infrastructure powering secure enterprise AI indexing and data pipelines.',
    summary:
      'Built an internal knowledge search and summarization assistant that surfaces source-cited answers while respecting department access rules.',
    context:
      'Consultants at Lumen needed to reference hundreds of policy updates, templates, and prior engagement briefs stored across nested shared folders.',
    challenge:
      'Keyword search returned noisy results, wasting billable research time, while general-purpose AI tools lacked internal citations and data governance.',
    solution:
      'We engineered a scoped retrieval interface connecting curated internal documents with source-linked summaries, feedback controls, and role-aware filtering.',
    approach: [
      'Audited document freshness, ownership, and department-level confidentiality boundaries.',
      'Designed a calm search interface emphasizing direct source links and confidence notes.',
      'Built a narrow pilot for one practice team with human review and feedback flagging.',
      'Refined ranking quality based on real weekly queries before preparing wider rollout.'
    ],
    deliverables: [
      'Internal AI-assisted knowledge search interface',
      'Document ingestion & role-filtered retrieval pipeline',
      'Source citation links & feedback flagging workflow',
      'Governance guidelines & evaluation benchmark set'
    ],
    outcomes: [
      { metric: 'Source Cited', label: 'Every summary links back to approved internal documents' },
      { metric: 'Access Aware', label: 'Retrieval respects team and client permission boundaries' },
      { metric: 'Human Reviewed', label: 'Simple feedback loop keeps internal guidance accurate' }
    ],
    technologies: ['React', 'Node.js', 'Python', 'Vector Search', 'REST APIs'],
    relatedServices: [
      { label: 'AI & Machine Learning', path: '/ai-machine-learning' },
      { label: 'Cloud Computing', path: '/cloud-computing' },
      { label: 'Software Development', path: '/software-development' }
    ],
    projectPath: '/portfolio'
  }
];
