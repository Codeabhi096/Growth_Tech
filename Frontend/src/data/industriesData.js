// Purpose: Provide local Phase 1 industry sector data with unique Pexels HD visuals,
// business challenges, solutions, outcomes, and related Sernite service links.
// Key dependencies: None.
// State/Auth notes: Demo/editorial content only; no backend requests required.

export const industriesData = [
  {
    id: 'financial-services',
    code: '01',
    name: 'Financial Services',
    tagline: 'Trustworthy digital platforms for banking, payments, and wealth operations.',
    image: 'https://images.pexels.com/photos/6732203/pexels-photo-6732203.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challenge:
      'Legacy portals, fragmented onboarding, and strict compliance requirements slow down customer self-service and internal reporting.',
    solution:
      'We build secure client portals, automated KYC/onboarding workflows, and real-time operational dashboards with role-based access.',
    outcomes: [
      'Faster digital onboarding with clear validation',
      'Audit-ready role permissions and session security',
      'Unified customer and transaction visibility'
    ],
    services: [
      { label: 'Web Development', path: '/web-development' },
      { label: 'Software Development', path: '/software-development' },
      { label: 'Cloud Computing', path: '/cloud-computing' }
    ]
  },
  {
    id: 'healthcare',
    code: '02',
    name: 'Healthcare',
    tagline: 'Accessible, dependable digital systems built around patients and care teams.',
    image: 'https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challenge:
      'Care coordinators and patients deal with disconnected appointment systems, paper intake, and hard-to-navigate mobile interfaces.',
    solution:
      'Sernite designs WCAG-minded patient portals, mobile scheduling companions, and automated intake workflows that reduce administrative friction.',
    outcomes: [
      'Clear, accessible mobile & desktop scheduling',
      'Reduced manual intake errors for clinical staff',
      'Reliable cloud infrastructure with structured backups'
    ],
    services: [
      { label: 'Mobile App Development', path: '/mobile-app-development' },
      { label: 'UI/UX Design', path: '/ui-ux-design' },
      { label: 'Cloud Computing', path: '/cloud-computing' }
    ]
  },
  {
    id: 'retail-commerce',
    code: '03',
    name: 'Retail & Commerce',
    tagline: 'Fast storefronts and connected fulfillment across web, mobile, and warehouse.',
    image: 'https://images.pexels.com/photos/5498024/pexels-photo-5498024.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challenge:
      'Siloed inventory, slow mobile product pages, and rigid checkout flows hurt conversion and create fulfillment delays.',
    solution:
      'We engineer high-speed e-commerce storefronts integrated with live inventory, payment gateways, and order-tracking operations.',
    outcomes: [
      'Mobile-first catalog discovery and streamlined checkout',
      'Synchronized stock and order status across channels',
      'Actionable merchandising and sales analytics'
    ],
    services: [
      { label: 'E-commerce Development', path: '/e-commerce-development' },
      { label: 'Web Development', path: '/web-development' },
      { label: 'Mobile Apps', path: '/mobile-app-development' }
    ]
  },
  {
    id: 'manufacturing',
    code: '04',
    name: 'Manufacturing',
    tagline: 'Connected operations, supply chain visibility, and workflow automation.',
    image: 'https://images.pexels.com/photos/8438994/pexels-photo-8438994.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challenge:
      'Plant managers and operations teams often rely on spreadsheets and disconnected legacy tools to track orders, vendors, and quality checks.',
    solution:
      'We deliver tailored ERP modules, shop-floor dashboards, and predictive analytics pipelines built around real production workflows.',
    outcomes: [
      'Live visibility into inventory, vendors, and SLAs',
      'Automated exception alerts and quality logs',
      'Reduced manual reconciliation between teams'
    ],
    services: [
      { label: 'Custom CRM & ERP', path: '/crm-erp-development' },
      { label: 'AI & Machine Learning', path: '/ai-machine-learning' },
      { label: 'Software Development', path: '/software-development' }
    ]
  },
  {
    id: 'education',
    code: '05',
    name: 'Education',
    tagline: 'Intuitive learning platforms and enrollment systems for students and staff.',
    image: 'https://images.pexels.com/photos/9159042/pexels-photo-9159042.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challenge:
      'Students, parents, and faculty struggle with dated portals that break on mobile devices and bury key schedules or resources.',
    solution:
      'Sernite builds responsive web portals, guided enrollment flows, and accessible resource hubs that work smoothly on any screen.',
    outcomes: [
      'Mobile-friendly student and educator portals',
      'Guided multi-step admissions and fee workflows',
      'Clear communication and resource organization'
    ],
    services: [
      { label: 'Web Development', path: '/web-development' },
      { label: 'UI/UX Design', path: '/ui-ux-design' },
      { label: 'Android & iOS Apps', path: '/mobile-app-development' }
    ]
  },
  {
    id: 'professional-services',
    code: '06',
    name: 'Professional Services',
    tagline: 'Client workspaces, CRM pipelines, and AI-assisted knowledge retrieval.',
    image: 'https://images.pexels.com/photos/3747070/pexels-photo-3747070.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challenge:
      'Advisory and service firms lose billable time searching scattered documents and manually coordinating client handoffs.',
    solution:
      'We craft custom client portals, CRM/delivery trackers, and governed AI knowledge assistants that surface answers with citations.',
    outcomes: [
      'Faster proposal-to-delivery client handoffs',
      'Centralized knowledge search with role boundaries',
      'Clear executive visibility into utilization and pipeline'
    ],
    services: [
      { label: 'Custom CRM & ERP', path: '/crm-erp-development' },
      { label: 'AI & Machine Learning', path: '/ai-machine-learning' },
      { label: 'Software Development', path: '/software-development' }
    ]
  }
];
