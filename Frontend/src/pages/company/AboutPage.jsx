// Purpose: Razorpay-inspired clean studio About Us page built strictly with Sernite's Obsidian Teal
//          color tokens, continuous subtle GPU image motion, orbiting live UI micro-cards,
//          human/real B2B copy (zero AI fluff), interactive principles ledger, animated photo mosaic,
//          and interactive Value Impact master-detail spotlight.
// Key dependencies: React, React Router, AboutPage.css, API_URL, global tokens.css.
// State/Auth notes: Public page; fetches non-sensitive counts from /projects, /blogs, /testimonials.

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../../config/api';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './AboutPage.css';

const PRINCIPLES_LEDGER = [
  {
    num: '01',
    title: 'Our Mission',
    kicker: 'Why we exist',
    body: 'Most companies do not have a technology problem — they have a follow-through problem. We exist to take messy operational workflows and turn them into clean, reliable software that people actually enjoy using every day.',
    note: 'Clear scope before code. Real working demos every week.',
  },
  {
    num: '02',
    title: 'Our Vision',
    kicker: 'Where we are going',
    body: 'Give growing businesses the same engineering quality that big tech teams take for granted — without long lock-in contracts, confusing billing, or layers of account managers standing between you and the builders.',
    note: 'Direct communication. Steady, predictable delivery.',
  },
  {
    num: '03',
    title: 'How We Build',
    kicker: 'Engineering habits',
    body: 'Every pull request is read by a second senior developer before it hits staging. We write clean APIs, test the edge cases that break in real life, and keep deployments calm so Fridays stay quiet.',
    note: 'Boring, dependable infrastructure beats flashy shortcuts.',
  },
  {
    num: '04',
    title: 'What You Own',
    kicker: 'Zero lock-in',
    body: 'From day one, the code repository, Figma files, database backups, and cloud accounts stay in your company’s name. If your internal team ever wants to take over, handover takes days — not months.',
    note: '100% client ownership. No hidden platform fees.',
  },
];

const VALUE_IMPACTS = [
  {
    id: 'scale',
    num: '01',
    title: 'Fast Pages & Clean Growth',
    metric: 'Sub-second UX',
    headline: 'Software that stays quick even as your data grows.',
    summary: 'We plan database queries, API responses, and frontend bundles right from the start — so launching in a new city or onboarding ten times more users does not slow everything down.',
    deliverables: [
      'Clean API structure & indexed MongoDB schemas',
      'Mobile-first React layouts tuned for fast load times',
      'Clear separation between UI, logic & storage',
    ],
  },
  {
    id: 'spend',
    num: '02',
    title: 'Clear Scope & Honest Billing',
    metric: 'No Surprises',
    headline: 'Know what you are paying for before sprint one.',
    summary: 'Nobody likes surprise invoices halfway through a build. You get an itemized plan up front and a working staging link every single week so you can see real progress yourself.',
    deliverables: [
      'Written milestone breakdown before coding starts',
      'Weekly live preview links for quick team feedback',
      'Early heads-up whenever scope or timelines shift',
    ],
  },
  {
    id: 'safety',
    num: '03',
    title: 'Safe Data & Easy Recovery',
    metric: 'RBAC + Backups',
    headline: 'Built for the mistakes real teams make every day.',
    summary: 'People accidentally delete records. Traffic spikes at bad hours. We build login security, role permissions, and recoverable backups right into the base of every product.',
    deliverables: [
      'JWT & Google Sign-In with proper role checks',
      'Strict input validation on every server route',
      'Soft-delete archiving & 1-click restore workflows',
    ],
  },
  {
    id: 'velocity',
    num: '04',
    title: 'Direct Access to Builders',
    metric: '24h Reply SLA',
    headline: 'Ask a question and get an answer from who built it.',
    summary: 'You do not have to wait three days for a manager to translate your message to a developer. Share Slack with the engineers writing your code and solve blockers the same afternoon.',
    deliverables: [
      'Direct Slack & sprint board access with our team',
      'Plain-English trade-off calls without heavy jargon',
      'One business day response promise on active builds',
    ],
  },
  {
    id: 'ownership',
    num: '05',
    title: 'Software You Fully Own',
    metric: 'Zero Lock-In',
    headline: 'Everything stays under your name and control.',
    summary: 'No mystery servers, no locked templates, no dependency on us forever. When we wrap a phase, your team receives tidy code, readable docs, and full access credentials.',
    deliverables: [
      'Client-owned GitHub repos, Figma systems & cloud keys',
      'Clear setup guides & architecture notes',
      'Optional ongoing support whenever you need extra hands',
    ],
  },
];

const JOURNEY = [
  { year: '2022', label: 'Started as a tight full-stack engineering team.' },
  { year: '2023', label: 'Added UI/UX product design & mobile app builds.' },
  { year: '2024', label: 'Expanded into cloud migrations & custom CRM/ERP.' },
  { year: '2025', label: 'Built practical AI assistants & workflow automation.' },
  { year: '2026', label: 'Running 10 focused practices with dedicated client pods.' },
];

export default function AboutPage() {
  const [openLedger, setOpenLedger] = useState(0);
  const [selectedValueId, setSelectedValueId] = useState(VALUE_IMPACTS[0].id);
  const [liveCounts, setLiveCounts] = useState({ projects: 6, blogs: 6, testimonials: 3 });
  const pageRef = useRef(null);

  const activeValue = VALUE_IMPACTS.find((v) => v.id === selectedValueId) || VALUE_IMPACTS[0];

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API_URL}/projects`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`${API_URL}/blogs`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`${API_URL}/testimonials`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([proj, blogs, tests]) => {
      if (!active) return;
      setLiveCounts({
        projects: Array.isArray(proj) && proj.length > 0 ? proj.length : 6,
        blogs: Array.isArray(blogs) && blogs.length > 0 ? blogs.length : 6,
        testimonials: Array.isArray(tests) && tests.length > 0 ? tests.length : 3,
      });
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!pageRef.current || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const nodes = [...pageRef.current.querySelectorAll('[data-rz-reveal]')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('rz-pending');
          entry.target.classList.add('rz-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 40px 0px' });

    const viewportH = window.innerHeight || 900;
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < viewportH * 0.95) {
        node.classList.add('rz-visible');
      } else {
        node.classList.add('rz-pending');
        observer.observe(node);
      }
    });

    // Safety fallback so no section can ever stay hidden
    const fallback = window.setTimeout(() => {
      nodes.forEach((node) => {
        if (node.classList.contains('rz-pending')) {
          node.classList.remove('rz-pending');
          node.classList.add('rz-visible');
        }
      });
    }, 1400);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="rz-about" ref={pageRef}>
      {/* 1. RAZORPAY-INSPIRED BRIGHT STUDIO HERO (Sernite Obsidian Teal Palette) */}
      <section className="rz-hero" aria-labelledby="rz-about-title">
        <PageHeroBackdrop variant="about" />
        <div className="rz-hero-shape" aria-hidden="true" />
        <div className="rz-wrap rz-hero-grid" style={{ position: 'relative', zIndex: 2 }}>
          <div className="rz-hero-copy">
            <span className="rz-pill">
              <i className="rz-pill-dot" aria-hidden="true" />
              About Sernite · Est. 2022
            </span>
            <h1 id="rz-about-title">
              <span className="rz-mask"><span className="rz-mask-in" style={{ animationDelay: '0.04s' }}>A straightforward team</span></span>
              <span className="rz-mask"><span className="rz-mask-in" style={{ animationDelay: '0.14s' }}>building software you</span></span>
              <span className="rz-mask"><span className="rz-mask-in" style={{ animationDelay: '0.24s' }}>can <em>rely on.</em></span></span>
            </h1>
            <p className="rz-hero-lead">
              We design and build websites, mobile apps, cloud backends, and internal CRM/ERP tools for businesses that care about clean work, honest timelines, and full ownership.
            </p>
            <div className="rz-hero-actions">
              <Link className="rz-btn-primary" to="/services">
                <span>See what we build</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link className="rz-btn-secondary" to="/team">
                <span>Meet the people</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="rz-hero-facts">
              <span><strong>10</strong> practices under one roof</span>
              <span><strong>24h</strong> reply from an engineer</span>
            </div>
          </div>

          <div className="rz-hero-stage">
            <div className="rz-hero-frame">
              <img
                src="/media/home/about-studio-hero.jpg"
                alt="Sernite lead engineer in our studio alongside product metrics"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="rz-orbit-card rz-orbit-card-a" aria-hidden="true">
              <span className="rz-orbit-check">✓</span>
              <div>
                <strong>Sprint #14 · Delivered</strong>
                <small>All QA checks passed</small>
              </div>
            </div>

            <div className="rz-orbit-card rz-orbit-card-b" aria-hidden="true">
              <span className="rz-orbit-bars">
                <i /><i /><i /><i />
              </span>
              <div>
                <strong>98% On-Time</strong>
                <small>Weekly staging demos</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CRISP TEAL-OBSIDIAN PROOF STRIP */}
      <section className="rz-proof-bar" aria-label="Sernite quick facts">
        <div className="rz-wrap rz-proof-grid">
          <div><strong>10</strong><span>Engineering &amp; design practices</span></div>
          <div><strong>98%</strong><span>Milestones delivered on schedule</span></div>
          <div><strong>24h</strong><span>Typical architect reply time</span></div>
          <div><strong>100%</strong><span>Source code &amp; cloud ownership</span></div>
        </div>
      </section>

      {/* 3. QUIET MANIFESTO QUOTE */}
      <section className="rz-quote-band" data-rz-reveal aria-label="How we think">
        <div className="rz-wrap rz-quote-inner">
          <span className="rz-kicker">How we think about work</span>
          <blockquote>
            “Good software shouldn’t need a manual or a weekly panic call. It should load fast, keep your numbers straight, and stay easy for your team to run.”
          </blockquote>
          <p className="rz-quote-sign">— Sernite Engineering Studio · Remote-first, serving clients globally</p>
        </div>
      </section>

      {/* 4. INTERACTIVE PRINCIPLES LEDGER */}
      <section className="rz-section rz-ledger-sec" data-rz-reveal aria-labelledby="rz-ledger-title">
        <div className="rz-wrap">
          <div className="rz-sec-head">
            <span className="rz-kicker">01 · Principles</span>
            <h2 id="rz-ledger-title">A few simple rules we work by.</h2>
          </div>

          <div className="rz-ledger">
            {PRINCIPLES_LEDGER.map((row, idx) => {
              const isOpen = openLedger === idx;
              return (
                <article className={`rz-ledger-row${isOpen ? ' is-open' : ''}`} key={row.num}>
                  <button
                    type="button"
                    className="rz-ledger-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenLedger(idx)}
                  >
                    <span className="rz-ledger-num">{row.num}</span>
                    <span className="rz-ledger-title">{row.title}</span>
                    <span className="rz-ledger-kicker">{row.kicker}</span>
                    <span className="rz-ledger-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="rz-ledger-panel">
                      <p>{row.body}</p>
                      <span className="rz-ledger-note">{row.note}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ANIMATED STUDIO STORY & PHOTO MOSAIC */}
      <section className="rz-section rz-story-sec" data-rz-reveal aria-labelledby="rz-story-title">
        <div className="rz-wrap rz-story-grid">
          <div className="rz-story-copy">
            <span className="rz-kicker">02 · Inside the team</span>
            <h2 id="rz-story-title">Built small on purpose so quality never slips.</h2>
            <p>
              We have all seen what happens when a big agency wins a project and hands it off to strangers a week later. Context disappears, deadlines slip, and the client ends up paying twice.
            </p>
            <p>
              Our team works differently. Designers, backend engineers, and frontend builders sit in the same meetings with you from day one — keeping decisions fast and the codebase clean.
            </p>
            <div className="rz-story-points">
              <div><span>01</span><p><strong>Plan clearly.</strong> We write down the flows, data structure, and milestones before starting.</p></div>
              <div><span>02</span><p><strong>Show weekly progress.</strong> Real clickable staging links, never vague status slides.</p></div>
              <div><span>03</span><p><strong>Leave things tidy.</strong> Readable code, tested backups, and zero vendor lock-in.</p></div>
            </div>
          </div>

          <div className="rz-mosaic">
            <div className="rz-mosaic-glow" aria-hidden="true" />
            <figure className="rz-mosaic-img rz-mosaic-main">
              <img
                src="/media/home/home-collaboration.jpg"
                alt="Team members reviewing project plans together"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className="rz-mosaic-img rz-mosaic-sub">
              <img
                src="/media/home/home-planning.jpg"
                alt="Design and engineering specialists mapping user flows"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="rz-mosaic-badge" aria-hidden="true">
              <span className="rz-mosaic-dot" />
              <div>
                <strong>Same Slack · Senior Pod</strong>
                <small>Zero agency handoff layers</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE VALUE IMPACT SPOTLIGHT */}
      <section className="rz-section rz-impact-sec" data-rz-reveal aria-labelledby="rz-impact-title">
        <div className="rz-wrap">
          <div className="rz-sec-head rz-sec-head-split">
            <div>
              <span className="rz-kicker">03 · Value we add</span>
              <h2 id="rz-impact-title">What actually gets easier when we join your team.</h2>
            </div>
            <p>Click any point below to see the practical engineering work behind it.</p>
          </div>

          <div className="rz-impact-grid">
            <div className="rz-impact-nav" role="tablist" aria-label="Value areas">
              {VALUE_IMPACTS.map((item) => {
                const isActive = item.id === selectedValueId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`rz-impact-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => setSelectedValueId(item.id)}
                  >
                    <span className="rz-impact-num">{item.num}</span>
                    <span className="rz-impact-name">{item.title}</span>
                    <span className="rz-impact-arrow" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>

            <div className="rz-impact-stage" key={activeValue.id} role="tabpanel">
              <div className="rz-stage-top">
                <span className="rz-stage-index">VALUE {activeValue.num}</span>
                <span className="rz-stage-metric">{activeValue.metric}</span>
              </div>
              <h3>{activeValue.headline}</h3>
              <p className="rz-stage-summary">{activeValue.summary}</p>
              <div className="rz-stage-list">
                <span className="rz-stage-label">What we actually ship</span>
                <ul>
                  {activeValue.deliverables.map((d) => (
                    <li key={d}><span aria-hidden="true">✓</span>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MINIMAL TIMELINE + LIVE COUNTS */}
      <section className="rz-section rz-timeline-sec" data-rz-reveal aria-labelledby="rz-evo-title">
        <div className="rz-wrap">
          <div className="rz-timeline-head">
            <div>
              <span className="rz-kicker">04 · Timeline</span>
              <h2 id="rz-evo-title">Steady growth since 2022.</h2>
            </div>
            <div className="rz-live-pills" aria-label="Live published counts">
              <span><strong>{liveCounts.projects}</strong> Projects</span>
              <span><strong>{liveCounts.blogs}</strong> Guides</span>
              <span><strong>{liveCounts.testimonials}</strong> Client Reviews</span>
            </div>
          </div>

          <ol className="rz-journey-list">
            {JOURNEY.map((entry) => (
              <li key={entry.year}>
                <span className="rz-journey-year">{entry.year}</span>
                <p>{entry.label}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. CLEAN NEXT STEPS DIRECTORY */}
      <section className="rz-next" data-rz-reveal aria-label="Next steps">
        <div className="rz-wrap rz-next-grid">
          <div>
            <span className="rz-kicker">Next steps</span>
            <h2>Where would you like to go from here?</h2>
          </div>
          <nav className="rz-next-links" aria-label="Explore Sernite">
            <Link to="/portfolio">
              <span><strong>Browse our work</strong><small>Case studies, tech stacks &amp; real results</small></span>
              <span className="rz-next-arrow" aria-hidden="true">→</span>
            </Link>
            <Link to="/team">
              <span><strong>Meet the team</strong><small>The engineers, designers &amp; leads behind Sernite</small></span>
              <span className="rz-next-arrow" aria-hidden="true">→</span>
            </Link>
            <Link to="/quote" className="rz-next-primary">
              <span><strong>Talk through a project</strong><small>Honest feedback &amp; scope notes within 1 business day</small></span>
              <span className="rz-next-arrow" aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
