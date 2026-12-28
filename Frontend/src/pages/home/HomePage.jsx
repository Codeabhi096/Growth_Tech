// Purpose: Present Sernite's company, capabilities, live backend previews, and contact paths on the Home page.
// Key dependencies: React, React Router, apiClient, fallback data modules, HomePage.css.
// State/Auth notes: Public read-only page; fetches featured projects, testimonials, and blogs from backend API.

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../../services/apiClient';
import { endpoints } from '../../services/endpoints';
import { portfolioProjects } from '../../data/portfolioData';
import { blogPosts } from '../../data/blogData';
import './HomePage.css';

import { API_URL } from '../../config/api';

const API = API_URL;

const FALLBACK_TESTIMONIALS = [
  {
    _id: 'home-t-1',
    quote: 'Sernite turned a complex roadmap into a clear, dependable product. Their team worked as an extension of ours.',
    name: 'Maya Chen',
    role: 'COO',
    company: 'Atlas Retail Group',
  },
  {
    _id: 'home-t-2',
    quote: 'We improved delivery speed and operational visibility within the first quarter.',
    name: 'Daniel Okafor',
    role: 'Operations Director',
    company: 'Pulse Systems',
  },
];

function HeroMedia({ reducedMotion, isCompactViewport }) {
  const poster = '/media/home/home-collaboration.jpg';

  return (
    <div className="home-hero-media" aria-hidden="true">
      {reducedMotion || isCompactViewport ? (
        <img src={poster} alt="" fetchPriority="high" decoding="async" />
      ) : (
        <video autoPlay muted loop playsInline preload="none" poster={poster} tabIndex="-1">
          <source src="/media/home/home-collaboration-loop.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export default function HomePage() {
  const [content, setContent] = useState(null);
  const [featuredProjects, setFeaturedProjects] = useState(() => portfolioProjects.slice(0, 3));
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [latestBlogs, setLatestBlogs] = useState(() => blogPosts.slice(0, 3));
  const [error, setError] = useState('');
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isCompactViewport, setIsCompactViewport] = useState(() => window.matchMedia('(max-width: 768px)').matches);
  const pageRef = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewport = window.matchMedia('(max-width: 768px)');
    const updatePreference = (event) => setReducedMotion(event.matches);
    const updateViewport = (event) => setIsCompactViewport(event.matches);
    if (preference.addEventListener) preference.addEventListener('change', updatePreference);
    else preference.addListener(updatePreference);
    if (viewport.addEventListener) viewport.addEventListener('change', updateViewport);
    else viewport.addListener(updateViewport);
    return () => {
      if (preference.removeEventListener) preference.removeEventListener('change', updatePreference);
      else preference.removeListener(updatePreference);
      if (viewport.removeEventListener) viewport.removeEventListener('change', updateViewport);
      else viewport.removeListener(updateViewport);
    };
  }, []);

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

  return (
    <main className="home-page" ref={pageRef}>
      <section className="home-hero" aria-labelledby="home-title">
        <HeroMedia reducedMotion={reducedMotion} isCompactViewport={isCompactViewport} />
        <div className="home-hero-copy">
          <p className="home-kicker"><span>Technology services</span><span>People first. Practical by design.</span></p>
          <h1 id="home-title">Make digital work feel <em>simple.</em></h1>
          <p className="home-lede">Sernite helps businesses make everyday work easier with clear, useful websites, apps and software—planned around people, not jargon.</p>
          <div className="home-actions">
            <Link className="home-button" to="/contact">Tell us what you need <span aria-hidden="true">↗</span></Link>
            <a className="home-text-link home-text-link-light" href="#home-approach">See how we can help <span aria-hidden="true">↓</span></a>
          </div>
          <div className="home-hero-promises" aria-label="How Sernite works">
            <span>We listen</span><span>We make a clear plan</span><span>We build together</span>
          </div>
        </div>
        <div className="home-hero-foot"><span>Good technology should feel useful to everyone.</span><span>Strategy · design · engineering</span></div>
      </section>

      <section className="home-trust-strip" aria-label="What to expect from Sernite">
        <div><span className="home-strip-mark">01</span><p>Start with your goals<br /><strong>not a technology pitch</strong></p></div>
        <div><span className="home-strip-mark">02</span><p>Make it easy to use<br /><strong>for the people who matter</strong></p></div>
        <div><span className="home-strip-mark">03</span><p>Build for everyday life<br /><strong>with room to grow</strong></p></div>
      </section>

      <section className="home-intro home-section" id="home-approach" data-home-reveal>
        <div className="home-intro-copy">
          <div className="home-section-label"><span>Who we are</span></div>
          <h2>A technology partner for work that matters.</h2>
          <p>We bring planning, design and software development together so a good idea can become something people can actually use. From the first conversation through launch and what comes next, we keep the work understandable and the decisions shared.</p>
          <Link className="home-text-link" to="/about">Meet Sernite <span aria-hidden="true">→</span></Link>
        </div>
        <figure className="home-intro-photo">
          <img src="/media/home/home-office-team.jpg" alt="Colleagues reviewing a project together around a laptop." loading="lazy" decoding="async" />
          <figcaption>Useful products begin with a clear understanding of the people who will use them.</figcaption>
        </figure>
      </section>

      <section className="home-services home-section" id="services" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>What we do</span></div><h2>Digital services, explained simply.</h2></div>
          <p>Start with one project or a bigger business need. We can help you choose the right next step without expecting you to speak in technical terms.</p>
        </div>
        <div className="home-service-grid">
          {content.services.map((service, index) => (
            <Link className="home-service-row" to={service.path} key={service.path}>
              <span className="home-service-mark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <span className="home-row-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <div className="home-service-foot"><span>Not sure where to start? We can help you work it out.</span><Link className="home-text-link" to="/services">See all services <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-industries home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Industries</span></div><h2>Different sectors.<br />Distinct needs.</h2></div>
          <p>Every sector has its own expectations. We shape digital products around the people, regulations and day-to-day operations that define the work.</p>
        </div>
        <div className="home-industry-grid">
          {content.industries.map((industry, index) => (
            <Link className="home-industry-card" to="/industries" key={industry.name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{industry.name}</h3>
              <p>{industry.summary}</p>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-work home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Ways we can help</span></div><h2>Digital solutions for everyday challenges.</h2></div>
          <p>Good technology makes important tasks easier to understand, complete and improve. These are common areas where thoughtful digital work can help.</p>
        </div>
        <div className="home-solution-grid">
          {content.solutions.map((solution) => (
            <article className="home-solution-card" key={solution.title}>
              <div className="home-solution-image">
                <img src={solution.image} alt={solution.alt} loading="lazy" decoding="async" />
              </div>
              <div className="home-solution-copy">
                <p>{solution.category}</p><h3>{solution.title}</h3><span>{solution.summary}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-process home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>How we work</span></div><h2>A clear path from idea to everyday use.</h2></div>
          <p>You stay part of the conversation as the work takes shape, gets built and improves over time.</p>
        </div>
        <div className="home-process-list">
          {content.deliveryStages.map((stage) => (
            <article className="home-process-row" key={stage.number}>
              <span>{stage.number}</span><div><h3>{stage.title}</h3><p>{stage.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-technology home-section" id="technology" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Technology</span></div><h2>Choose tools for a reason.</h2></div>
          <p>Technology supports the work; it should never make the work harder to explain. The right choices depend on your goals and how your team operates.</p>
        </div>
        <div className="home-technology-layout">
          <div className="home-tech-content">
            <p className="home-tech-intro">Our core stack spans web experiences, application services and data. We choose the right combination for the product, its users and the team that will maintain it.</p>
            <div className="home-tech-tools">
              {content.technologies.map((tool) => (
                <article className="home-tech-tool" key={tool.name}>
                  <span className="home-tech-mark" aria-hidden="true"><img src={tool.icon} alt="" loading="lazy" decoding="async" /></span>
                  <div><h3>{tool.name}</h3><p>{tool.role}</p></div>
                </article>
              ))}
            </div>
            <p className="home-tech-note">Clear architecture, accessible interfaces and dependable delivery matter more than any single tool.</p>
          </div>
          <figure className="home-technology-photo">
            <img src="/media/home/home-office-culture.jpg" alt="Colleagues discussing plans around a laptop." loading="lazy" decoding="async" />
            <figcaption>Useful technology begins with people and the work they do.</figcaption>
          </figure>
        </div>
      </section>

      <section className="home-principles home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Our point of view</span></div><h2>Good digital products start with better questions.</h2></div>
          <p>Before deciding what to build, get clear on the people, purpose and practical realities behind it.</p>
        </div>
        <div className="home-principle-grid">
          {content.workingPrinciples.map((principle, index) => (
            <article className="home-principle-card" key={principle.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-outcomes home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Designed for real work</span></div><h2>Make a difference in the everyday.</h2></div>
          <p>Useful digital products help people get things done, give teams a clearer view of their work and adapt as needs change.</p>
        </div>
        <div className="home-outcome-grid">
          {content.outcomes.map((outcome) => (
            <article className="home-outcome-card" key={outcome.mark}>
              <span>{outcome.mark}</span><h3>{outcome.title}</h3><p>{outcome.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-featured-projects home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Featured work</span></div><h2>Selected projects &amp; portfolio previews.</h2></div>
          <p>Explore how Sernite plans, designs, and builds full-stack platforms for growing organizations.</p>
        </div>
        <div className="home-preview-grid">
          {featuredProjects.map((project, index) => (
            <Link className="home-preview-card" to={`/projects/${project.slug}`} key={project._id || project.slug}>
              <div className="home-preview-meta">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <small>{project.category}</small>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span className="home-preview-link">View project <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <div className="home-service-foot"><span>Want to see more client engagements?</span><Link className="home-text-link" to="/portfolio">Explore full portfolio <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-testimonials-preview home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Client testimonials</span></div><h2>Trusted by teams we build with.</h2></div>
          <p>Feedback from product, operations, and engineering leaders partnering with Sernite.</p>
        </div>
        <div className="home-preview-grid">
          {testimonials.map((item, idx) => (
            <article className="home-testimonial-card" key={item._id || idx}>
              <span className="home-quote-mark" aria-hidden="true">“</span>
              <p>{item.quote}</p>
              <footer>
                <strong>{item.name}</strong>
                <span>{[item.role, item.company].filter(Boolean).join(' · ')}</span>
              </footer>
            </article>
          ))}
        </div>
        <div className="home-service-foot"><span>Read more client perspectives.</span><Link className="home-text-link" to="/testimonials">View all testimonials <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-blogs-preview home-section" data-home-reveal>
        <div className="home-section-heading">
          <div><div className="home-section-label"><span>Latest insights</span></div><h2>Recent articles from our team.</h2></div>
          <p>Practical perspectives on software architecture, cloud infrastructure, AI, and product design.</p>
        </div>
        <div className="home-preview-grid">
          {latestBlogs.map((post) => (
            <Link className="home-preview-card" to={`/blog/${post.slug}`} key={post._id || post.slug}>
              <div className="home-preview-meta">
                <small>{post.category || 'Insights'}</small>
                <small>{post.author || 'Sernite Team'}</small>
              </div>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              <span className="home-preview-link">Read article <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <div className="home-service-foot"><span>Explore all published articles.</span><Link className="home-text-link" to="/blog">Visit insights blog <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-contact" data-home-reveal>
        <div className="home-section-label"><span>Start a conversation</span></div>
        <div className="home-contact-content"><h2>Tell us what you want to make easier.</h2><p>You do not need a technical brief. Tell us what is getting in the way, and we can figure out a sensible next step together.</p><Link className="home-button home-button-light" to="/contact">Talk to Sernite <span aria-hidden="true">↗</span></Link></div>
        <span className="home-contact-mark" aria-hidden="true">Sernite · Technology Services</span>
      </section>
    </main>
  );
}
