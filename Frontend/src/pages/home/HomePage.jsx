// Purpose: Flagship Sernite Home page combining PixelCrayons' problem-first senior copywriting,
//          ValueCoders' accountability & FAQ discipline, MindInventory's architectural clarity,
//          and Bacancy's credibility metrics — with kinetic typography and GPU-only scroll motion.
// Key dependencies: React, React Router, apiClient, fallback data modules, HomePage.css.
// State/Auth notes: Public read-only page; fetches featured projects, testimonials, and blogs from backend API.

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../../services/apiClient';
import { endpoints } from '../../services/endpoints';
import { portfolioProjects } from '../../data/portfolioData';
import { blogPosts } from '../../data/blogData';
import { API_URL } from '../../config/api';
import './HomePage.css';

const API = API_URL;

const ROTATING_HERO_WORDS = ['predictable.', 'reliable.', 'scalable.', 'simple.'];

const PROBLEM_CARDS = [
  {
    code: '01',
    symptom: '“Releases keep slipping and every fix breaks something else.”',
    fix: 'Senior code reviews, automated QA checks, and clean CI/CD pipelines so weekly deployments stop feeling like a gamble.',
    linkLabel: 'See software rescue & modernization',
    to: '/software-development',
  },
  {
    code: '02',
    symptom: '“Sales, dispatch, and finance run off disconnected spreadsheets.”',
    fix: 'One role-based CRM/ERP hub with live queues, SLA alerts, audit trails, and clean exports tailored to your workflow.',
    linkLabel: 'Explore custom CRM & ERP',
    to: '/crm-erp-development',
  },
  {
    code: '03',
    symptom: '“Our website or checkout is slow — and mobile buyers drop off.”',
    fix: 'Sub-second React storefronts and resilient Node.js APIs wired cleanly to payments, tax rules, and real-time inventory.',
    linkLabel: 'Upgrade web & e-commerce',
    to: '/e-commerce-development',
  },
  {
    code: '04',
    symptom: '“We want AI automation, but we can’t risk leaking client data.”',
    fix: 'Permission-scoped RAG workflows, document extraction, and human-in-the-loop review grounded strictly in verified sources.',
    linkLabel: 'Scope practical AI workflows',
    to: '/ai-machine-learning',
  },
];

const HOME_FAQS = [
  {
    q: 'Do we need a finished technical spec before reaching out?',
    a: 'No. Most engagements start with a URL, a short problem statement, or a rough wishlist. Tell us what is slowing your team down and a senior architect will help map a realistic scope, timeline, and budget before you commit.',
  },
  {
    q: 'How fast can we kick off once we agree on scope?',
    a: 'For discovery, audits, and standard web or mobile builds, kickoff typically happens within 3 to 5 business days after signing the mutual NDA and locking milestone terms.',
  },
  {
    q: 'Should we choose a fixed-scope build or a dedicated engineering pod?',
    a: 'Choose Fixed-Scope when deliverables and launch dates are clear (like a redesign, MVP, or ERP module). Choose a Dedicated Pod when your roadmap evolves weekly and you want senior engineers plugged directly into your Slack, Jira, and Git workflow.',
  },
  {
    q: 'Who owns the source code, designs, and cloud accounts?',
    a: 'You do — 100%. Every repository, Figma design system, API schema, and cloud environment is delivered in your organization’s name with clean documentation and zero vendor lock-in.',
  },
  {
    q: 'Can Sernite take over or modernize an existing codebase built by another vendor?',
    a: 'Yes. We run a focused technical audit first to surface performance bottlenecks, security gaps, and brittle dependencies, then propose an incremental upgrade plan that keeps your live product running.',
  },
];

const FALLBACK_TESTIMONIALS = [
  {
    _id: 'home-t-1',
    quote: 'Our regional checkout was losing mobile buyers during peak sales. Sernite rebuilt the storefront and API layer in 18 weeks — page loads dropped below a second and stock reconciliation stopped taking three hours every morning.',
    name: 'Rohan Mehta',
    role: 'Head of Digital Commerce',
    company: 'Atlas Retail Group',
  },
  {
    _id: 'home-t-2',
    quote: 'Dispatch, sales, and finance were working off three disconnected spreadsheets. The custom CRM and operations hub Sernite shipped gave every manager one live queue and cut manual handoff delays by over 40%.',
    name: 'Hannah Lindstrom',
    role: 'VP of Operations',
    company: 'Pulse Systems',
  },
  {
    _id: 'home-t-3',
    quote: 'What stood out was talking directly to the senior engineers writing the code. Estimates stayed honest, weekly staging demos actually worked, and our internal team inherited clean documentation with zero lock-in.',
    name: 'Karthik Subramanian',
    role: 'Director of Engineering',
    company: 'Northstar Financial',
  },
];

const MARQUEE_ITEMS = [
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'AWS',
  'Docker',
  'React Native',
  'Kotlin',
  'SwiftUI',
  'Python',
  'LLM Workflows',
  'Figma',
];

const KINETIC_BAND_ITEMS = [
  'WEB PLATFORMS',
  'CUSTOM CRM & ERP',
  'CLOUD MODERNIZATION',
  'MOBILE ENGINEERING',
  'APPLIED AI',
  'PRODUCT DESIGN',
];

const CREDIBILITY_STATS = [
  { target: 10, suffix: '', label: 'Engineering Practices', detail: 'Web, mobile, cloud, AI & ERP — one accountable team' },
  { target: 98, suffix: '%', label: 'On-Schedule Milestones', detail: 'Verified via weekly staging demos & QA gates' },
  { target: 24, suffix: 'h', label: 'Architect Response SLA', detail: 'Direct reply from a technical lead, not sales scripts' },
  { target: 100, suffix: '%', label: 'IP & Code Ownership', detail: 'Full Git repos, Figma systems & cloud credentials' },
];

const SERVICE_META = {
  '/web-development': {
    category: 'Web & Software',
    tag: 'React · Next.js',
    summary: 'Customer portals, SaaS dashboards, and SEO-ready web platforms engineered for fast load times and long-term maintainability.',
  },
  '/software-development': {
    category: 'Web & Software',
    tag: 'Node · APIs',
    summary: 'Custom internal tools, billing engines, and API integrations that replace brittle spreadsheets and manual back-office work.',
  },
  '/mobile-app-development': {
    category: 'Mobile',
    tag: 'React Native',
    summary: 'Offline-capable customer and field-service apps shipped to iOS and Android from one disciplined, shared codebase.',
  },
  '/android-app-development': {
    category: 'Mobile',
    tag: 'Kotlin · Compose',
    summary: 'Native Android applications tuned for low-latency performance, hardware integrations, and Play Store compliance.',
  },
  '/ios-app-development': {
    category: 'Mobile',
    tag: 'Swift · SwiftUI',
    summary: 'Refined iPhone and iPad software built with native Apple frameworks, biometric security, and smooth gesture ergonomics.',
  },
  '/cloud-computing': {
    category: 'Cloud & AI',
    tag: 'AWS · Docker',
    summary: 'Zero-downtime migrations, automated CI/CD pipelines, containerized workloads, and cost-controlled cloud infrastructure.',
  },
  '/ai-machine-learning': {
    category: 'Cloud & AI',
    tag: 'Python · LLMs',
    summary: 'Governed knowledge assistants, document extraction, and workflow automation grounded in your verified company data.',
  },
  '/ui-ux-design': {
    category: 'Design & Commerce',
    tag: 'Figma · Systems',
    summary: 'Usability research, interactive prototypes, and WCAG-compliant React design systems that cut frontend rework in half.',
  },
  '/e-commerce-development': {
    category: 'Design & Commerce',
    tag: 'Headless · Stripe',
    summary: 'High-conversion storefronts connected directly to inventory, GST/tax rules, payment gateways, and fulfillment ops.',
  },
  '/crm-erp-development': {
    category: 'Web & Software',
    tag: 'MERN · Workflows',
    summary: 'Role-based sales pipelines, SLA trackers, automated invoicing, and executive reporting tailored to how your business runs.',
  },
};

const ENGAGEMENT_MODELS = [
  {
    code: 'MODEL 01',
    title: 'Fixed-Scope Build',
    fit: 'Best for MVPs, redesigns & defined launches',
    description: 'We scope every user flow, lock itemized milestones in writing before sprint one, and deliver on a predictable budget and release calendar.',
    bullets: [
      'Itemized scope, architecture & milestone pricing',
      'Weekly live staging links for stakeholder sign-off',
      'Peer-reviewed code, QA pass & full IP handover',
    ],
    cta: 'Get a fixed proposal',
    to: '/quote',
  },
  {
    code: 'MODEL 02',
    title: 'Dedicated Engineering Pod',
    fit: 'Best for growing SaaS & continuous roadmaps',
    description: 'A cohesive pod of senior full-stack engineers, UI/UX, and QA plugged directly into your Slack, Jira, and Git workflow — no cross-vendor blame.',
    bullets: [
      'Direct standups with your product & tech leads',
      'Scale specialists up or down every billing cycle',
      'Code-review rigor, CI/CD ownership & SLA metrics',
    ],
    cta: 'Assemble your pod',
    to: '/quote',
    featured: true,
  },
  {
    code: 'MODEL 03',
    title: 'Rescue & Modernization',
    fit: 'Best for legacy platforms & uptime risks',
    description: 'Audit bottlenecks, patch vulnerabilities, migrate slow monoliths to modern cloud stacks, and stabilize production without stopping operations.',
    bullets: [
      'Database query, bundle & security bottleneck audit',
      'Incremental strangler-pattern migration roadmap',
      'Ongoing monitoring & structured SLA support',
    ],
    cta: 'Book a system audit',
    to: '/contact',
  },
];

const TECH_STACK_TABS = [
  {
    id: 'frontend',
    label: 'Frontend',
    headline: 'Sub-second, accessible interfaces engineered for desktop and mobile.',
    items: [
      { name: 'React', role: 'Component-driven UI', icon: '/media/technology/react.svg', badge: 'RE' },
      { name: 'JavaScript', role: 'Modern ES2024 logic', icon: '/media/technology/javascript.svg', badge: 'JS' },
      { name: 'HTML5', role: 'Semantic accessible markup', icon: '/media/technology/html5.svg', badge: 'H5' },
      { name: 'CSS3', role: 'Responsive design systems', icon: '/media/technology/css3.svg', badge: 'C3' },
      { name: 'TypeScript', role: 'Type-safe large codebases', badge: 'TS' },
      { name: 'Next.js', role: 'SSR, SEO & hybrid web apps', badge: 'NX' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    headline: 'Fault-tolerant server architectures with strict schema validation and audit logs.',
    items: [
      { name: 'Node.js', role: 'High-throughput runtime', icon: '/media/technology/nodejs.svg', badge: 'NJ' },
      { name: 'Express', role: 'Structured REST APIs', icon: '/media/technology/express.svg', badge: 'EX' },
      { name: 'MongoDB', role: 'Document data & backups', icon: '/media/technology/mongodb.svg', badge: 'DB' },
      { name: 'PostgreSQL', role: 'Relational integrity & SQL', badge: 'PG' },
      { name: 'Python', role: 'Services & data pipelines', badge: 'PY' },
      { name: 'JWT / OAuth', role: 'Hardened auth & RBAC', badge: 'AU' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    headline: 'Native-feel customer and workforce apps ready for real-world networks.',
    items: [
      { name: 'React Native', role: 'Shared iOS & Android core', icon: '/media/technology/react.svg', badge: 'RN' },
      { name: 'SwiftUI', role: 'Modern Apple interfaces', badge: 'SW' },
      { name: 'Kotlin', role: 'Robust Android apps', badge: 'KT' },
      { name: 'Jetpack Compose', role: 'Declarative Android UI', badge: 'JC' },
      { name: 'Firebase', role: 'Push, sync & analytics', badge: 'FB' },
      { name: 'App Store Ops', role: 'Release & review readiness', badge: 'AS' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    headline: 'Repeatable releases, automated rollback safety, and predictable cloud spend.',
    items: [
      { name: 'AWS', role: 'EC2, S3, RDS & CloudFront', badge: 'AW' },
      { name: 'Azure', role: 'Enterprise cloud workloads', badge: 'AZ' },
      { name: 'Docker', role: 'Reproducible containers', badge: 'DK' },
      { name: 'Kubernetes', role: 'Orchestrated scaling', badge: 'K8' },
      { name: 'CI / CD', role: 'Automated build & tests', badge: 'CI' },
      { name: 'Observability', role: 'Logs, alerts & SLA metrics', badge: 'OB' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Data',
    headline: 'Production AI workflows anchored in strict permissions and human review.',
    items: [
      { name: 'Python ML', role: 'Pipelines & model serving', badge: 'ML' },
      { name: 'LLM Workflows', role: 'Assistants & summarization', badge: 'LM' },
      { name: 'Vector Search', role: 'Governed RAG retrieval', badge: 'VS' },
      { name: 'TensorFlow', role: 'Applied predictive models', badge: 'TF' },
      { name: 'ETL & Analytics', role: 'Actionable KPI dashboards', badge: 'ET' },
      { name: 'Human-in-Loop', role: 'Safe review & audit trails', badge: 'HI' },
    ],
  },
];

const DELIVERY_STEPS = [
  { number: '01', title: 'Discovery Call', description: 'Map your workflow bottlenecks, compliance rules, existing systems, and target launch window.' },
  { number: '02', title: 'Architecture & Estimate', description: 'Receive a written scope breakdown, database & API blueprint, and itemized pricing — before any code starts.' },
  { number: '03', title: 'UX & Prototyping', description: 'Test clickable Figma screens with real users and lock accessible design tokens before heavy engineering.' },
  { number: '04', title: 'Sprint Engineering', description: 'Every PR is cross-reviewed by a second senior engineer. Review live staging builds every week.' },
  { number: '05', title: 'Launch & SLA Support', description: 'Zero-downtime rollout, production telemetry, team onboarding, and ongoing feature evolution.' },
];

const REAL_INDUSTRIES = [
  { name: 'Financial Services', summary: 'Audit-ready client portals, KYC onboarding flows, real-time reconciliation, and encrypted payment APIs.' },
  { name: 'Healthcare & MedTech', summary: 'Appointment scheduling, clinician dashboards, patient records workflows, and privacy-first data pipelines.' },
  { name: 'Retail & E-Commerce', summary: 'Multi-warehouse inventory sync, fast mobile checkout, GST/tax automation, and omnichannel order tracking.' },
  { name: 'Manufacturing & Logistics', summary: 'Production floor visibility, vendor procurement portals, dispatch routing, and live SLA exception alerts.' },
  { name: 'EdTech & Institutions', summary: 'Cohort management, interactive course portals, automated assessments, and role-based parent/admin views.' },
  { name: 'B2B Services & SaaS', summary: 'Multi-tenant client hubs, custom CRM/ERP engines, billing automation, and executive KPI reporting.' },
];

const LOCAL_BLOG_IMAGES = [
  '/media/portfolio/meridian-cloud.jpg',
  '/media/portfolio/pulse-operations.jpg',
  '/media/home/home-planning.jpg',
];

const LOCAL_PROJECT_IMAGES = [
  '/media/portfolio/atlas-commerce.jpg',
  '/media/portfolio/pulse-operations.jpg',
  '/media/portfolio/northstar-mobile.jpg',
];

const CASE_STUDY_METRICS = {
  'atlas-commerce': '3.2× faster mobile checkout',
  'pulse-operations': '42% less manual handoff time',
  'northstar-mobile': '99.9% API uptime target',
};

function resolveLocalImage(url, fallbackList, index) {
  if (typeof url === 'string' && url.startsWith('/media/')) return url;
  return fallbackList[index % fallbackList.length];
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'SC';
}

/* Smooth animated counter triggered when scrolled into view */
function AnimatedCounter({ target, suffix = '', start = false }) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!start) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return undefined;
    }

    const duration = 1100;
    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    setValue(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  return <>{value}{suffix}</>;
}

/* Masked line-reveal heading component */
function RevealHeading({ children, className = '', as: Tag = 'h2' }) {
  return (
    <Tag className={`sn-kinetic-heading ${className}`}>
      <span className="sn-line-mask">
        <span className="sn-line-inner">{children}</span>
      </span>
    </Tag>
  );
}

export default function HomePage() {
  const [content, setContent] = useState(null);
  const [featuredProjects, setFeaturedProjects] = useState(() => portfolioProjects.slice(0, 3));
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [latestBlogs, setLatestBlogs] = useState(() => blogPosts.slice(0, 3));
  const [activeStackTab, setActiveStackTab] = useState('frontend');
  const [openFaq, setOpenFaq] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [error, setError] = useState('');

  const pageRef = useRef(null);
  const statsRef = useRef(null);
  const progressBarRef = useRef(null);
  const heroVisualRef = useRef(null);
  const floatTopRef = useRef(null);
  const floatBottomRef = useRef(null);

  /* Rotate hero italic word every 2.8s */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_HERO_WORDS.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  /* Scroll-linked progress bar + subtle hero parallax */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (!prefersReduced && scrollTop < 900) {
        const shift = scrollTop * 0.06;
        if (heroVisualRef.current) {
          heroVisualRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
        if (floatTopRef.current) {
          floatTopRef.current.style.transform = `translate3d(0, ${(-shift * 0.9).toFixed(1)}px, 0)`;
        }
        if (floatBottomRef.current) {
          floatBottomRef.current.style.transform = `translate3d(0, ${(shift * 0.7).toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  /* Fetch page data + live backend feeds */
  useEffect(() => {
    let active = true;
    apiClient.get(endpoints.homePage)
      .then((data) => { if (active) setContent(data); })
      .catch((cause) => { if (active) setError(cause.message); });

    Promise.all([
      fetch(`${API}/projects`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`${API}/testimonials`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`${API}/blogs`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([projData, testData, blogData]) => {
      if (!active) return;
      if (Array.isArray(projData) && projData.length > 0) {
        setFeaturedProjects(projData.slice(0, 3));
      }
      if (Array.isArray(testData) && testData.length > 0) {
        setTestimonials(testData.slice(0, 3));
      }
      if (Array.isArray(blogData) && blogData.length > 0) {
        setLatestBlogs(blogData.slice(0, 3));
      }
    });

    return () => { active = false; };
  }, []);

  /* Trigger counter animation when credibility strip enters viewport */
  useEffect(() => {
    if (!content || !statsRef.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setStatsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [content]);

  /* Scroll-reveal observer for sections, masked headings, and staggered cards */
  useEffect(() => {
    if (!content || !pageRef.current || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const sections = [...pageRef.current.querySelectorAll('[data-home-reveal]')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('home-reveal-pending');
          entry.target.classList.add('home-reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 40px 0px' });

    const viewportH = window.innerHeight || 900;
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < viewportH * 0.95) {
        section.classList.add('home-reveal-visible');
      } else {
        section.classList.add('home-reveal-pending');
        observer.observe(section);
      }
    });

    const fallback = window.setTimeout(() => {
      sections.forEach((section) => {
        if (section.classList.contains('home-reveal-pending')) {
          section.classList.remove('home-reveal-pending');
          section.classList.add('home-reveal-visible');
        }
      });
    }, 1400);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [content]);

  if (error) {
    return (
      <main className="home-page">
        <p className="home-load-error" role="alert">Home content could not be loaded: {error}</p>
      </main>
    );
  }
  if (!content) {
    return (
      <main className="home-page">
        <p className="home-loading" role="status">Loading Sernite overview…</p>
      </main>
    );
  }

  const currentStack = TECH_STACK_TABS.find((tab) => tab.id === activeStackTab) || TECH_STACK_TABS[0];

  return (
    <main className="home-page" ref={pageRef}>
      {/* Scroll Progress Hairline */}
      <div className="home-scroll-progress" aria-hidden="true">
        <span ref={progressBarRef} />
      </div>

      {/* 1. OBSIDIAN HERO WITH KINETIC MASKED HEADLINE */}
      <section className="home-hero sn-grid-texture" aria-labelledby="home-title">
        <div className="home-hero-glow home-hero-glow-a" aria-hidden="true" />
        <div className="home-hero-glow home-hero-glow-b" aria-hidden="true" />

        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-hero-badge">
              <span className="home-pulse-dot" aria-hidden="true" />
              <span>One senior team · Web, mobile, cloud, AI &amp; ERP</span>
            </p>
            <h1 id="home-title" className="home-hero-title">
              <span className="home-hero-line"><span className="home-hero-line-inner" style={{ animationDelay: '0.04s' }}>Engineering that makes</span></span>
              <span className="home-hero-line"><span className="home-hero-line-inner" style={{ animationDelay: '0.14s' }}>complex software feel</span></span>
              <span className="home-hero-line">
                <span className="home-hero-line-inner" style={{ animationDelay: '0.24s' }}>
                  <span className="home-rotating-slot" aria-live="polite">
                    <em key={ROTATING_HERO_WORDS[wordIndex]} className="home-rotating-word">
                      {ROTATING_HERO_WORDS[wordIndex]}
                    </em>
                  </span>
                </span>
              </span>
            </h1>
            <p className="home-lede">
              Stop juggling disconnected vendors, slipping deadlines, and opaque estimates. Sernite gives brands and product leaders one accountable team — from architecture blueprint through production launch and SLA support.
            </p>
            <div className="home-actions">
              <Link className="home-btn home-btn-primary" to="/quote">
                <span>Get a Tailored Proposal</span>
                <span className="home-arrow" aria-hidden="true">↗</span>
              </Link>
              <a className="home-btn home-btn-ghost" href="#featured-work">
                <span>See Work &amp; Outcomes</span>
                <span className="home-arrow-down" aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="home-cta-microcopy">
              No generic pitch deck. A senior architect replies within 1 business day with concrete next steps.
            </p>
            <ul className="home-hero-trust" aria-label="Sernite commitments">
              <li><span aria-hidden="true">✓</span> Mutual NDA Before Scoping</li>
              <li><span aria-hidden="true">✓</span> Itemized Pricing in Writing</li>
              <li><span aria-hidden="true">✓</span> 100% Source Ownership</li>
            </ul>
          </div>

          <div className="home-hero-visual">
            <div className="home-visual-frame" ref={heroVisualRef}>
              <img
                src="/media/home/hero-showcase.jpg"
                alt="Sernite cloud telemetry dashboard and companion mobile application interface"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="home-float-pills">
              <div className="home-float-pill home-float-pill-top" ref={floatTopRef} aria-hidden="true">
                <span className="home-float-dot" />
                <div>
                  <strong>99.98% Uptime</strong>
                  <small>Production SLA telemetry</small>
                </div>
              </div>
              <div className="home-float-pill home-float-pill-bottom" ref={floatBottomRef} aria-hidden="true">
                <div>
                  <strong>14ms Avg API</strong>
                  <small>MERN · AWS · Docker</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INFINITE TECH MARQUEE TICKER */}
      <section className="home-marquee" aria-label="Core engineering technology stack">
        <div className="home-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span className="home-marquee-item" key={`${item}-${idx}`}>
              <i className="home-marquee-sep" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 3. ANIMATED CREDIBILITY STRIP */}
      <section className="home-stats-strip" ref={statsRef} aria-label="Key delivery metrics">
        <div className="home-container home-stats-grid">
          {CREDIBILITY_STATS.map((stat) => (
            <div className="home-stat-cell" key={stat.label}>
              <span className="home-stat-value">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} start={statsVisible} />
              </span>
              <strong className="home-stat-label">{stat.label}</strong>
              <span className="home-stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHO WE ARE / ACCOUNTABILITY BAND */}
      <section className="home-intro home-section" id="home-approach" data-home-reveal>
        <div className="home-container home-intro-grid">
          <div className="home-intro-copy">
            <div className="home-eyebrow">
              <span>01</span>
              <span>Accountability</span>
            </div>
            <RevealHeading>One vendor. Senior ownership on every sprint.</RevealHeading>
            <p>
              Most software projects stall when sales hand off requirements to junior teams with no context. At Sernite, the architect who scopes your data model and hosting stays hands-on through UX, API engineering, QA, and launch — so decisions stay fast and nobody points fingers across vendors.
            </p>
            <div className="home-intro-points">
              <div className="home-stagger-item" style={{ '--stagger': 1 }}>
                <strong>Peer-reviewed engineering</strong>
                <span>Every pull request is reviewed by a second senior engineer before reaching your staging link.</span>
              </div>
              <div className="home-stagger-item" style={{ '--stagger': 2 }}>
                <strong>Zero lock-in handover</strong>
                <span>Clean Git repositories, documented APIs, role-based security, and verified MongoDB backups.</span>
              </div>
            </div>
            <Link className="home-text-link" to="/about">
              <span>How Sernite works</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <figure className="home-intro-photo home-stagger-item" style={{ '--stagger': 2 }}>
            <img
              src="/media/home/home-office-team.jpg"
              alt="Sernite product leads and software engineers reviewing system architecture"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Architecture reviews happen before code is written — keeping scope, security, and budgets aligned.</figcaption>
          </figure>
        </div>
      </section>

      {/* 4B. PROBLEM-FIRST SECTION (PIXELCRAYONS SIGNATURE PATTERN) */}
      <section className="home-problems home-section" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>02</span>
                <span>Start with the bottleneck</span>
              </div>
              <RevealHeading>Few teams ask us for “Node.js”. They tell us what’s broken.</RevealHeading>
            </div>
            <p>
              Recognize one of these operational headaches? Start from the business problem and we’ll recommend the simplest, safest technical fix.
            </p>
          </div>

          <div className="home-problems-grid">
            {PROBLEM_CARDS.map((card, idx) => (
              <Link
                className="home-problem-card home-stagger-item"
                style={{ '--stagger': idx + 1 }}
                to={card.to}
                key={card.code}
              >
                <span className="home-mono-index">PAIN {card.code}</span>
                <h3>{card.symptom}</h3>
                <p>{card.fix}</p>
                <span className="home-problem-link">
                  <span>{card.linkLabel}</span>
                  <span className="home-arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 10 SERVICES BENTO GRID */}
      <section className="home-services home-section" id="services" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>03</span>
                <span>Capabilities</span>
              </div>
              <RevealHeading>Ten practices. One engineering standard.</RevealHeading>
            </div>
            <p>
              Start with one high-priority build or delegate a full product roadmap. Every team shares identical security, testing, and documentation discipline.
            </p>
          </div>

          <div className="home-service-grid">
            {content.services.map((service, index) => {
              const meta = SERVICE_META[service.path] || { category: 'Service', tag: 'Custom Build', summary: service.summary };
              return (
                <Link
                  className="home-service-card home-stagger-item"
                  style={{ '--stagger': (index % 4) + 1 }}
                  to={service.path}
                  key={service.path}
                >
                  <div className="home-service-card-top">
                    <span className="home-mono-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="home-cat-pill">{meta.category}</span>
                    <span className="home-card-arrow" aria-hidden="true">↗</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{meta.summary}</p>
                  <span className="home-tech-chip">{meta.tag}</span>
                </Link>
              );
            })}
          </div>

          <div className="home-section-foot">
            <span>Not sure whether you need a rebuild, refactor, or API integration?</span>
            <Link className="home-text-link" to="/services">
              <span>Explore all 10 practices</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5B. BOLD KINETIC STATEMENT BAND */}
      <section className="home-kinetic-band" aria-hidden="true">
        <div className="home-kinetic-track">
          {[...KINETIC_BAND_ITEMS, ...KINETIC_BAND_ITEMS].map((phrase, idx) => (
            <span className={`home-kinetic-phrase${idx % 2 === 1 ? ' outline' : ''}`} key={`${phrase}-${idx}`}>
              {phrase}
              <i className="home-kinetic-dot">✦</i>
            </span>
          ))}
        </div>
      </section>

      {/* 6. ENGAGEMENT MODELS */}
      <section className="home-models home-section" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>04</span>
                <span>Engagement models</span>
              </div>
              <RevealHeading>Transparent terms before anyone signs.</RevealHeading>
            </div>
            <p>
              No hidden retainers or vague hourly burn. Every engagement starts with clear deliverables, review checkpoints, and IP ownership in writing.
            </p>
          </div>

          <div className="home-models-grid">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <article
                className={`home-model-card home-stagger-item${model.featured ? ' home-model-card-featured' : ''}`}
                style={{ '--stagger': idx + 1 }}
                key={model.code}
              >
                <div className="home-model-top">
                  <span className="home-mono-label">{model.code}</span>
                  {model.featured && <span className="home-popular-pill">Most Chosen</span>}
                </div>
                <h3>{model.title}</h3>
                <p className="home-model-fit">{model.fit}</p>
                <p className="home-model-desc">{model.description}</p>
                <ul className="home-model-list">
                  {model.bullets.map((bullet) => (
                    <li key={bullet}><span aria-hidden="true">✓</span>{bullet}</li>
                  ))}
                </ul>
                <Link
                  className={`home-btn ${model.featured ? 'home-btn-primary' : 'home-btn-outline'}`}
                  to={model.to}
                >
                  <span>{model.cta}</span>
                  <span className="home-arrow" aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE TECH STACK TABS (DARK BAND) */}
      <section className="home-tech sn-grid-texture home-section" id="technology" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head home-section-head-dark">
            <div>
              <div className="home-eyebrow home-eyebrow-dark">
                <span>05</span>
                <span>Technology stack</span>
              </div>
              <RevealHeading>Proven tools with zero resume-driven hype.</RevealHeading>
            </div>
            <p>
              We standardize on battle-tested ecosystems with long-term community support so your software stays fast and straightforward to hire for.
            </p>
          </div>

          <div className="home-stack-tabs" role="tablist" aria-label="Technology stack categories">
            {TECH_STACK_TABS.map((tab) => {
              const isSelected = tab.id === activeStackTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`home-stack-tab${isSelected ? ' active' : ''}`}
                  onClick={() => setActiveStackTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="home-stack-panel" role="tabpanel" aria-label={currentStack.label}>
            <p className="home-stack-headline">{currentStack.headline}</p>
            <div className="home-stack-grid" key={currentStack.id}>
              {currentStack.items.map((tool, idx) => (
                <article
                  className="home-stack-card home-tab-card-in"
                  style={{ animationDelay: `${idx * 0.045}s` }}
                  key={tool.name}
                >
                  <span className="home-stack-icon" aria-hidden="true">
                    {tool.icon ? (
                      <img src={tool.icon} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <span>{tool.badge}</span>
                    )}
                  </span>
                  <div>
                    <h3>{tool.name}</h3>
                    <p>{tool.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE */}
      <section className="home-industries home-section" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>06</span>
                <span>Industries</span>
              </div>
              <RevealHeading>Software shaped around your sector.</RevealHeading>
            </div>
            <p>
              Every industry carries its own compliance rules, user expectations, and operational bottlenecks. We engineer around those realities from sprint one.
            </p>
          </div>

          <div className="home-industry-grid">
            {REAL_INDUSTRIES.map((industry, index) => (
              <Link
                className="home-industry-card home-stagger-item"
                style={{ '--stagger': (index % 3) + 1 }}
                to="/industries"
                key={industry.name}
              >
                <div className="home-industry-top">
                  <span className="home-mono-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="home-card-arrow" aria-hidden="true">↗</span>
                </div>
                <h3>{industry.name}</h3>
                <p>{industry.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FEATURED CASE STUDIES (LIVE FROM MONGODB) */}
      <section className="home-cases home-section" id="featured-work" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>07</span>
                <span>Selected work</span>
              </div>
              <RevealHeading>Case studies with real outcomes left in.</RevealHeading>
            </div>
            <p>
              Inspect how our engineering teams untangled legacy bottlenecks and shipped reliable platforms built for daily business traffic.
            </p>
          </div>

          <div className="home-cases-grid">
            {featuredProjects.map((project, index) => {
              const image = resolveLocalImage(project.image, LOCAL_PROJECT_IMAGES, index);
              const metric = CASE_STUDY_METRICS[project.slug] || project.outcome || 'Production-ready delivery';
              const techs = Array.isArray(project.technologies) ? project.technologies.slice(0, 3) : [];
              return (
                <Link
                  className="home-case-card home-stagger-item"
                  style={{ '--stagger': index + 1 }}
                  to={`/projects/${project.slug}`}
                  key={project._id || project.slug}
                >
                  <div className="home-case-media">
                    <img src={image} alt={project.title} loading="lazy" decoding="async" />
                    <span className="home-case-cat">{project.category || 'Case Study'}</span>
                  </div>
                  <div className="home-case-body">
                    <span className="home-metric-pill">{metric}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    {techs.length > 0 && (
                      <div className="home-case-tags">
                        {techs.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    )}
                    <span className="home-case-link">
                      <span>Read case study</span>
                      <span className="home-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="home-section-foot">
            <span>Inspect architectures, timelines, and deliverables across more client engagements.</span>
            <Link className="home-text-link" to="/portfolio">
              <span>Explore full portfolio</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. HOW WE DELIVER (5-STEP PROCESS) */}
      <section className="home-process home-section" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>08</span>
                <span>Delivery process</span>
              </div>
              <RevealHeading>Predictable execution, week after week.</RevealHeading>
            </div>
            <p>
              Five transparent phases ensure your leadership always knows what shipped, what is next, and where decisions are needed.
            </p>
          </div>

          <ol className="home-process-grid">
            {DELIVERY_STEPS.map((step, idx) => (
              <li
                className="home-process-card home-stagger-item"
                style={{ '--stagger': idx + 1 }}
                key={step.number}
              >
                <span className="home-process-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. CLIENT TESTIMONIALS (LIVE FROM MONGODB) */}
      <section className="home-testimonials home-section" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>09</span>
                <span>Client reviews</span>
              </div>
              <RevealHeading>What leaders say after go-live.</RevealHeading>
            </div>
            <p>
              Long-term partnerships built on honest estimates, direct communication, and software that holds up under real workload.
            </p>
          </div>

          <div className="home-testimonials-grid">
            {testimonials.map((item, idx) => (
              <article
                className="home-testimonial-card home-stagger-item"
                style={{ '--stagger': idx + 1 }}
                key={item._id || idx}
              >
                  <div className="home-testimonial-top">
                    <span className="home-quote-glyph" aria-hidden="true">“</span>
                    <div className="home-testimonial-badges">
                      <span className="home-stars" aria-label="5 out of 5 stars">★★★★★</span>
                      <span className="home-verified-pill">✓ Verified Client</span>
                    </div>
                  </div>
                  <p className="home-testimonial-quote">{item.quote}</p>
                  <div className="home-testimonial-foot">
                    <span className="home-avatar-initials" aria-hidden="true">{getInitials(item.name)}</span>
                    <div className="home-testimonial-author">
                      <strong>{item.name}</strong>
                      <span>{[item.role, item.company].filter(Boolean).join(' · ')}</span>
                    </div>
                  </div>
              </article>
            ))}
          </div>

          <div className="home-section-foot">
            <span>Read more verified client perspectives and engagement outcomes.</span>
            <Link className="home-text-link" to="/testimonials">
              <span>View all testimonials</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 12. LATEST INSIGHTS PREVIEW (LIVE FROM MONGODB) */}
      <section className="home-insights home-section" data-home-reveal>
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <div className="home-eyebrow">
                <span>10</span>
                <span>Engineering insights</span>
              </div>
              <RevealHeading>Practical guides from our build teams.</RevealHeading>
            </div>
            <p>
              Architecture decisions, cloud trade-offs, AI readiness checklists, and design system patterns drawn from live client work.
            </p>
          </div>

          <div className="home-insights-grid">
            {latestBlogs.map((post, index) => {
              const thumb = resolveLocalImage(post.image, LOCAL_BLOG_IMAGES, index);
              return (
                <Link
                  className="home-insight-card home-stagger-item"
                  style={{ '--stagger': index + 1 }}
                  to={`/blog/${post.slug}`}
                  key={post._id || post.slug}
                >
                  <div className="home-insight-media">
                    <img src={thumb} alt={post.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="home-insight-body">
                    <div className="home-insight-meta">
                      <span className="home-cat-pill">{post.category || 'Insights'}</span>
                      <span className="home-read-time">{post.readTime || '5 min read'}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.summary}</p>
                    <span className="home-case-link">
                      <span>Read article</span>
                      <span className="home-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="home-section-foot">
            <span>Browse all technical playbooks, architecture notes, and strategy guides.</span>
            <Link className="home-text-link" to="/blog">
              <span>Visit insights blog</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 12B. STRAIGHT-ANSWERS FAQ ACCORDION (PIXELCRAYONS + VALUECODERS) */}
      <section className="home-faq home-section" data-home-reveal>
        <div className="home-container home-faq-layout">
          <div className="home-faq-side">
            <div className="home-eyebrow">
              <span>11</span>
              <span>Before you sign</span>
            </div>
            <RevealHeading>Straight answers to common questions.</RevealHeading>
            <p>
              No evasive sales jargon. Here is how scoping, ownership, timelines, and code handovers actually work when you partner with Sernite.
            </p>
            <Link className="home-text-link" to="/faq">
              <span>View full FAQ</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="home-faq-list" role="region" aria-label="Frequently asked questions">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`home-faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="home-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="home-faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="home-faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. HIGH-CONVERSION CLOSING CTA BAND */}
      <section className="home-cta sn-grid-texture" data-home-reveal aria-labelledby="home-cta-title">
        <div className="home-cta-glow" aria-hidden="true" />
        <div className="home-container home-cta-inner">
          <div>
            <div className="home-eyebrow home-eyebrow-dark">
              <span>12</span>
              <span>Start a conversation</span>
            </div>
            <RevealHeading className="home-cta-title-wrap">
              <span id="home-cta-title">Tell us what isn’t working — we’ll reply within 1 business day.</span>
            </RevealHeading>
            <p>
              A rough outline or existing URL is plenty to start. A senior Sernite architect will respond directly with an honest scope estimate and practical next step — no pushy sales scripts.
            </p>
          </div>
          <div className="home-cta-actions">
            <Link className="home-btn home-btn-primary" to="/quote">
              <span>Get a Tailored Proposal</span>
              <span className="home-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link className="home-btn home-btn-ghost" to="/contact">
              <span>Message Our Team</span>
              <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
            <span className="home-cta-note">Mutual NDA available · Zero obligation</span>
          </div>
        </div>
      </section>
    </main>
  );
}
