// Purpose: Provide reviewed, local Phase 1 content for the Home page.
// Key dependencies: None.
// State/Auth notes: Static public content; contains no user data or credentials.

export const homePageData = {
  services: [
    { title: 'Web Development', mark: '</>', path: '/web-development', summary: 'Customer-facing websites and web applications with clear journeys, accessible interfaces and maintainable foundations.' },
    { title: 'Software Development', mark: '{ }', path: '/software-development', summary: 'Purpose-built software for workflows, portals and business rules that generic products cannot accommodate.' },
    { title: 'Mobile App Development', mark: 'M', path: '/mobile-app-development', summary: 'Mobile product planning, interaction design, engineering and lifecycle support in one delivery path.' },
    { title: 'Android App Development', mark: 'A', path: '/android-app-development', summary: 'Android experiences shaped for platform conventions, varied devices and reliable releases.' },
    { title: 'iOS App Development', mark: 'iOS', path: '/ios-app-development', summary: 'iOS applications with focused user flows, native patterns and considered platform integration.' },
    { title: 'Cloud Computing', mark: 'C', path: '/cloud-computing', summary: 'Cloud foundations and migration plans aligned to reliability, security and operating needs.' },
    { title: 'AI & Machine Learning', mark: 'AI', path: '/ai-machine-learning', summary: 'Data-informed automation and intelligent features scoped around measurable use cases.' },
    { title: 'UI/UX Design', mark: 'UX', path: '/ui-ux-design', summary: 'Research, flows, prototypes and interface systems that make complex tasks easier to complete.' },
    { title: 'E-commerce Development', mark: 'E', path: '/e-commerce-development', summary: 'Commerce storefronts that connect product discovery, checkout and business operations.' },
    { title: 'Custom CRM & ERP', mark: '↔', path: '/crm-erp-development', summary: 'Connected customer and operations systems tailored to how teams actually work.' }
  ],
  principles: [
    { number: '01', title: 'Start with the business problem', description: 'Frame the outcome, users, constraints and ways to measure progress before choosing a technology.' },
    { number: '02', title: 'Keep decisions understandable', description: 'Make architecture and delivery trade-offs visible so client teams can participate and own what ships.' },
    { number: '03', title: 'Design for the long term', description: 'Consider accessibility, security, maintainability and operational handover throughout delivery.' }
  ],
  outcomes: [
    { mark: '01', title: 'Less friction', description: 'Simplify handoffs and repetitive work by connecting product experience to real operating workflows.' },
    { mark: '02', title: 'Clearer decisions', description: 'Give teams a reliable view of the information they need to prioritize, respond and improve.' },
    { mark: '03', title: 'Room to evolve', description: 'Build foundations that can adapt as user expectations, business rules and technical needs change.' }
  ],
  deliveryStages: [
    { number: '01', title: 'Discover', description: 'Align on user needs, business context, risks and measures of success.' },
    { number: '02', title: 'Shape', description: 'Turn priorities into a focused roadmap, experience and technical plan.' },
    { number: '03', title: 'Deliver', description: 'Build and validate in visible increments with regular feedback.' },
    { number: '04', title: 'Improve', description: 'Prepare for operation, learn from use and plan the next iteration.' }
  ],
  technologyGroups: [
    {
      id: 'experience',
      label: 'Experience',
      heading: 'Interfaces people can use with confidence.',
      description: 'The project brief calls out React and the web foundations used to structure, style and make interactive interfaces.',
      tools: [
        { name: 'React', mark: 'R', icon: '/media/technology/react.svg', role: 'Reusable interface components' },
        { name: 'HTML', mark: '<>', icon: '/media/technology/html5.svg', role: 'Semantic structure' },
        { name: 'CSS', mark: '#', icon: '/media/technology/css3.svg', role: 'Responsive presentation' },
        { name: 'JavaScript', mark: 'JS', icon: '/media/technology/javascript.svg', role: 'Interactive behavior' }
      ]
    },
    {
      id: 'application',
      label: 'Application',
      heading: 'Application logic with clear boundaries.',
      description: 'The brief identifies Node.js and Express for application runtime, server logic and request handling in the future full-stack build.',
      tools: [
        { name: 'Node.js', mark: 'N', icon: '/media/technology/nodejs.svg', role: 'Application runtime' },
        { name: 'Express', mark: 'Ex', icon: '/media/technology/express.svg', role: 'HTTP routing layer' }
      ]
    },
    {
      id: 'data',
      label: 'Data',
      heading: 'Data foundations chosen for the product.',
      description: 'MongoDB is the database named in the brief. Data modeling and production integration belong to the separately approved backend phase.',
      tools: [
        { name: 'MongoDB', mark: 'M', icon: '/media/technology/mongodb.svg', role: 'Document database' }
      ]
    }
  ],
  industries: [
    'Financial services', 'Healthcare', 'Retail and commerce',
    'Manufacturing', 'Education', 'Professional services'
  ],
  projects: [],
  articles: [],
  testimonials: []
};
