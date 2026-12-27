// Centralized English content for Sernite Home Page
// Keeping data separate makes components short, clean, and easy to update.

export const SERVICES_DATA = [
  {
    title: 'Web Development',
    slug: '/services/web-development',
    description: 'Responsive corporate websites, custom web portals, and high-performance web applications.',
    icon: 'Globe',
  },
  {
    title: 'Software Development',
    slug: '/services/software-development',
    description: 'Tailored enterprise software, workflow automation, and scalable business systems.',
    icon: 'Code2',
  },
  {
    title: 'Mobile App Development',
    slug: '/services/mobile-app-development',
    description: 'End-to-end native and cross-platform mobile applications built for speed and usability.',
    icon: 'Smartphone',
  },
  {
    title: 'Android App Development',
    slug: '/services/android-app-development',
    description: 'Feature-rich Android apps engineered for seamless performance across all devices.',
    icon: 'TabletSmartphone',
  },
  {
    title: 'iOS App Development',
    slug: '/services/ios-app-development',
    description: 'Refined, secure, and intuitive iOS applications crafted for the Apple ecosystem.',
    icon: 'AppWindow',
  },
  {
    title: 'Cloud Computing',
    slug: '/services/cloud-computing',
    description: 'Cloud migration, scalable infrastructure, DevOps automation, and managed hosting.',
    icon: 'Cloud',
  },
  {
    title: 'AI & Machine Learning',
    slug: '/services/ai-ml',
    description: 'Intelligent automation, predictive analytics, and custom AI-powered chatbots.',
    icon: 'BrainCircuit',
  },
  {
    title: 'UI/UX Design',
    slug: '/services/ui-ux-design',
    description: 'User research, wireframes, interactive prototypes, and conversion-focused interfaces.',
    icon: 'Palette',
  },
  {
    title: 'E-commerce Development',
    slug: '/services/ecommerce-development',
    description: 'Scalable online stores with custom catalogs, secure checkout, and order management.',
    icon: 'ShoppingBag',
  },
  {
    title: 'Custom CRM & ERP',
    slug: '/services/crm-erp-development',
    description: 'Unified customer, sales, inventory, and operations platforms built around your workflow.',
    icon: 'Database',
  },
];

export const WHY_CHOOSE_SERNITE = [
  {
    title: 'Engineering Excellence',
    description: 'Clean, modular, and maintainable architectures built with modern industry standards.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Agile & Transparent Delivery',
    description: 'Clear milestones, weekly demos, and predictable timelines from discovery to launch.',
    icon: 'Zap',
  },
  {
    title: 'Business-First Strategy',
    description: 'Every line of code is aligned with measurable ROI, user adoption, and long-term growth.',
    icon: 'TrendingUp',
  },
  {
    title: 'Dedicated Post-Launch Support',
    description: 'Continuous monitoring, security updates, and scaling support as your business grows.',
    icon: 'Headphones',
  },
];

export const TECH_STACK = [
  { name: 'React.js', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'AWS & Azure', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Python & TensorFlow', category: 'AI / ML' },
  { name: 'Flutter & React Native', category: 'Mobile' },
  { name: 'Tailwind CSS', category: 'UI Styling' },
  { name: 'Figma', category: 'UI/UX Design' },
];

export const INDUSTRIES_DATA = [
  {
    name: 'FinTech & Banking',
    description: 'Secure payment gateways, compliance dashboards, and digital lending platforms.',
    icon: 'Landmark',
  },
  {
    name: 'Healthcare & MedTech',
    description: 'Telemedicine portals, patient records management, and HIPAA-conscious systems.',
    icon: 'HeartPulse',
  },
  {
    name: 'Retail & E-commerce',
    description: 'Omnichannel storefronts, inventory sync, and personalized shopping experiences.',
    icon: 'ShoppingCart',
  },
  {
    name: 'Logistics & Supply Chain',
    description: 'Real-time fleet tracking, warehouse ERP, and automated dispatch workflows.',
    icon: 'Truck',
  },
  {
    name: 'EdTech & E-Learning',
    description: 'Interactive LMS platforms, live virtual classrooms, and student analytics.',
    icon: 'GraduationCap',
  },
  {
    name: 'SaaS & Enterprise',
    description: 'Multi-tenant cloud applications, internal portals, and API integrations.',
    icon: 'Building2',
  },
];

export const FALLBACK_PROJECTS = [
  {
    _id: 'proj-1',
    title: 'FinFlow Enterprise Treasury Portal',
    category: 'Web & Custom Software',
    summary: 'A real-time financial analytics and multi-currency reconciliation platform serving 40+ corporate teams.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'AWS'],
    link: '/case-studies',
  },
  {
    _id: 'proj-2',
    title: 'MediCare Connect Telehealth App',
    category: 'Mobile App Development',
    summary: 'Cross-platform iOS and Android consultation app with video visits, e-prescriptions, and appointment tracking.',
    technologies: ['React Native', 'Express.js', 'MongoDB'],
    link: '/portfolio',
  },
  {
    _id: 'proj-3',
    title: 'NovaMart Omnichannel E-commerce',
    category: 'E-commerce & Cloud',
    summary: 'High-conversion storefront with automated inventory sync and AI-driven product recommendations.',
    technologies: ['React.js', 'Node.js', 'Stripe', 'Docker'],
    link: '/portfolio',
  },
];

export const FALLBACK_TESTIMONIALS = [
  {
    _id: 'test-1',
    name: 'Elena Rostova',
    role: 'VP of Engineering, FinFlow Systems',
    quote: 'Sernite transformed our legacy reporting tools into a fast, intuitive web platform. Their communication and engineering rigor stood out from day one.',
  },
  {
    _id: 'test-2',
    name: 'Marcus Vance',
    role: 'Founder, MediCare Connect',
    quote: 'From UI/UX prototypes to our Android and iOS launch, the Sernite team delivered on schedule and exceeded our performance benchmarks.',
  },
  {
    _id: 'test-3',
    name: 'Priya Nair',
    role: 'Operations Director, NovaMart',
    quote: 'Our custom ERP and e-commerce integration cut manual order processing time by 65%. Sernite feels like a true long-term technology partner.',
  },
];

export const FALLBACK_BLOGS = [
  {
    _id: 'blog-1',
    slug: 'modernizing-enterprise-apps-with-mern-stack',
    title: 'Modernizing Enterprise Applications with the MERN Stack',
    category: 'Architecture',
    author: 'Sernite Engineering Team',
    date: 'December 18, 2026',
    summary: 'How MongoDB, Express, React, and Node.js enable rapid iteration and scalable enterprise software delivery.',
  },
  {
    _id: 'blog-2',
    slug: 'practical-ai-automation-for-growing-businesses',
    title: 'Practical AI Automation for Growing Businesses',
    category: 'AI & ML',
    author: 'Arjun Mehta',
    date: 'December 10, 2026',
    summary: 'Real-world ways mid-sized companies use intelligent chatbots and predictive workflows to reduce operational costs.',
  },
  {
    _id: 'blog-3',
    slug: 'designing-high-converting-b2b-dashboards',
    title: 'Designing High-Converting B2B SaaS Dashboards',
    category: 'UI/UX Design',
    author: 'Claire Bennett',
    date: 'December 02, 2026',
    summary: 'Key usability principles that turn complex operational data into clear, actionable interfaces.',
  },
];
