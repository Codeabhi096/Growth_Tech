// Purpose: Present Sernite's company, capabilities and contact paths on the Home page.
// Key dependencies: React, React Router, the Phase 1 local apiClient, HomePage.css.
// State/Auth notes: Public read-only local content; no backend calls or authentication.

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../../services/apiClient';
import { endpoints } from '../../services/endpoints';
import './HomePage.css';

function ContentNotice({ children }) {
  return <div className="home-content-notice" role="note">{children}</div>;
}

function SystemMap() {
  return (
    <div className="home-hero-visual" role="img" aria-label="Animated conceptual illustration of connected product, application, and data layers.">
      <div className="home-visual-top">
        <span>CONNECTED SYSTEMS</span>
        <span className="home-visual-status"><i aria-hidden="true" /> MOTION STUDY</span>
      </div>
      <div className="home-system-map">
        <svg className="home-map-lines" viewBox="0 0 640 360" aria-hidden="true" focusable="false">
          <path d="M170 100 C235 100 220 180 282 180" />
          <path d="M170 260 C235 260 220 180 282 180" />
          <path d="M358 180 C420 180 405 100 470 100" />
          <path d="M358 180 C420 180 405 260 470 260" />
          <circle className="home-map-packet home-map-packet-a" r="5">
            <animateMotion dur="5s" repeatCount="indefinite" path="M170 100 C235 100 220 180 282 180" />
          </circle>
          <circle className="home-map-packet home-map-packet-b" r="5">
            <animateMotion dur="5.8s" repeatCount="indefinite" path="M358 180 C420 180 405 260 470 260" />
          </circle>
        </svg>
        <div className="home-map-node home-map-customer">
          <span className="home-node-mark">01</span><strong>Experience</strong><small>Web · mobile</small>
        </div>
        <div className="home-map-node home-map-product">
          <span className="home-node-mark">S /</span><strong>Product</strong><small>Purposeful software</small>
        </div>
        <div className="home-map-node home-map-services">
          <span className="home-node-mark">02</span><strong>Application</strong><small>Rules · services</small>
        </div>
        <div className="home-map-node home-map-data">
          <span className="home-node-mark">03</span><strong>Information</strong><small>Data · insight</small>
        </div>
      </div>
      <div className="home-visual-caption">
        <span>Illustrative system map</span>
        <span>Not a live client system</span>
      </div>
    </div>
  );
}

function StackIllustration({ reducedMotion }) {
  return (
    <div className="home-stack-visual" role="img" aria-label="Illustrative technology stack layered over licensed stock coding footage.">
      {reducedMotion ? (
        <img className="home-stack-poster" src="/media/technology/technology-loop-poster.jpg" alt="" />
      ) : (
        <video
          className="home-stack-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/media/technology/technology-loop-poster.jpg"
          tabIndex="-1"
          aria-hidden="true"
        >
          <source src="/media/technology/technology-loop.mp4" type="video/mp4" />
        </video>
      )}
      <div className="home-stack-visual-header"><span>STACK / LAYERS</span><span>01—03</span></div>
      <svg viewBox="0 0 440 330" aria-hidden="true" focusable="false">
        <path className="home-stack-route" d="M100 78 H216 V165 H332 M100 165 H216 M100 252 H216 V165" />
        <circle className="home-stack-signal" r="5">
          <animateMotion dur="4.6s" repeatCount="indefinite" path="M100 78 H216 V165 H332" />
        </circle>
        <circle className="home-stack-signal home-stack-signal-secondary" r="4">
          <animateMotion dur="5.2s" repeatCount="indefinite" path="M100 252 H216 V165 H332" />
        </circle>
        <circle className="home-stack-anchor" cx="100" cy="78" r="8" />
        <circle className="home-stack-anchor" cx="100" cy="165" r="8" />
        <circle className="home-stack-anchor" cx="100" cy="252" r="8" />
        <circle className="home-stack-anchor home-stack-anchor-end" cx="332" cy="165" r="10" />
      </svg>
      <div className="home-stack-label home-stack-label-one"><span>01</span><strong>Interface</strong></div>
      <div className="home-stack-label home-stack-label-two"><span>02</span><strong>Application</strong></div>
      <div className="home-stack-label home-stack-label-three"><span>03</span><strong>Data</strong></div>
      <div className="home-stack-core"><span>PRODUCT</span><strong>Connected<br />by design</strong></div>
      <p>Conceptual stack · stock footage background · not a live system</p>
    </div>
  );
}

export default function HomePage() {
  const [content, setContent] = useState(null);
  const [error, setError] = useState('');
  const [activeTechnology, setActiveTechnology] = useState('experience');
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pageRef = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => setReducedMotion(event.matches);
    if (preference.addEventListener) preference.addEventListener('change', updatePreference);
    else preference.addListener(updatePreference);
    return () => {
      if (preference.removeEventListener) preference.removeEventListener('change', updatePreference);
      else preference.removeListener(updatePreference);
    };
  }, []);

  useEffect(() => {
    let active = true;
    apiClient.get(endpoints.homePage)
      .then((data) => { if (active) setContent(data); })
      .catch((cause) => { if (active) setError(cause.message); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!content || !pageRef.current || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const sections = [...pageRef.current.querySelectorAll('[data-home-reveal]')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('home-reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach((section) => {
      section.classList.add('home-reveal-pending');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [content]);

  if (error) {
    return <main className="home-page"><p className="home-load-error" role="alert">Home content could not be loaded: {error}</p></main>;
  }
  if (!content) {
    return <main className="home-page"><p className="home-loading" role="status">Loading Sernite overview…</p></main>;
  }

  const selectedTechnology = content.technologyGroups.find((group) => group.id === activeTechnology) || content.technologyGroups[0];

  return (
    <main className="home-page" ref={pageRef}>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="home-kicker"><span>Technology services</span><span>01 / 30</span></p>
          <h1>Make the next<br />move <em>work.</em></h1>
          <p className="home-lede">Sernite helps organizations turn business priorities into useful digital products—through clear strategy, considered design and dependable engineering.</p>
          <div className="home-actions">
            <Link className="home-button" to="/quote">Discuss a project <span aria-hidden="true">↗</span></Link>
            <Link className="home-text-link" to="/services">Explore capabilities <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <SystemMap />
        <div className="home-hero-foot"><span>Clear thinking. Useful technology.</span><a href="#home-approach">Scroll to explore ↓</a></div>
      </section>

      <section className="home-trust-strip" aria-label="Sernite working principles">
        <div><span className="home-strip-mark">01</span><p>Business context<br /><strong>before technology</strong></p></div>
        <div><span className="home-strip-mark">02</span><p>People-first<br /><strong>product experiences</strong></p></div>
        <div><span className="home-strip-mark">03</span><p>Built for change<br /><strong>and long-term use</strong></p></div>
      </section>

      <section className="home-intro home-section" id="home-approach" data-home-reveal>
        <div className="home-section-label"><span>01</span><span>Our approach</span></div>
        <div className="home-intro-copy">
          <h2>Technology should make work better—not just look different.</h2>
          <p>We bring product thinking, design and engineering together to solve practical business challenges. The work starts with context, stays collaborative and is shaped for the people who will use and maintain it.</p>
          <Link className="home-text-link" to="/about">Get to know Sernite <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-services home-section" id="services" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>02</span><span>Capabilities</span></div><h2>One team for the work ahead.</h2></div>
          <p>Bring one challenge or a broader roadmap. Specialist capabilities can work independently or combine into one coordinated delivery team.</p>
        </div>
        <div className="home-service-list">
          {content.services.map((service, index) => (
            <Link className="home-service-row" to={service.path} key={service.path}>
              <span className="home-row-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="home-service-mark" aria-hidden="true">{service.mark}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <span className="home-row-arrow" aria-label={`Explore ${service.title}`}>↗</span>
            </Link>
          ))}
        </div>
        <div className="home-service-foot"><span>Explore the full service directory</span><Link className="home-text-link" to="/services">All services <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-principles home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>03</span><span>Why Sernite</span></div><h2>Thoughtful delivery.<br />Practical outcomes.</h2></div>
          <p>Good partnerships make the hard decisions clearer and the finished system easier to carry forward.</p>
        </div>
        <div className="home-principle-list">
          {content.principles.map((principle) => (
            <article className="home-principle-row" key={principle.number}>
              <span>{principle.number}</span><h3>{principle.title}</h3><p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-outcomes home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>04</span><span>What better looks like</span></div><h2>Progress you can recognize.</h2></div>
          <p>Every engagement should have a useful reason to exist. These are outcome areas to define together—not promised metrics.</p>
        </div>
        <div className="home-outcome-grid">
          {content.outcomes.map((outcome) => (
            <article className="home-outcome-card" key={outcome.mark}>
              <span>{outcome.mark}</span><h3>{outcome.title}</h3><p>{outcome.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-technology home-section" id="technology" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>05</span><span>Technology practice</span></div><h2>The right tools, clearly connected.</h2></div>
          <p>Explore the core technologies named in the project brief. The final stack should follow product context, team needs and operating constraints.</p>
        </div>
        <div className="home-technology-frame">
          <div className="home-tech-frame-head"><span>CORE STACK / OVERVIEW</span><span>TOOLS SERVE THE PRODUCT</span></div>
          <div className="home-tech-layout">
            <div className="home-tech-content">
              <div className="home-tech-tabs" role="group" aria-label="Technology stack categories">
                {content.technologyGroups.map((group) => (
                  <button
                    type="button"
                    key={group.id}
                    className={group.id === activeTechnology ? 'home-tech-tab active' : 'home-tech-tab'}
                    aria-pressed={group.id === activeTechnology}
                    onClick={() => setActiveTechnology(group.id)}
                  >{group.label}</button>
                ))}
              </div>
              <div className="home-tech-selection" aria-live="polite">
                <p className="home-tech-overline">SELECTED LAYER / {selectedTechnology.label.toUpperCase()}</p>
                <h3>{selectedTechnology.heading}</h3>
                <p>{selectedTechnology.description}</p>
                <div className="home-tech-tools">
                  {selectedTechnology.tools.map((tool) => (
                    <article className="home-tech-tool" key={tool.name}>
                      <span className="home-tech-mark" aria-hidden="true"><img src={tool.icon} alt="" loading="lazy" decoding="async" /></span>
                      <div><h4>{tool.name}</h4><p>{tool.role}</p></div>
                      <span className="home-tech-plus" aria-hidden="true">+</span>
                    </article>
                  ))}
                </div>
              </div>
              <p className="home-tech-note">Technology marks are typographic labels, not official vendor logos.</p>
            </div>
            <StackIllustration reducedMotion={reducedMotion} />
          </div>
        </div>
      </section>

      <section className="home-process home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>06</span><span>How work moves</span></div><h2>From open questions to steady progress.</h2></div>
          <p>A visible, collaborative delivery rhythm keeps decisions close to the people and outcomes they affect.</p>
        </div>
        <div className="home-process-list">
          {content.deliveryStages.map((stage) => (
            <article className="home-process-row" key={stage.number}>
              <span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-work home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>07</span><span>Selected work</span></div><h2>Evidence matters.</h2></div>
          <Link className="home-text-link" to="/portfolio">Visit the portfolio <span aria-hidden="true">→</span></Link>
        </div>
        {content.projects.length ? (
          <div className="home-feature-list">
            {content.projects.slice(0, 3).map((project) => (
              <Link className="home-feature-row" to={`/projects/${project.slug}`} key={project.slug}>
                <span>{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        ) : (
          <ContentNotice>Approved project stories and visuals have not been supplied yet. Add verified case studies before presenting this section as client work.</ContentNotice>
        )}
      </section>

      <section className="home-industries home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>08</span><span>Industry contexts</span></div><h2>Different sectors.<br />Shared need for clarity.</h2></div>
          <p>These are potential contexts for Sernite’s technology services—not a claim of prior client work in each sector.</p>
        </div>
        <div className="home-industry-list">
          {content.industries.map((industry, index) => (
            <Link to="/industries" key={industry}><span>{String(index + 1).padStart(2, '0')}</span>{industry}<b aria-hidden="true">↗</b></Link>
          ))}
        </div>
      </section>

      <section className="home-editorial home-section" data-home-reveal>
        <div className="home-editorial-panel">
          <div className="home-section-label"><span>09</span><span>Client perspectives</span></div>
          <h2>Trust is earned in the work.</h2>
          {content.testimonials.length ? (
            content.testimonials.slice(0, 2).map((item) => <blockquote key={item.id}><p>“{item.quote}”</p><footer>{item.name}{item.role ? ` · ${item.role}` : ''}</footer></blockquote>)
          ) : (
            <ContentNotice>No approved client quotes are available for publication yet.</ContentNotice>
          )}
          <Link className="home-text-link" to="/testimonials">Client perspectives <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-editorial-panel home-insights-panel">
          <div className="home-section-label"><span>10</span><span>Insights</span></div>
          <h2>Ideas worth putting to work.</h2>
          {content.articles.length ? (
            content.articles.slice(0, 3).map((article) => <Link className="home-article-row" to={`/blog/${article.slug}`} key={article.slug}><span>{article.category}</span><strong>{article.title}</strong><b aria-hidden="true">↗</b></Link>)
          ) : (
            <ContentNotice>Approved published articles have not been supplied yet. The insights feed will appear here when available.</ContentNotice>
          )}
          <Link className="home-text-link" to="/blog">Browse insights <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-contact" data-home-reveal>
        <div className="home-section-label"><span>11</span><span>Start a conversation</span></div>
        <div className="home-contact-content"><h2>Have a complex problem<br />worth making simpler?</h2><p>Share the outcome you’re working toward. We’ll start with the context, not a sales script.</p><Link className="home-button home-button-light" to="/contact">Talk to Sernite <span aria-hidden="true">↗</span></Link></div>
        <span className="home-contact-mark" aria-hidden="true">S / 30</span>
      </section>
    </main>
  );
}
