// Purpose: Provide local Phase 1 blog articles, categories, and editorial metadata.
// Key dependencies: Local media assets under /media/home/.
// State/Auth notes: Demo/editorial records only; replace with backend API in Phase 2.

export const blogCategories = [
  'All',
  'Engineering',
  'AI & Data',
  'Cloud',
  'Design',
  'Strategy'
];

export const blogPosts = [
  {
    slug: 'practical-ai-roadmap',
    title: 'Building a Practical AI Roadmap Without the Hype',
    category: 'AI & Data',
    author: 'Sernite Strategy Team',
    date: '2026-11-12',
    readTime: '6 min read',
    featured: true,
    image: 'https://images.pexels.com/photos/7567208/pexels-photo-7567208.jpeg?auto=compress&cs=tinysrgb&w=1000',
    summary:
      'A focused framework for identifying high-value AI workflows, validating data readiness, and shipping measurable pilots before scaling.',
    sections: [
      {
        heading: 'Start with a real operational bottleneck',
        body: 'The most successful AI initiatives rarely start with a model name. They begin with a recurring workflow where teams spend disproportionate time searching, summarizing, routing, or reconciling information. Defining that baseline makes it easy to measure whether automation actually helps.'
      },
      {
        heading: 'Validate data quality and access boundaries early',
        body: 'Before wiring up retrieval or intelligent assistants, confirm where source documents live, who maintains them, and which roles are allowed to view them. Clean, governed inputs prevent hallucinated answers and reduce security risk during rollout.'
      },
      {
        heading: 'Pilot narrowly, then build for adoption',
        body: 'Ship a small workflow with clear human-in-the-loop review, gather direct feedback from daily users, and refine citations and fallback states. Once trust is earned, expanding to adjacent teams becomes far smoother.'
      }
    ]
  },
  {
    slug: 'cloud-architecture',
    title: 'Choosing the Right Cloud Architecture for Growing Teams',
    category: 'Cloud',
    author: 'Sernite Cloud Team',
    date: '2026-10-28',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1000',
    summary:
      'Balance reliability, deployment speed, and operating cost without overengineering your platform before traffic demands it.',
    sections: [
      {
        heading: 'Complexity has a compounding cost',
        body: 'Distributed microservices solve genuine organizational scaling challenges, but adopting them too early slows down small product teams. A well-structured modular monolith with clean service boundaries often delivers faster iteration and easier debugging.'
      },
      {
        heading: 'Automate the boring safety nets first',
        body: 'Repeatable CI/CD pipelines, automated environment checks, structured logging, and verified backups provide more day-to-day stability than chasing the newest orchestration tool.'
      },
      {
        heading: 'Design for visibility and graceful recovery',
        body: 'Clear health endpoints, actionable alerts, and documented rollback procedures turn unexpected incidents into calm, predictable engineering exercises.'
      }
    ]
  },
  {
    slug: 'design-systems',
    title: 'Design Systems That Accelerate Frontend Delivery',
    category: 'Design',
    author: 'Sernite Design Team',
    date: '2026-10-14',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1000',
    summary:
      'Connect UX decisions, accessible typography, and reusable React components so teams can ship consistent pages faster.',
    sections: [
      {
        heading: 'Consistency builds immediate user trust',
        body: 'When spacing, typography, focus states, and button hierarchy follow one predictable rhythm, visitors spend less effort decoding the interface and more time completing their goal.'
      },
      {
        heading: 'Tokenize before over-abstracting',
        body: 'Start with a focused set of color, spacing, and typography tokens shared between Figma and CSS. Let real product screens prove which components deserve to be generalized into reusable primitives.'
      },
      {
        heading: 'Bake accessibility into the foundation',
        body: 'Readable contrast, visible keyboard focus rings, semantic headings, and reduced-motion preferences are far easier to maintain when they live inside your core components from day one.'
      }
    ]
  },
  {
    slug: 'mern-local-first-architecture',
    title: 'Structuring Large React Apps for Clean API Handoffs',
    category: 'Engineering',
    author: 'Sernite Engineering Team',
    date: '2026-09-29',
    readTime: '7 min read',
    featured: false,
    image: 'https://images.pexels.com/photos/41389978/pexels-photo-41389978.jpeg?auto=compress&cs=tinysrgb&w=1000',
    summary:
      'Why separating UI components from transport adapters makes frontend modernization faster and backend integration safer.',
    sections: [
      {
        heading: 'Keep fetch logic out of page components',
        body: 'When every page constructs its own URLs and headers, migrating from mock data to a live Express API becomes a risky rewrite. A thin service boundary lets you swap adapters in one place.'
      },
      {
        heading: 'Model loading, empty, and error states explicitly',
        body: 'Interfaces feel production-grade when they handle slow responses, zero search results, and recoverable errors with calm, actionable messaging instead of blank screens.'
      },
      {
        heading: 'Organize by feature, not just file type',
        body: 'Grouping related styles, data adapters, and page components inside cohesive feature folders makes large 30-page projects easy for new engineers to navigate.'
      }
    ]
  },
  {
    slug: 'scoping-custom-crm-erp',
    title: 'How to Scope a Custom CRM or ERP Without Scope Creep',
    category: 'Strategy',
    author: 'Sernite Product Team',
    date: '2026-09-12',
    readTime: '6 min read',
    featured: false,
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1000',
    summary:
      'A practical guide to prioritizing core operational workflows, planning phased releases, and winning early team adoption.',
    sections: [
      {
        heading: 'Map the end-to-end handoffs first',
        body: 'Most operational pain happens between departments — when sales hands off to delivery, or delivery hands off to billing. Focus your first milestone on eliminating those blind spots.'
      },
      {
        heading: 'Ship in usable operational phases',
        body: 'Rather than waiting a year for a complete replacement, deliver one high-impact module into daily use, refine it with real staff feedback, and sequence the next module with confidence.'
      },
      {
        heading: 'Plan reporting alongside data capture',
        body: 'Executive dashboards are only trustworthy when frontline entry forms are fast and unambiguous. Good UX directly improves the quality of your business intelligence.'
      }
    ]
  },
  {
    slug: 'modern-web-performance-checklist',
    title: 'A Practical Web Performance Checklist Before Launch',
    category: 'Engineering',
    author: 'Sernite Engineering Team',
    date: '2026-08-30',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.pexels.com/photos/9534649/pexels-photo-9534649.jpeg?auto=compress&cs=tinysrgb&w=1000',
    summary:
      'Simple, high-impact checks covering media sizing, layout stability, bundle hygiene, and mobile responsiveness.',
    sections: [
      {
        heading: 'Right-size images and define aspect ratios',
        body: 'Uncompressed hero photos and missing aspect ratios are the fastest way to hurt load speed and cause jarring layout shifts on mobile connections.'
      },
      {
        heading: 'Audit interactive states and keyboard flows',
        body: 'Verify that accordions, search filters, tabs, and forms respond cleanly without unnecessary re-renders or trapped focus.'
      },
      {
        heading: 'Test on narrow mobile viewports early',
        body: 'Checking layouts at 360px and 768px during development catches horizontal overflow and cramped touch targets long before launch day.'
      }
    ]
  }
];
