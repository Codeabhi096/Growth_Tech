// Purpose: Render Page 24 (Frequently Asked Questions) with organized topic filters,
// search, accessible expand/collapse accordions, and direct contact/quote CTAs.
// Key dependencies: React, React Router, FaqPage.css.
// State/Auth notes: Public static page; no authentication required.

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import './FaqPage.css';

const FAQ_CATEGORIES = ['All', 'Services', 'Process & Timelines', 'Communication & Support', 'Security & Ownership'];

const FAQ_ITEMS = [
  {
    id: 'org-types',
    category: 'Services',
    question: 'What types of organizations does Sernite work with?',
    answer:
      'We work with startups launching their first digital product, growing mid-market businesses modernizing operations, and established enterprises across financial services, healthcare, retail, manufacturing, education, and professional services.',
  },
  {
    id: 'service-scope',
    category: 'Services',
    question: 'Can we engage Sernite for UI/UX design or cloud migration alone?',
    answer:
      'Yes. While many clients partner with us end-to-end, you can engage us specifically for UI/UX design systems, cloud architecture modernization, custom CRM/ERP modules, or mobile app development.',
  },
  {
    id: 'engagement-start',
    category: 'Process & Timelines',
    question: 'How does a typical project engagement begin?',
    answer:
      'Every project starts with a focused discovery session: we align on your business goals, user workflows, technical constraints, and success criteria before proposing a clear scope, milestone plan, and estimate.',
  },
  {
    id: 'pricing-scoping',
    category: 'Process & Timelines',
    question: 'How are projects scoped and priced?',
    answer:
      'After discovery, we recommend either a fixed-scope milestone plan for well-defined deliverables or a dedicated monthly engineering squad for evolving product roadmaps.',
  },
  {
    id: 'internal-team',
    category: 'Communication & Support',
    question: 'Can Sernite collaborate alongside our internal engineering or product team?',
    answer:
      'Yes. We regularly embed with internal teams—sharing Git repositories, sprint rituals, and architecture reviews—or take full ownership of a dedicated workstream.',
  },
  {
    id: 'post-launch',
    category: 'Communication & Support',
    question: 'Do you provide ongoing support and maintenance after launch?',
    answer:
      'Yes. We offer structured post-launch support covering uptime monitoring, dependency and security updates, performance tuning, and iterative feature enhancements.',
  },
  {
    id: 'security-privacy',
    category: 'Security & Ownership',
    question: 'How do you approach application security and data privacy?',
    answer:
      'Security is built into every layer: strict client and server input validation, hashed credentials, JWT session protection, role-based access control, and keeping all database keys out of frontend code.',
  },
  {
    id: 'code-ownership',
    category: 'Security & Ownership',
    question: 'Who owns the source code and intellectual property?',
    answer:
      'You do. Upon agreed milestones, your organization receives full ownership of custom source code, repositories, design assets, and deployment documentation.',
  },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState(() => new Set(['org-types', 'engagement-start']));

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="faq-hero-inner">
          <div>
            <span className="faq-eyebrow faq-eyebrow-light">Frequently Asked Questions</span>
            <h1>
              Clear answers <em>before</em> we begin.
            </h1>
            <p className="faq-lede">
              Everything you need to know about our services, discovery process, timelines, communication, and post-launch support.
            </p>
            <div className="faq-hero-actions">
              <Link className="faq-btn-light" to="/contact">
                Contact us ↗
              </Link>
              <Link className="faq-btn-ghost" to="/quote">
                Request a quote
              </Link>
            </div>
          </div>

          <AnimatedPageVisual
            src="/media/home/home-planning.jpg"
            alt="Technical lead walking through project roadmap and answers on a tablet"
            variant="dark"
            topCard={{ icon: '✓', title: 'Plain-English Answers', subtitle: 'No sales scripts', pulse: true }}
            bottomCard={{ icon: 'bars', title: '24h Architect Reply', subtitle: 'Clear scope & IP notes' }}
          />
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-controls">
          <div className="faq-filters" role="tablist" aria-label="Filter questions by topic">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`faq-filter-pill${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="faq-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            aria-label="Search frequently asked questions"
          />
        </div>

        {filteredFaqs.length === 0 ? (
          <div className="faq-empty">
            <h3>No matching questions found</h3>
            <p>Try clearing your search or ask our team directly.</p>
            <button
              type="button"
              className="faq-btn-outline"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
            >
              Show all questions
            </button>
          </div>
        ) : (
          <div className="faq-list">
            {filteredFaqs.map((item) => {
              const isOpen = openIds.has(item.id);
              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span>
                        <small>{item.category}</small>
                        {item.question}
                      </span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    className="faq-panel"
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="faq-cta">
        <div className="faq-cta-inner">
          <div>
            <span className="faq-eyebrow faq-eyebrow-light">Still have questions?</span>
            <h2>Let’s discuss your requirements in detail.</h2>
            <p>Share what you are planning and we will reply within one business day.</p>
          </div>
          <div className="faq-cta-actions">
            <Link className="faq-btn-light" to="/quote">
              Request a quote ↗
            </Link>
            <Link className="faq-btn-ghost" to="/contact">
              Contact Sernite
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
