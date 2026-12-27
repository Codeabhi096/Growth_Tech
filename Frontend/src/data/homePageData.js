// Purpose: Provide reviewed, local Phase 1 content for the Home page.
// Key dependencies: None.
// State/Auth notes: Static public content; contains no user data or credentials.

export const homePageData = {
  services: [
    { title: 'Websites & web apps', mark: '01', path: '/web-development', summary: 'Clear online experiences that help people find what they need and take the next step.' },
    { title: 'Custom software', mark: '02', path: '/software-development', summary: 'Practical tools for the everyday work that off-the-shelf products do not quite fit.' },
    { title: 'Mobile applications', mark: '03', path: '/mobile-app-development', summary: 'Useful phone and tablet experiences for customers and the teams serving them.' },
    { title: 'Android applications', mark: '04', path: '/android-app-development', summary: 'Reliable Android apps designed around real devices, real people and real routines.' },
    { title: 'iPhone & iPad apps', mark: '05', path: '/ios-app-development', summary: 'Thoughtful Apple-platform apps with familiar, easy-to-follow interactions.' },
    { title: 'Cloud services', mark: '06', path: '/cloud-computing', summary: 'A dependable place for digital services to run, grow and stay available.' },
    { title: 'AI & automation', mark: '07', path: '/ai-machine-learning', summary: 'Carefully scoped ways to reduce repetitive work and make information more useful.' },
    { title: 'Product & interface design', mark: '08', path: '/ui-ux-design', summary: 'Research and design that make important tasks easier to understand and complete.' },
    { title: 'Online stores', mark: '09', path: '/e-commerce-development', summary: 'Shopping experiences that make browsing, ordering and follow-up feel straightforward.' },
    { title: 'CRM & business systems', mark: '10', path: '/crm-erp-development', summary: 'Connected customer and operations tools shaped around how your people work.' }
  ],
  outcomes: [
    { mark: '01', title: 'Less friction', description: 'Make important tasks easier to complete for customers and the teams supporting them.' },
    { mark: '02', title: 'Clearer decisions', description: 'Bring the right information into view so people can understand what needs attention.' },
    { mark: '03', title: 'Room to evolve', description: 'Choose a foundation that can grow as your services, users and priorities change.' }
  ],
  deliveryStages: [
    { number: '01', title: 'Discover', description: 'Align on user needs, business context, risks and measures of success.' },
    { number: '02', title: 'Shape', description: 'Turn priorities into a focused roadmap, experience and technical plan.' },
    { number: '03', title: 'Deliver', description: 'Build and validate in visible increments with regular feedback.' },
    { number: '04', title: 'Improve', description: 'Prepare for operation, learn from use and plan the next iteration.' }
  ],
  technologies: [
    { name: 'React', icon: '/media/technology/react.svg', role: 'Reusable interface components' },
    { name: 'HTML', icon: '/media/technology/html5.svg', role: 'Clear page structure' },
    { name: 'CSS', icon: '/media/technology/css3.svg', role: 'Responsive presentation' },
    { name: 'JavaScript', icon: '/media/technology/javascript.svg', role: 'Interactive behavior' },
    { name: 'Node.js', icon: '/media/technology/nodejs.svg', role: 'Application runtime' },
    { name: 'Express', icon: '/media/technology/express.svg', role: 'Server-side request handling' },
    { name: 'MongoDB', icon: '/media/technology/mongodb.svg', role: 'Document database' }
  ],
  industries: [
    { name: 'Financial services', summary: 'Make important services easier to access and understand.' },
    { name: 'Healthcare', summary: 'Help care teams and patients move through everyday tasks.' },
    { name: 'Retail & commerce', summary: 'Connect product discovery, ordering and customer support.' },
    { name: 'Manufacturing', summary: 'Give teams a clearer view of work, stock and handoffs.' },
    { name: 'Education', summary: 'Make learning and administration simpler to navigate.' },
    { name: 'Professional services', summary: 'Bring client work, communication and knowledge together.' }
  ],
  solutions: [
    {
      category: 'Customer experience',
      title: 'Make the next step clear',
      summary: 'Bring service information, booking and follow-up into one straightforward customer journey.',
      image: '/media/home/home-office-team.jpg',
      alt: 'Colleagues reviewing a project together around a laptop.'
    },
    {
      category: 'Team operations',
      title: 'Bring daily work into focus',
      summary: 'Connect requests, ownership and progress so teams can spend less time chasing updates.',
      image: '/media/home/home-collaboration.jpg',
      alt: 'A group working through ideas together around a table.'
    },
    {
      category: 'Digital commerce',
      title: 'Make buying online straightforward',
      summary: 'Connect product discovery, ordering and customer support in one useful experience.',
      image: '/media/home/home-planning.jpg',
      alt: 'Colleagues planning a customer-facing service together.'
    }
  ],
  workingPrinciples: [
    {
      title: 'Start with people',
      description: 'Understand what customers and staff need to do, and where today’s experience makes that harder.'
    },
    {
      title: 'Choose technology with purpose',
      description: 'Shape the solution around a clear goal, the operating context and the constraints that matter.'
    },
    {
      title: 'Build for what comes next',
      description: 'Plan for accessibility, support and future updates so the product remains useful over time.'
    }
  ],
};
