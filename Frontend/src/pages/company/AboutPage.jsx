// Purpose: Present Sernite's company overview, mission/vision/values tabs, capabilities,
// working principles, and navigation to services, portfolio, and contact.
// Key dependencies: React, React Router, AboutPage.css, local verified media.
// State/Auth notes: Public static company page; no authentication required.

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

const ABOUT_HERO_VIDEO = 'https://videos.pexels.com/video-files/3255275/3255275-uhd_3840_2160_25fps.mp4';
const ABOUT_HERO_POSTER = '/media/home/home-office-culture.jpg';

const ABOUT_TABS = [
  {
    id: 'mission',
    label: 'Our Mission',
    eyebrow: 'Purpose & Direction',
    title: 'Make complex technology practical, reliable, and genuinely useful.',
    summary:
      'We bridge the gap between business goals and software engineering—delivering digital systems that teams can understand, adopt quickly, and scale with confidence.',
    points: [
      'Start every engagement with clear business outcomes rather than generic templates.',
      'Design intuitive interfaces that reduce friction for both customers and internal staff.',
      'Build clean, modular architectures that remain maintainable long after launch.',
    ],
  },
  {
    id: 'vision',
    label: 'Our Vision',
    eyebrow: 'Long-Term Perspective',
    title: 'Be the trusted engineering partner for ambitious, growing organizations.',
    summary:
      'We envision a digital landscape where startups, mid-sized companies, and enterprises alike have access to thoughtful product strategy, dependable execution, and modern cloud/AI capabilities.',
    points: [
      'Combine product strategy, UI/UX design, and full-stack engineering under one roof.',
      'Adopt proven technologies—React, Node.js, cloud infrastructure, and practical AI—with discipline.',
      'Grow alongside our clients as a long-term technology partner.',
    ],
  },
  {
    id: 'values',
    label: 'Core Values',
    eyebrow: 'How We Operate',
    title: 'Clarity, craft, and shared accountability in every release.',
    summary:
      'Our culture is built around honest communication, high engineering standards, and taking ownership from discovery through post-launch support.',
    points: [
      'Clarity first: direct communication, realistic timelines, and transparent trade-offs.',
      'Engineering craft: accessible UI, secure APIs, and well-structured codebases.',
      'Accountability: staying committed to measurable results and continuous improvement.',
    ],
  },
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Discovery & Architecture',
    description: 'We map user workflows, business constraints, and technical requirements before writing production code.',
  },
  {
    num: '02',
    title: 'Product & UI/UX Design',
    description: 'Research-led wireframes, interactive prototypes, and accessible design systems built for real-world usability.',
  },
  {
    num: '03',
    title: 'Full-Stack Engineering',
    description: 'Scalable web apps, mobile platforms, custom CRM/ERP systems, and cloud-native APIs engineered for speed.',
  },
  {
    num: '04',
    title: 'Support & Evolution',
    description: 'Ongoing monitoring, security updates, and iterative enhancements so your platform keeps pace with growth.',
  },
];

const STRENGTHS = [
  {
    title: 'Cross-Functional Teams',
    description: 'Strategists, designers, and full-stack developers collaborate as one cohesive unit.',
  },
  {
    title: 'Security by Design',
    description: 'Input validation, role-based access control, and safe credential handling built in from day one.',
  },
  {
    title: 'Predictable Delivery',
    description: 'Visible sprint milestones, regular demos, and clear documentation at every stage.',
  },
  {
    title: 'Scalable Foundations',
    description: 'Modular React frontends, Node.js/Express APIs, and MongoDB/cloud architectures ready for growth.',
  },
];

export default function AboutPage() {
  const [activeTabId, setActiveTabId] = useState('mission');
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(max-width: 900px)').matches
  );
  const activeTab = ABOUT_TABS.find((tab) => tab.id === activeTabId) || ABOUT_TABS[0];

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewport = window.matchMedia('(max-width: 900px)');
    const updatePreference = () => setReducedMotion(preference.matches || viewport.matches);
    if (preference.addEventListener) {
      preference.addEventListener('change', updatePreference);
      viewport.addEventListener('change', updatePreference);
    } else {
      preference.addListener(updatePreference);
      viewport.addListener(updatePreference);
    }
    return () => {
      if (preference.removeEventListener) {
        preference.removeEventListener('change', updatePreference);
        viewport.removeEventListener('change', updatePreference);
      } else {
        preference.removeListener(updatePreference);
        viewport.removeListener(updatePreference);
      }
    };
  }, []);

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <span className="about-eyebrow">About Sernite</span>
            <h1 id="about-title">
              Technology built around <em>people</em> and measurable outcomes.
            </h1>
            <p className="about-lede">
              Sernite is a technology services company helping startups, growing businesses, and enterprises plan, design, and build dependable digital products.
            </p>
            <div className="about-hero-actions">
              <Link className="about-btn-primary" to="/services">
                Explore our services <span aria-hidden="true">↗</span>
              </Link>
              <Link className="about-btn-outline" to="/portfolio">
                View our portfolio
              </Link>
            </div>
          </div>

          <figure className="about-hero-media">
            {reducedMotion ? (
              <img
                src={ABOUT_HERO_POSTER}
                alt="Sernite colleagues collaborating around a laptop in the studio."
                loading="eager"
                decoding="async"
              />
            ) : (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={ABOUT_HERO_POSTER}
                aria-label="Technology team collaborating in a modern office."
              >
                <source src={ABOUT_HERO_VIDEO} type="video/mp4" />
              </video>
            )}
          </figure>
        </div>
      </section>

      {/* Company Overview & Background */}
      <section className="about-section about-overview" aria-labelledby="overview-heading">
        <div className="about-overview-grid">
          <div>
            <span className="about-eyebrow">Company Background</span>
            <h2 id="overview-heading">Turning complex requirements into clear, working software.</h2>
          </div>
          <div className="about-overview-body">
            <p>
              Modern organizations often struggle with disconnected tools, slow legacy systems, and unclear technical roadmaps. Sernite was founded to solve that problem with practical, end-to-end software delivery.
            </p>
            <p>
              From responsive web platforms and mobile applications to cloud migration, AI automation, and custom CRM/ERP systems, we bring strategy, design, and engineering together so every solution creates lasting operational value.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Mission, Vision & Core Values Tabs */}
      <section className="about-section about-tabs-section" aria-labelledby="tabs-heading">
        <div className="about-tabs-header">
          <div>
            <span className="about-eyebrow">What Drives Us</span>
            <h2 id="tabs-heading">Mission, vision &amp; core values.</h2>
          </div>

          <div className="about-tablist" role="tablist" aria-label="About Sernite tabs">
            {ABOUT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={tab.id === activeTabId}
                aria-controls={`panel-${tab.id}`}
                className={`about-tab-btn${tab.id === activeTabId ? ' is-active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          className="about-tabpanel"
        >
          <div className="about-tabpanel-left">
            <span className="about-panel-eyebrow">{activeTab.eyebrow}</span>
            <h3>{activeTab.title}</h3>
            <p>{activeTab.summary}</p>
          </div>
          <ul className="about-tabpanel-points">
            {activeTab.points.map((point) => (
              <li key={point}>
                <span aria-hidden="true">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technology Capabilities & Approach */}
      <section className="about-section about-approach" aria-labelledby="approach-heading">
        <div className="about-section-head">
          <div>
            <span className="about-eyebrow">Capabilities &amp; Approach</span>
            <h2 id="approach-heading">How we solve business problems.</h2>
          </div>
          <p>
            Every project follows a structured, transparent path—ensuring technical decisions always serve real user and business needs.
          </p>
        </div>

        <div className="about-cap-grid">
          {CAPABILITIES.map((item) => (
            <article key={item.num} className="about-cap-card">
              <span>{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Company Strengths & Working Principles */}
      <section className="about-section about-strengths" aria-labelledby="strengths-heading">
        <div className="about-section-head">
          <div>
            <span className="about-eyebrow">Why Partners Choose Us</span>
            <h2 id="strengths-heading">Company strengths &amp; working principles.</h2>
          </div>
          <p>
            We combine engineering discipline with approachable collaboration so your team always knows where things stand.
          </p>
        </div>

        <div className="about-strength-grid">
          {STRENGTHS.map((item) => (
            <article key={item.title} className="about-strength-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta" aria-labelledby="about-cta-title">
        <div className="about-cta-inner">
          <div>
            <span className="about-eyebrow about-eyebrow-light">Start a Conversation</span>
            <h2 id="about-cta-title">Ready to discuss your next project?</h2>
            <p>
              Explore our services, review our portfolio, or get in touch directly with our team to plan your next step.
            </p>
          </div>
          <div className="about-cta-actions">
            <Link className="about-btn-light" to="/contact">
              Contact us <span aria-hidden="true">↗</span>
            </Link>
            <Link className="about-btn-ghost" to="/quote">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
