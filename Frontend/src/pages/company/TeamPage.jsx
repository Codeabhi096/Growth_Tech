// Purpose: Render Page 19 (Our Team) introducing Sernite's multidisciplinary leadership and
// engineering/design specialists, expertise areas, and collaboration culture.
// Key dependencies: React, React Router, TeamPage.css.
// State/Auth notes: Public static company page; no authentication required.

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './TeamPage.css';

const TEAM_DEPARTMENTS = ['All', 'Leadership', 'Engineering', 'Design', 'Cloud & Delivery'];

const TEAM_MEMBERS = [
  {
    name: 'Aarav Kapoor',
    initials: 'AK',
    role: 'Managing Director',
    department: 'Leadership',
    location: 'Remote · Global',
    bio: 'Leads client partnerships, product strategy, and long-term delivery governance across enterprise and startup engagements.',
    expertise: ['Product Strategy', 'Enterprise Delivery', 'Solution Scoping'],
  },
  {
    name: 'Mira Singh',
    initials: 'MS',
    role: 'Director of Delivery',
    department: 'Cloud & Delivery',
    location: 'Hybrid',
    bio: 'Oversees sprint predictability, cross-functional coordination, and quality assurance from discovery through launch.',
    expertise: ['Agile Delivery', 'Risk Management', 'Stakeholder Alignment'],
  },
  {
    name: 'David Okoro',
    initials: 'DO',
    role: 'Principal Full-Stack Engineer',
    department: 'Engineering',
    location: 'Remote',
    bio: 'Architects scalable React, Node.js, and MongoDB platforms with a focus on security, API clarity, and maintainability.',
    expertise: ['React & Node.js', 'MongoDB Architecture', 'API Security'],
  },
  {
    name: 'Elena Lin',
    initials: 'EL',
    role: 'Head of Product Design',
    department: 'Design',
    location: 'Hybrid',
    bio: 'Shapes accessible design systems, user research workflows, and clear interfaces for complex operational software.',
    expertise: ['Design Systems', 'WCAG Accessibility', 'UX Research'],
  },
  {
    name: 'Rohan Mehta',
    initials: 'RM',
    role: 'Cloud & DevOps Lead',
    department: 'Cloud & Delivery',
    location: 'Remote',
    bio: 'Designs containerized cloud infrastructure, automated CI/CD pipelines, and observability guardrails for high-uptime systems.',
    expertise: ['AWS & Docker', 'CI/CD Automation', 'Observability'],
  },
  {
    name: 'Nadia Alvarez',
    initials: 'NA',
    role: 'Senior Mobile & Frontend Engineer',
    department: 'Engineering',
    location: 'Remote',
    bio: 'Builds responsive web applications and cross-platform Android/iOS experiences tuned for speed and everyday usability.',
    expertise: ['React Native', 'iOS & Android', 'Performance'],
  },
];

const CULTURE_PILLARS = [
  {
    code: '01',
    title: 'One Accountable Team',
    text: 'Strategists, designers, and engineers collaborate directly—no handoff silos between planning and code.',
  },
  {
    code: '02',
    title: 'Plain-Language Clarity',
    text: 'We explain architectural trade-offs and timelines honestly so clients can make confident decisions.',
  },
  {
    code: '03',
    title: 'Sustainable Craft',
    text: 'Clean, modular codebases, accessible UI, and thorough documentation ensure your team can own what we build.',
  },
];

export default function TeamPage() {
  const [department, setDepartment] = useState('All');

  const filteredMembers = useMemo(() => {
    if (department === 'All') return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.department === department);
  }, [department]);

  return (
    <main className="team-page">
      <section className="tm-hero">
        <PageHeroBackdrop variant="team" />
        <div className="tm-hero-inner">
          <div>
            <span className="tm-eyebrow tm-eyebrow-light">Our Team</span>
            <h1>
              Senior builders, <em>shared</em> ownership.
            </h1>
            <p className="tm-lede">
              Meet the engineers, designers, and delivery leads behind Sernite—working as one multidisciplinary unit to turn complex goals into dependable software.
            </p>
            <div className="tm-hero-actions">
              <Link className="tm-btn-light" to="/careers">
                Join our team ↗
              </Link>
              <Link className="tm-btn-ghost" to="/contact">
                Talk with us
              </Link>
            </div>
          </div>

          <AnimatedPageVisual
            src="/media/pages/team-hero.jpg"
            alt="Sernite senior engineers and designers collaborating over laptops and UI wireframes"
            variant="dark"
            topCard={{ icon: '✓', title: 'Senior Builders', subtitle: 'Zero junior handoffs', pulse: true }}
            bottomCard={{ icon: 'bars', title: '1 Accountable Team', subtitle: 'Remote-first · Global' }}
          />
        </div>
      </section>

      <section className="tm-section">
        <div className="tm-head">
          <div>
            <span className="tm-eyebrow">People &amp; Expertise</span>
            <h2>Who builds your product</h2>
          </div>

          <div className="tm-filters" role="tablist" aria-label="Filter team by department">
            {TEAM_DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={department === dept}
                className={`tm-filter-pill${department === dept ? ' is-active' : ''}`}
                onClick={() => setDepartment(dept)}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="tm-grid">
          {filteredMembers.map((member, index) => (
            <article className="tm-card" key={member.name}>
              <div className={`tm-avatar tm-tone-${index % 4}`}>
                <span>{member.initials}</span>
                <small>{member.department}</small>
              </div>
              <div className="tm-card-body">
                <div className="tm-card-meta">
                  <span>{member.role}</span>
                  <small>{member.location}</small>
                </div>
                <h3>{member.name}</h3>
                <p>{member.bio}</p>
                <div className="tm-tags">
                  {member.expertise.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tm-section tm-culture">
        <div className="tm-culture-head">
          <span className="tm-eyebrow tm-eyebrow-light">How We Work Together</span>
          <h2>Culture built on clarity and accountability.</h2>
        </div>

        <div className="tm-culture-grid">
          {CULTURE_PILLARS.map((item) => (
            <article className="tm-culture-card" key={item.code}>
              <span>{item.code}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tm-cta">
        <div className="tm-cta-inner">
          <div>
            <span className="tm-eyebrow tm-eyebrow-light">Work With Us</span>
            <h2>Want to build with Sernite or join our team?</h2>
            <p>Explore open roles or start a conversation about your next digital initiative.</p>
          </div>
          <div className="tm-cta-actions">
            <Link className="tm-btn-light" to="/careers">
              View open roles ↗
            </Link>
            <Link className="tm-btn-ghost" to="/quote">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
