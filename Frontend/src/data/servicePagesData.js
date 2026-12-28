// Purpose: Provide original, distinct content and unique online Pexels photography for all 10 individual service pages (Pages 6–15).
// Key dependencies: None (static public editorial data; no credentials or secrets).
// Affects: Consumed by Frontend/src/pages/services/ServiceDetailPage.jsx across all 10 service routes in App.jsx.

export const servicePagesData = {
  'web-development': {
    pageNumber: 6,
    code: '01',
    eyebrow: 'Web Development Services',
    title: 'Fast, accessible websites and modern web applications.',
    summary:
      'We plan, design, and engineer responsive business websites, customer portals, and scalable web apps built for clarity, speed, and long-term maintainability.',
    image: 'https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Developer writing modern web application code on a laptop.',
    problemTitle: 'Outdated or slow websites quietly cost you leads and trust.',
    problemText:
      'Many organizations struggle with sluggish pages, broken mobile layouts, hard-to-update content, and disconnected lead forms that fail to reach sales teams. We replace fragile setups with clean, responsive, API-connected web platforms that convert visitors reliably.',
    offerings: [
      { title: 'Business & Marketing Websites', desc: 'Responsive, SEO-structured corporate sites with crisp hierarchy and clear conversion paths.' },
      { title: 'Custom Web Applications', desc: 'Interactive React-based portals, booking tools, and client dashboards connected to real APIs.' },
      { title: 'Progressive Web Apps (PWA)', desc: 'App-like speed and installability directly inside mobile and desktop browsers.' },
      { title: 'CMS & API Integrations', desc: 'Connect forms, CRMs, payment gateways, and headless content platforms cleanly.' },
    ],
    deliverables: [
      'Responsive multi-device UI architecture',
      'Clean REST API and database integration',
      'Accessibility, SEO & Core Web Vitals checks',
      'Production deployment & handoff documentation',
    ],
    benefits: [
      'Faster load times on mobile and desktop networks',
      'Consistent brand experience across all screen sizes',
      'Easy future feature expansion without full rewrites',
    ],
    technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'Node.js', 'Express.js', 'MongoDB', 'Vite'],
    workflow: [
      { step: '01', title: 'Structure & UX', desc: 'Map page hierarchy, user journeys, and key conversion goals before coding.' },
      { step: '02', title: 'Interface Build', desc: 'Develop reusable, accessible components tuned for mobile, tablet, and desktop.' },
      { step: '03', title: 'API & Testing', desc: 'Connect live forms, authentication, and data flows with thorough QA checks.' },
      { step: '04', title: 'Launch & Optimize', desc: 'Deploy to production, monitor performance, and refine based on real usage.' },
    ],
    relatedProjects: [
      { title: 'Harbor Client Web Portal', slug: 'harbor-web-portal', category: 'Web Platform' },
      { title: 'Atlas Commerce Platform', slug: 'atlas-commerce', category: 'E-commerce' },
    ],
    relatedServices: [
      { label: 'UI/UX Design Services', path: '/ui-ux-design' },
      { label: 'E-commerce Development', path: '/e-commerce-development' },
      { label: 'Cloud Computing Services', path: '/cloud-computing' },
    ],
  },

  'software-development': {
    pageNumber: 7,
    code: '02',
    eyebrow: 'Software Development Services',
    title: 'Purpose-built software shaped around how your teams work.',
    summary:
      'When off-the-shelf tools force awkward workarounds, we build custom business software, internal portals, and automated workflows that fit your exact operations.',
    image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Laptop displaying custom software source code on a wooden desk.',
    problemTitle: 'Spreadsheets and disconnected tools slow growing teams down.',
    problemText:
      'Manual handoffs, duplicate data entry, and brittle legacy software create bottlenecks as operations scale. Custom software centralizes business logic, protects data with role-based access, and automates repetitive steps end to end.',
    offerings: [
      { title: 'Custom Business Applications', desc: 'Tailored internal tools for approvals, scheduling, tracking, and reporting.' },
      { title: 'Enterprise Client Portals', desc: 'Secure self-service workspaces with authentication, document handling, and audit trails.' },
      { title: 'Workflow Automation', desc: 'Eliminate manual copy-paste work by connecting systems with dependable APIs.' },
      { title: 'Legacy Modernization', desc: 'Refactor aging applications into modular, maintainable modern stacks.' },
    ],
    deliverables: [
      'Requirements & system architecture blueprint',
      'Secure backend APIs & validated data models',
      'Role-based frontend dashboards & admin controls',
      'Testing checklist, deployment & support runbook',
    ],
    benefits: [
      'Fewer manual errors and faster cross-team handoffs',
      'Full ownership of source code and business data',
      'Strong security with RBAC, hashing, and input validation',
    ],
    technologies: ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'REST APIs', 'JWT & bcrypt', 'Python', 'Docker'],
    workflow: [
      { step: '01', title: 'Discovery', desc: 'Interview stakeholders to map real workflows, edge cases, and success metrics.' },
      { step: '02', title: 'Architecture', desc: 'Design clean database schemas, API contracts, and user roles.' },
      { step: '03', title: 'Iterative Build', desc: 'Ship working milestones early for hands-on testing and feedback.' },
      { step: '04', title: 'Deploy & Support', desc: 'Roll out smoothly with monitoring, docs, and ongoing enhancements.' },
    ],
    relatedProjects: [
      { title: 'Pulse Operations Suite', slug: 'pulse-operations', category: 'CRM / ERP' },
      { title: 'Harbor Client Web Portal', slug: 'harbor-web-portal', category: 'Web Platform' },
    ],
    relatedServices: [
      { label: 'Custom CRM & ERP Development', path: '/crm-erp-development' },
      { label: 'Cloud Computing Services', path: '/cloud-computing' },
      { label: 'AI & Machine Learning', path: '/ai-machine-learning' },
    ],
  },

  'mobile-app-development': {
    pageNumber: 8,
    code: '03',
    eyebrow: 'Mobile App Development',
    title: 'Dependable mobile apps for customers and field teams.',
    summary:
      'From early product planning to app store release, we build native and cross-platform mobile applications that feel responsive, secure, and effortless to use.',
    image: 'https://images.pexels.com/photos/11216260/pexels-photo-11216260.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Person holding a smartphone showing clean mobile application icons.',
    problemTitle: 'Desktop-only experiences leave mobile users frustrated.',
    problemText:
      'Customers and field staff expect instant access on their phones — booking services, checking updates, and approving requests on the go. Poor mobile experiences drive support calls up and engagement down.',
    offerings: [
      { title: 'Cross-Platform Applications', desc: 'Shared codebase delivery for Android and iOS when speed-to-market matters.' },
      { title: 'Native Android & iOS Builds', desc: 'Dedicated platform engineering for maximum performance and hardware integration.' },
      { title: 'UX Prototyping & Design', desc: 'Thumb-friendly navigation, offline drafts, and accessible mobile typography.' },
      { title: 'Backend Sync & Notifications', desc: 'Secure APIs, session management, push alerts, and real-time status updates.' },
    ],
    deliverables: [
      'Interactive mobile wireframes & UI kit',
      'Android / iOS production application builds',
      'Authenticated backend APIs & push integration',
      'Store submission support & maintenance plan',
    ],
    benefits: [
      'Reach users directly on the devices they carry daily',
      'Reduce routine support calls with mobile self-service',
      'Balanced choice between native depth and shared-code speed',
    ],
    technologies: ['React Native', 'Kotlin', 'Swift', 'Firebase', 'Node.js', 'REST APIs', 'JWT Auth', 'Figma'],
    workflow: [
      { step: '01', title: 'Platform Strategy', desc: 'Choose native vs. cross-platform based on users, features, and budget.' },
      { step: '02', title: 'Prototype & UX', desc: 'Validate core mobile flows with clickable prototypes before development.' },
      { step: '03', title: 'Build & Device QA', desc: 'Develop features and test across real screen sizes and network conditions.' },
      { step: '04', title: 'Store Release', desc: 'Prepare store assets, pass review guidelines, and monitor live feedback.' },
    ],
    relatedProjects: [
      { title: 'Northstar Mobile Experience', slug: 'northstar-mobile', category: 'Mobile' },
      { title: 'Atlas Commerce Platform', slug: 'atlas-commerce', category: 'E-commerce' },
    ],
    relatedServices: [
      { label: 'Android App Development', path: '/android-app-development' },
      { label: 'iOS App Development', path: '/ios-app-development' },
      { label: 'UI/UX Design Services', path: '/ui-ux-design' },
    ],
  },

  'android-app-development': {
    pageNumber: 9,
    code: '04',
    eyebrow: 'Android App Development',
    title: 'High-quality Android applications built for real-world devices.',
    summary:
      'We engineer reliable Android apps with smooth Material UI, broad device compatibility, offline resilience, and streamlined Google Play releases.',
    image: 'https://images.pexels.com/photos/14553713/pexels-photo-14553713.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Hand holding a smartphone displaying a modern mobile app interface.',
    problemTitle: 'Fragmented Android devices expose fragile apps quickly.',
    problemText:
      'With thousands of screen sizes, OS versions, and variable mobile networks, poorly tested Android apps crash, drain battery, or render awkwardly. We build resilient Android apps tested for everyday conditions.',
    offerings: [
      { title: 'Native Kotlin Applications', desc: 'Clean, modern Android architecture built around Kotlin and Jetpack Compose.' },
      { title: 'Offline-First Workflows', desc: 'Local caching and queued sync so users keep working on weak connections.' },
      { title: 'Hardware & API Integrations', desc: 'Camera, GPS, barcode scanning, payments, and secure enterprise APIs.' },
      { title: 'Play Store Optimization', desc: 'Release pipelines, crash monitoring, and Google Play policy readiness.' },
    ],
    deliverables: [
      'Material Design component implementation',
      'Multi-device tested APK / AAB production bundles',
      'Crash reporting & analytics configuration',
      'Google Play Console release & update guide',
    ],
    benefits: [
      'Consistent performance across budget and flagship phones',
      'Reliable offline behavior for field and retail teams',
      'Maintainable Kotlin architecture ready for new OS releases',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Firebase', 'SQLite / Room', 'REST APIs', 'Git'],
    workflow: [
      { step: '01', title: 'Scope & Flows', desc: 'Define core Android use cases, device requirements, and API dependencies.' },
      { step: '02', title: 'UI & Architecture', desc: 'Implement Material layouts with clean state management and modular code.' },
      { step: '03', title: 'Device Matrix QA', desc: 'Verify layouts, permissions, and battery/network behavior across devices.' },
      { step: '04', title: 'Play Release', desc: 'Publish AAB builds, track crash logs, and ship iterative improvements.' },
    ],
    relatedProjects: [
      { title: 'Northstar Mobile Experience', slug: 'northstar-mobile', category: 'Mobile' },
    ],
    relatedServices: [
      { label: 'Mobile App Development', path: '/mobile-app-development' },
      { label: 'iOS App Development', path: '/ios-app-development' },
      { label: 'UI/UX Design Services', path: '/ui-ux-design' },
    ],
  },

  'ios-app-development': {
    pageNumber: 10,
    code: '05',
    eyebrow: 'iOS App Development',
    title: 'Refined native iOS apps with Apple-grade clarity and security.',
    summary:
      'We build fast, intuitive iPhone and iPad applications using Swift and SwiftUI — engineered for crisp interactions, accessibility, and App Store compliance.',
    image: 'https://images.pexels.com/photos/5444435/pexels-photo-5444435.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Person holding an iPhone ready for modern iOS app interaction.',
    problemTitle: 'iOS users notice clunky interactions and slow flows immediately.',
    problemText:
      'Apple platform users expect fluid gestures, sharp typography, biometric security, and privacy-first behavior. Meeting App Store review standards also requires careful engineering from day one.',
    offerings: [
      { title: 'Swift & SwiftUI Apps', desc: 'Native iPhone and iPad experiences with fluid animations and system-native UI.' },
      { title: 'Apple Ecosystem Integration', desc: 'Face ID / Touch ID, push notifications, widgets, and secure keychain storage.' },
      { title: 'Enterprise & Customer Apps', desc: 'Secure mobile companions connected cleanly to backend APIs and cloud data.' },
      { title: 'App Store Compliance', desc: 'Privacy manifests, TestFlight betas, and smooth App Store submission.' },
    ],
    deliverables: [
      'SwiftUI interface & Dynamic Type accessibility',
      'Encrypted local session & API integration layer',
      'TestFlight beta builds & QA verification',
      'App Store release support & ongoing updates',
    ],
    benefits: [
      'Native responsiveness and familiar Apple UX conventions',
      'Built-in privacy, biometric auth, and secure storage',
      'Cleaner approvals through disciplined App Store readiness',
    ],
    technologies: ['Swift', 'SwiftUI', 'Xcode', 'CloudKit', 'Keychain', 'APNs', 'REST APIs', 'TestFlight'],
    workflow: [
      { step: '01', title: 'Design Alignment', desc: 'Align flows with Apple Human Interface Guidelines and user goals.' },
      { step: '02', title: 'Native Build', desc: 'Develop clean Swift modules with secure networking and state management.' },
      { step: '03', title: 'TestFlight QA', desc: 'Distribute beta builds for real iPhone/iPad testing and refinement.' },
      { step: '04', title: 'App Store Launch', desc: 'Complete review metadata, publish live, and support future iOS updates.' },
    ],
    relatedProjects: [
      { title: 'Northstar Mobile Experience', slug: 'northstar-mobile', category: 'Mobile' },
    ],
    relatedServices: [
      { label: 'Mobile App Development', path: '/mobile-app-development' },
      { label: 'Android App Development', path: '/android-app-development' },
      { label: 'Cloud Computing Services', path: '/cloud-computing' },
    ],
  },

  'cloud-computing': {
    pageNumber: 11,
    code: '06',
    eyebrow: 'Cloud Computing Services',
    title: 'Resilient cloud infrastructure built for scale and predictability.',
    summary:
      'We help organizations migrate, modernize, and operate secure cloud environments — reducing downtime, simplifying deployments, and keeping costs under control.',
    image: 'https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Modern data center corridor lined with cloud server racks.',
    problemTitle: 'Unreliable hosting and manual deploys turn every release into a risk.',
    problemText:
      'Traffic spikes, manual SSH deployments, missing backups, and poor visibility lead to costly outages. A well-structured cloud setup gives engineering teams repeatable CI/CD pipelines, monitoring, and room to grow.',
    offerings: [
      { title: 'Cloud Migration & Setup', desc: 'Move legacy servers and databases to managed cloud infrastructure safely.' },
      { title: 'DevOps & CI/CD Pipelines', desc: 'Automated build, test, and zero-downtime deployment workflows.' },
      { title: 'Scalability & Architecture', desc: 'Containerized services, load balancing, CDN caching, and database tuning.' },
      { title: 'Monitoring & Reliability', desc: 'Health checks, structured logs, alerts, and automated backup strategies.' },
    ],
    deliverables: [
      'Cloud architecture & security baseline diagram',
      'Automated CI/CD deployment configuration',
      'Environment secrets & backup documentation',
      'Uptime monitoring & cost-awareness checklist',
    ],
    benefits: [
      'Fewer deployment mistakes and faster release cycles',
      'Improved uptime during peak customer traffic',
      'Clearer visibility into infrastructure health and spend',
    ],
    technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Nginx', 'MongoDB Atlas', 'Linux'],
    workflow: [
      { step: '01', title: 'Audit', desc: 'Review current hosting, bottlenecks, security gaps, and traffic patterns.' },
      { step: '02', title: 'Architect', desc: 'Design the target cloud topology, backups, and access controls.' },
      { step: '03', title: 'Automate', desc: 'Build repeatable containers, CI/CD pipelines, and health checks.' },
      { step: '04', title: 'Operate', desc: 'Migrate safely, monitor live metrics, and tune performance & cost.' },
    ],
    relatedProjects: [
      { title: 'Meridian Cloud Migration', slug: 'meridian-cloud-migration', category: 'Cloud' },
    ],
    relatedServices: [
      { label: 'Software Development Services', path: '/software-development' },
      { label: 'AI & Machine Learning', path: '/ai-machine-learning' },
      { label: 'Web Development Services', path: '/web-development' },
    ],
  },

  'ai-machine-learning': {
    pageNumber: 12,
    code: '07',
    eyebrow: 'Artificial Intelligence & Machine Learning',
    title: 'Practical AI and automation grounded in real business value.',
    summary:
      'Skip the hype. We identify high-impact workflows where AI assistants, document automation, and predictive models save time and improve decisions.',
    image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Modern AI robotics and intelligent automation technology visual.',
    problemTitle: 'Teams lose hours on repetitive sorting, summarizing, and answering.',
    problemText:
      'Many AI projects stall because they start with technology instead of a concrete problem. We focus on scoped, measurable use cases — reliable data, human review guardrails, and seamless integration into existing tools.',
    offerings: [
      { title: 'Intelligent Automation', desc: 'Automate ticket triage, document extraction, classification, and routing.' },
      { title: 'Knowledge Assistants & Chatbots', desc: 'Grounded Q&A assistants over approved internal docs and FAQs.' },
      { title: 'Data-Driven Applications', desc: 'Turn raw operational logs and inquiries into clear summaries and insights.' },
      { title: 'Model Integration & APIs', desc: 'Connect LLMs and ML services securely behind backend guardrails.' },
    ],
    deliverables: [
      'AI feasibility & data-readiness assessment',
      'Working prototype integrated with real workflows',
      'Prompt, privacy & fallback guardrail setup',
      'Evaluation metrics & rollout documentation',
    ],
    benefits: [
      'Save staff hours on repetitive support and admin tasks',
      'Faster, more consistent answers for customers and teams',
      'Safe adoption with API keys kept strictly server-side',
    ],
    technologies: ['Python', 'LLM APIs', 'TensorFlow', 'Node.js', 'Vector Databases', 'RAG Pipelines', 'MongoDB'],
    workflow: [
      { step: '01', title: 'Use-Case Focus', desc: 'Pinpoint one measurable bottleneck where AI creates clear value.' },
      { step: '02', title: 'Data & Guardrails', desc: 'Prepare clean inputs, privacy boundaries, and fallback rules.' },
      { step: '03', title: 'Prototype', desc: 'Build a small end-to-end flow and test accuracy with real users.' },
      { step: '04', title: 'Integrate & Tune', desc: 'Embed into production tools, monitor quality, and refine over time.' },
    ],
    relatedProjects: [
      { title: 'Pulse Operations Suite', slug: 'pulse-operations', category: 'CRM / ERP' },
      { title: 'Meridian Cloud Migration', slug: 'meridian-cloud-migration', category: 'Cloud' },
    ],
    relatedServices: [
      { label: 'Software Development Services', path: '/software-development' },
      { label: 'Cloud Computing Services', path: '/cloud-computing' },
      { label: 'Custom CRM & ERP Development', path: '/crm-erp-development' },
    ],
  },

  'ui-ux-design': {
    pageNumber: 13,
    code: '08',
    eyebrow: 'UI/UX Design Services',
    title: 'Clear, accessible interfaces that make complex work feel simple.',
    summary:
      'Through research, user flows, wireframes, and scalable design systems, we craft digital products that look trustworthy and reduce friction on every screen.',
    image: 'https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Clean visual layout and interface styling displayed on a computer monitor.',
    problemTitle: 'Confusing interfaces hurt adoption, even when the backend is strong.',
    problemText:
      'If users cannot quickly find what they need, complete a form, or understand a dashboard, they abandon the product or flood your support inbox. Good UI/UX fixes structure and clarity before engineering time is spent.',
    offerings: [
      { title: 'User Flows & Wireframes', desc: 'Map clear navigation, task sequences, and low-fidelity layouts early.' },
      { title: 'Interactive Prototypes', desc: 'Test realistic screens with stakeholders before full development begins.' },
      { title: 'Design Systems & Tokens', desc: 'Reusable typography, spacing, color, and component rules for consistency.' },
      { title: 'Accessibility & Usability Audits', desc: 'Improve contrast, keyboard navigation, labels, and mobile ergonomics.' },
    ],
    deliverables: [
      'Information architecture & user flow maps',
      'Responsive desktop & mobile screen designs',
      'Reusable UI component & color token guide',
      'Developer handoff specs & accessibility notes',
    ],
    benefits: [
      'Higher form completion and smoother user onboarding',
      'Faster frontend development via reusable components',
      'Stronger brand credibility and WCAG-friendly readability',
    ],
    technologies: ['Figma', 'Design Tokens', 'WCAG Accessibility', 'Wireframing', 'Prototyping', 'CSS Grid / Flex'],
    workflow: [
      { step: '01', title: 'Understand', desc: 'Study target users, pain points, and core business tasks.' },
      { step: '02', title: 'Structure', desc: 'Create user flows and wireframes focused on clarity and hierarchy.' },
      { step: '03', title: 'Design System', desc: 'Craft polished visual components, states, and responsive breakpoints.' },
      { step: '04', title: 'Validate & Handoff', desc: 'Review with stakeholders, test usability, and support engineering QA.' },
    ],
    relatedProjects: [
      { title: 'Harbor Client Web Portal', slug: 'harbor-web-portal', category: 'Web Platform' },
      { title: 'Northstar Mobile Experience', slug: 'northstar-mobile', category: 'Mobile' },
    ],
    relatedServices: [
      { label: 'Web Development Services', path: '/web-development' },
      { label: 'Mobile App Development', path: '/mobile-app-development' },
      { label: 'E-commerce Development', path: '/e-commerce-development' },
    ],
  },

  'e-commerce-development': {
    pageNumber: 14,
    code: '09',
    eyebrow: 'E-commerce Development',
    title: 'Connected online stores built for smooth browsing and checkout.',
    summary:
      'We build fast, dependable e-commerce storefronts with intuitive product catalogs, secure checkout flows, order tracking, and inventory synchronization.',
    image: 'https://images.pexels.com/photos/7667442/pexels-photo-7667442.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Laptop with shopping bags and a payment card representing online commerce.',
    problemTitle: 'Clunky checkout and out-of-sync stock cause abandoned carts.',
    problemText:
      'Shoppers leave when pages load slowly on mobile, product filtering is confusing, or checkout demands too many steps. We connect clean storefront UX with reliable order and inventory management behind the scenes.',
    offerings: [
      { title: 'Custom Storefronts', desc: 'Mobile-first product discovery, search, filters, and crisp product detail pages.' },
      { title: 'Cart & Checkout Flows', desc: 'Streamlined, trustworthy checkout connected to secure payment gateways.' },
      { title: 'Catalog & Inventory Sync', desc: 'Centralized product, pricing, variant, and stock status management.' },
      { title: 'Order & Customer Portals', desc: 'Order confirmations, history, status tracking, and admin fulfillment views.' },
    ],
    deliverables: [
      'Responsive storefront & product catalog UI',
      'Cart, checkout & payment integration architecture',
      'Admin management for products & orders',
      'Launch QA, SEO basics & analytics hooks',
    ],
    benefits: [
      'Smoother mobile shopping experience with fewer drop-offs',
      'Single source of truth for orders and inventory',
      'Scalable foundation ready for seasonal traffic spikes',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe / Razorpay', 'Shopify APIs', 'REST APIs'],
    workflow: [
      { step: '01', title: 'Commerce Planning', desc: 'Define catalog structure, shipping/tax rules, and payment needs.' },
      { step: '02', title: 'Storefront UX', desc: 'Design fast browsing, search, cart, and mobile checkout journeys.' },
      { step: '03', title: 'Integrations', desc: 'Connect payments, order workflows, notifications, and admin tools.' },
      { step: '04', title: 'Test & Launch', desc: 'Run end-to-end order tests, go live smoothly, and monitor conversion.' },
    ],
    relatedProjects: [
      { title: 'Atlas Commerce Platform', slug: 'atlas-commerce', category: 'E-commerce' },
    ],
    relatedServices: [
      { label: 'Web Development Services', path: '/web-development' },
      { label: 'UI/UX Design Services', path: '/ui-ux-design' },
      { label: 'Custom CRM & ERP Development', path: '/crm-erp-development' },
    ],
  },

  'crm-erp-development': {
    pageNumber: 15,
    code: '10',
    eyebrow: 'Custom CRM & ERP Development',
    title: 'Tailored CRM and ERP systems aligned to your real operations.',
    summary:
      'Replace fragmented spreadsheets with unified customer, sales, inventory, and operations platforms built with role-based access, reporting, and clean exports.',
    image: 'https://images.pexels.com/photos/7709146/pexels-photo-7709146.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Business analytics dashboard and reporting interface displayed on a laptop.',
    problemTitle: 'When sales, ops, and finance live in silos, visibility disappears.',
    problemText:
      'Chasing lead statuses across emails, chat threads, and disconnected sheets wastes hours every week. A tailored CRM/ERP brings leads, quotes, tasks, follow-up notes, and exportable reports into one accountable workspace.',
    offerings: [
      { title: 'CRM & Lead Pipelines', desc: 'Capture inquiries, assign statuses, log follow-up notes, and track conversion.' },
      { title: 'Operations & Inventory Modules', desc: 'Coordinate stock, dispatch, approvals, and service SLAs in one system.' },
      { title: 'Role-Based Dashboards', desc: 'Focused views for admins, managers, and staff protected by RBAC.' },
      { title: 'Reporting & Data Exports', desc: 'Live KPI summaries with instant CSV, Excel, and PDF reporting.' },
    ],
    deliverables: [
      'Custom database schema & workflow state machine',
      'Protected Admin & team management dashboards',
      'Filtering, search & CSV/Excel/PDF export tools',
      'Integration APIs & staff onboarding guide',
    ],
    benefits: [
      'Complete real-time visibility across every lead and order',
      'Faster team follow-ups with structured status tracking',
      'Zero per-seat license bloat — fully owned by your company',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT & RBAC', 'REST APIs', 'CSV / Excel / PDF'],
    workflow: [
      { step: '01', title: 'Process Mapping', desc: 'Document roles, lead stages, approvals, and reporting requirements.' },
      { step: '02', title: 'Data Modeling', desc: 'Design clean MongoDB schemas, relations, and permission rules.' },
      { step: '03', title: 'Module Delivery', desc: 'Build CRM pipelines, dashboards, notes, and export controls iteratively.' },
      { step: '04', title: 'Rollout & Refine', desc: 'Onboard teams, import data safely, and tune workflows from usage.' },
    ],
    relatedProjects: [
      { title: 'Pulse Operations Suite', slug: 'pulse-operations', category: 'CRM / ERP' },
      { title: 'Atlas Commerce Platform', slug: 'atlas-commerce', category: 'E-commerce' },
    ],
    relatedServices: [
      { label: 'Software Development Services', path: '/software-development' },
      { label: 'Cloud Computing Services', path: '/cloud-computing' },
      { label: 'AI & Machine Learning', path: '/ai-machine-learning' },
    ],
  },
};
