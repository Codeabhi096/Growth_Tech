// Purpose: Root React component defining all 30+ frontend routes, scroll-to-top behavior, shared Header/Footer layout, and the inline ServiceDetail page for Pages 6–15.
// Key dependencies: react-router-dom, Header.jsx, Footer.css, and all page/feature components under src/pages/ and src/features/.
// Affects: Controls navigation and which page renders for every URL in the Sernite website (loaded by src/main.jsx).

import React, { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import HomePage from './pages/home/HomePage';
import AboutPage from './pages/company/AboutPage';
import ServicesPage from './pages/services/ServicesPage';
import ServiceDetailPage from './pages/services/ServiceDetailPage';
import IndustriesPage from './pages/industries/IndustriesPage';
import Header from './components/layout/Header';
import SignInPage from './features/auth/SignInPage';
import RegisterPage from './features/auth/RegisterPage';
import ForgotPasswordPage from './features/auth/ForgotPasswordPage';
import ResetPasswordPage from './features/auth/ResetPasswordPage';
import QuotePage from './features/quote/QuotePage';
import ContactPage from './features/inquiries/ContactPage';
import PortfolioPage from './features/portfolio/PortfolioPage';
import ProjectsPage from './features/portfolio/ProjectsPage';
import ProjectDetailPage from './features/portfolio/ProjectDetailPage';
import CaseStudiesPage from './features/portfolio/CaseStudiesPage';
import CareersPage from './features/careers/CareersPage';
import BlogListingPage from './features/blog/BlogListingPage';
import BlogDetailPage from './features/blog/BlogDetailPage';
import TeamPage from './pages/company/TeamPage';
import TestimonialsPage from './features/testimonials/TestimonialsPage';
import FaqPage from './pages/faq/FaqPage';
import UserDashboardPage from './features/dashboard/UserDashboardPage';
import AdminDashboardPage from './features/admin/AdminDashboardPage';
import ManageInquiriesPage from './features/admin/ManageInquiriesPage';
import CookieConsentBanner from './components/ui/CookieConsentBanner';
import GlobalScrollMotion from './components/ui/GlobalScrollMotion';
import './Footer.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('sernite_token');
const getSession = () => { try { return JSON.parse(localStorage.getItem('sernite_user')); } catch { return null; } };
async function api(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers };
  const response = await fetch(`${API}${path}`, { ...options, headers });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

const services = [
  ['Web Development', 'web-development', 'Fast, accessible websites and modern web applications.', '01'],
  ['Software Development', 'software-development', 'Custom systems built around your operating needs.', '02'],
  ['Mobile Apps', 'mobile-app-development', 'Engaging products for Android, iOS and cross-platform.', '03'],
  ['Cloud Computing', 'cloud-computing', 'Secure infrastructure, migration and managed scalability.', '04'],
  ['AI & Machine Learning', 'ai-machine-learning', 'Automation and intelligence grounded in useful data.', '05'],
  ['UI/UX Design', 'ui-ux-design', 'Research-led interfaces that make complex work simple.', '06'],
  ['E-commerce', 'e-commerce-development', 'Conversion-focused stores integrated for growth.', '07'],
  ['CRM & ERP', 'crm-erp-development', 'Connected operations and tailored business workflows.', '08']
];

const footerLinkGroups = [
  {
    title: 'Services',
    links: [
      ['Web development', '/web-development'],
      ['Software development', '/software-development'],
      ['Mobile app development', '/mobile-app-development'],
      ['Android app development', '/android-app-development'],
      ['iOS app development', '/ios-app-development'],
      ['Cloud computing', '/cloud-computing'],
      ['AI & machine learning', '/ai-machine-learning'],
      ['UI/UX design', '/ui-ux-design'],
      ['E-commerce development', '/e-commerce-development'],
      ['CRM & ERP systems', '/crm-erp-development']
    ]
  },
  {
    title: 'Industries',
    links: [
      ['Financial services', '/industries'],
      ['Healthcare', '/industries'],
      ['Retail & commerce', '/industries'],
      ['Manufacturing', '/industries'],
      ['Education', '/industries'],
      ['Professional services', '/industries']
    ]
  },
  {
    title: 'Work & resources',
    links: [
      ['Portfolio', '/portfolio'],
      ['Case studies', '/case-studies'],
      ['Projects', '/projects'],
      ['Insights & blog', '/blog'],
      ['Testimonials', '/testimonials'],
      ['Frequently asked questions', '/faq']
    ]
  }
];

function FooterLinkGroup({ title, links }) {
  return <section className="site-footer-group" aria-labelledby={`footer-${title.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
    <h2 id={`footer-${title.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{title}</h2>
    <ul>{links.map(([label, path]) => <li key={`${label}-${path}`}><Link to={path}>{label}</Link></li>)}</ul>
  </section>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="site-footer-main">
      <section className="site-footer-brand" aria-labelledby="footer-brand-title">
        <Link className="brand brand-light" to="/" aria-label="Sernite home"><span>S</span>SERNITE</Link>
        <h2 id="footer-brand-title">Technology that makes everyday work easier.</h2>
        <p>We help organizations plan and build useful websites, apps and software around the people who use them.</p>
        <Link className="site-footer-cta" to="/quote">Tell us about your project <span aria-hidden="true">↗</span></Link>
      </section>

      {footerLinkGroups.map((group) => <FooterLinkGroup key={group.title} {...group} />)}

      <section className="site-footer-group" aria-labelledby="footer-company">
        <h2 id="footer-company">Company</h2>
        <ul>
          <li><Link to="/about">About Sernite</Link></li>
          <li><Link to="/team">Our team</Link></li>
          <li><Link to="/careers">Careers</Link></li>
          <li><Link to="/contact">Contact us</Link></li>
          <li><Link to="/quote">Request a quote</Link></li>
          <li><Link to="/login">Sign in</Link></li>
        </ul>
        <div className="site-footer-connect">
          <h3>Talk to Sernite</h3>
          <p>Tell us what you want to improve. We’ll help you think through a practical next step.</p>
          <Link className="site-footer-contact-link" to="/contact">Contact Sernite <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
    <div className="site-footer-bottom">
      <span>© {new Date().getFullYear()} Sernite Technology Services</span>
      <nav aria-label="Footer navigation"><Link to="/faq">FAQs</Link><Link to="/contact">Contact</Link><Link to="/login">Sign in</Link><button type="button" onClick={() => window.dispatchEvent(new Event('sernite:open-cookies'))} style={{ background: 'none', border: 0, padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer' }}>Cookies</button></nav>
    </div>
  </footer>;
}

function PageShell({ eyebrow, title, intro, children, dark = false }) {
  return <main>
    <section className={dark ? 'page-hero dark' : 'page-hero'}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>{intro && <p>{intro}</p>}
    </section>
    {children}
  </main>;
}

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

function About() {
  return <PageShell eyebrow="Who we are" title="Technology with purpose." intro="Sernite combines technical depth, strategic clarity and practical delivery for organizations that need to move forward.">
    <section className="section prose-grid"><div><span className="eyebrow">Our mission</span><h2>Make complex technology useful.</h2></div><div><p>We help leaders turn ambitious ideas into secure, usable digital products. Every engagement starts with a clear business outcome and ends with a solution our clients can own and grow.</p><p>Our approach brings product, design and engineering into one accountable team.</p></div></section>
    <section className="section values"><div><span>01</span><h3>Clarity</h3><p>Direct communication and decisions grounded in evidence.</p></div><div><span>02</span><h3>Craft</h3><p>Durable work that balances polish, performance and maintainability.</p></div><div><span>03</span><h3>Ownership</h3><p>Teams that stay accountable from discovery through operation.</p></div></section>
  </PageShell>;
}

function Services() {
  return <PageShell eyebrow="Our services" title="One partner. Complete capability." intro="Specialist expertise, brought together to solve real business problems.">
    <section className="section"><div className="service-grid">{services.map(([name, slug, desc, num]) => <Link className="service-card" to={`/${slug}`} key={slug}><span>{num}</span><h3>{name}</h3><p>{desc}</p><b>→</b></Link>)}</div></section>
  </PageShell>;
}

const serviceDetails = {
  'web-development': ['Web Development', 'Fast, accessible websites and applications designed for growth.', ['Responsive websites','Progressive web applications','CMS and headless platforms','API integrations'], ['React','Next.js','Node.js','Cloud hosting']],
  'software-development': ['Software Development', 'Purpose-built systems that automate work and improve decisions.', ['Business applications','Enterprise portals','Workflow automation','System integration'], ['JavaScript','Java','Python','MongoDB']],
  'mobile-app-development': ['Mobile App Development', 'Useful, reliable mobile experiences for customers and teams.', ['Native and cross-platform apps','UX prototyping','Secure integrations','App store delivery'], ['React Native','Swift','Kotlin','Firebase']],
  'android-app-development': ['Android App Development', 'High-quality applications designed for the Android ecosystem.', ['Material experience','Device compatibility','Offline capabilities','Play Store release'], ['Kotlin','Jetpack Compose','Firebase','Android Studio']],
  'ios-app-development': ['iOS App Development', 'Native products with refined interactions and strong platform integrity.', ['Native Swift applications','Apple framework integration','App Store compliance','Analytics'], ['Swift','SwiftUI','Xcode','CloudKit']],
  'cloud-computing': ['Cloud Computing', 'Modern infrastructure that improves resilience and enables scale.', ['Cloud migration','Architecture modernization','DevOps and CI/CD','Monitoring and support'], ['AWS','Azure','Docker','Kubernetes']],
  'ai-machine-learning': ['AI & Machine Learning', 'Applied intelligence that creates measurable operational value.', ['Intelligent automation','Predictive models','Knowledge assistants','Data applications'], ['Python','LLMs','TensorFlow','Vector databases']],
  'ui-ux-design': ['UI/UX Design', 'Research-led experiences that are clear, consistent and accessible.', ['User research','Workflows and wireframes','Interactive prototypes','Design systems'], ['Figma','Design Tokens','Accessibility','User Testing']],
  'e-commerce-development': ['E-commerce Development', 'Connected stores that make discovery, checkout and fulfillment effortless.', ['Commerce storefronts','Payments and checkout','Inventory integration','Analytics'], ['Shopify','Stripe','React','Node.js']],
  'crm-erp-development': ['Custom CRM & ERP', 'Tailored operational systems aligned to how your business works.', ['CRM and sales workflows','Inventory and operations','Reporting dashboards','Third-party integrations'], ['React','Node.js','MongoDB','REST APIs']]
};

function ServiceDetail() {
  const location = useLocation();
  const type = location.pathname.replace(/^\//, '');
  const info = serviceDetails[type] || ['Technology Service', 'A focused capability for modern organizations.', ['Discovery','Delivery','Optimization'], ['Modern stack','Secure architecture','Cloud operations']];
  return <PageShell eyebrow="Technology service" title={info[0]} intro={info[1]} dark>
    <section className="section service-detail">
      <div><SectionTitle eyebrow="What we deliver" title="Built around your business outcome."/><div className="check-grid">{info[2].map(x => <div key={x}><b>✓</b><span>{x}</span></div>)}</div></div>
      <aside><span className="eyebrow">Core technologies</span>{info[3].map(x => <div className="tech-row" key={x}><span>{x}</span><b>+</b></div>)}</aside>
    </section>
    <section className="section process"><SectionTitle eyebrow="Our process" title="A clear path to delivery."/><div className="process-grid">{['Discover','Define','Build','Launch'].map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3><p>{['Understand the problem','Align scope and success','Iterate with your team','Validate and optimize'][i]}</p></div>)}</div></section>
    <section className="cta-band"><div><span className="eyebrow light">Ready to move?</span><h2>Let’s build what comes next.</h2></div><Link className="btn btn-light" to="/quote">Request a quote <b>↗</b></Link></section>
  </PageShell>;
}

function Industries() {
  const industries = [['01','Financial Services','Secure platforms for banking, payments and wealth.'],['02','Healthcare','Reliable digital systems for better care.'],['03','Retail & Commerce','Connected experiences across every channel.'],['04','Manufacturing','Operations, automation and connected supply chains.'],['05','Education','Accessible platforms for learning and administration.'],['06','Professional Services','Client, workflow and knowledge systems.']];
  return <PageShell eyebrow="Industries" title="Expertise shaped by sector." intro="We combine cross-industry engineering standards with a practical understanding of regulated, operational and customer-facing environments.">
    <section className="section industry-grid">{industries.map(([n,t,d]) => <Link className="industry-card" to="/quote" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><b>Discuss your needs →</b></Link>)}</section>
  </PageShell>;
}

function Contact() {
  return <PageShell eyebrow="Contact" title="Start a conversation." intro="Tell us what you are working toward. A member of our team will respond within one business day.">
    <section className="section form-layout"><aside className="contact-aside"><h3>How to reach us</h3><p><b>Email</b><a href="mailto:hello@sernite.com">hello@sernite.com</a></p><p><b>Phone</b><a href="tel:+18005550190">+1 800 555 0190</a></p><p><b>Office</b>Remote-first · Serving clients globally</p></aside><ContactForm endpoint="/contact" quote={false}/></section>
  </PageShell>;
}

function ContactForm({ endpoint, quote }) {
  const [status,setStatus] = useState({type:'',message:''});
  const submit = async (e) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const body = Object.fromEntries(form.entries());
    setStatus({type:'loading',message:'Submitting…'});
    try {
      const data = await api(endpoint,{method:'POST',body:JSON.stringify(body)});
      setStatus({type:'success',message:data.message});
      formElement.reset();
    } catch(error) { setStatus({type:'error',message:error.message}); }
  };
  return <form className="form-card" onSubmit={submit}>
    <div className="field-row"><label>Full name *<input name="name" required /></label><label>Email address *<input name="email" type="email" required /></label></div>
    <div className="field-row"><label>Phone<input name="phone" type="tel"/></label><label>{quote?'Service interest':'Subject'} *<input name="subject" required defaultValue={quote?'Project consultation':''}/></label></div>
    {quote && <div className="field-row"><label>Estimated budget<select name="budget"><option>$10k–$25k</option><option>$25k–$50k</option><option>$50k–$100k</option><option>$100k+</option></select></label><label>Desired timeline<select name="timeline"><option>1–3 months</option><option>3–6 months</option><option>6–12 months</option><option>Not sure yet</option></select></label></div>}
    {quote && <label>Primary service<select name="service"><option>Web development</option><option>Software development</option><option>Mobile app</option><option>Cloud</option><option>AI / ML</option><option>UI/UX</option><option>E-commerce</option><option>CRM / ERP</option></select></label>}
    <label>{quote?'Project description':'Message'} *<textarea name="message" required rows="6" placeholder={quote?'Describe goals, users and key requirements.':'How can we help?'}/></label>
    <button className="btn" disabled={status.type==='loading'}>{status.type==='loading'?'Submitting…':quote?'Send quote request':'Send inquiry'} <b>↗</b></button>
    {status.message && <p className={`form-status ${status.type}`}>{status.message}</p>}
  </form>;
}

function Quote() { return <PageShell eyebrow="Request a quote" title="Tell us about your project." intro="A clear brief helps us recommend the right team and a credible starting point."><section className="section form-layout"><aside className="contact-aside"><h3>What happens next</h3><ol><li><span>1</span>We review your requirements.</li><li><span>2</span>A specialist schedules a discovery call.</li><li><span>3</span>You receive a tailored proposal.</li></ol></aside><ContactForm endpoint="/quotes" quote/></section></PageShell>; }

function Portfolio() {
  const [projects,setProjects]=useState([]);
  useEffect(()=>{api('/projects').then(setProjects).catch(()=>{});},[]);
  return <PageShell eyebrow="Portfolio" title="Work that performs." intro="Selected platforms, products and systems created with ambitious organizations.">
    <section className="section"><div className="portfolio-grid">{projects.map((p,i)=><Link className="portfolio-card" to={`/projects/${p.slug}`} key={p._id||p.slug}><div className={`portfolio-image img-${i%3}`}><span>{p.category}</span></div><h3>{p.title}</h3><p>{p.summary}</p><div className="tags">{(p.technologies||[]).map(t=><span key={t}>{t}</span>)}</div></Link>)}</div></section>
  </PageShell>;
}

function ProjectDetail() {
  const { slug }=useParams(); const [project,setProject]=useState(null);
  useEffect(()=>{api(`/projects/${slug}`).then(setProject).catch(()=>setProject(null));},[slug]);
  if(!project) return <PageShell title="Project unavailable" intro="The requested project could not be found." />;
  return <PageShell eyebrow={project.category} title={project.title} intro={project.summary}><section className="section prose-grid"><div><span className="eyebrow">Challenge</span><h2>{project.challenge||'Modernize with confidence.'}</h2></div><div><h3>Solution</h3><p>{project.solution||'Sernite aligned product strategy, experience design and engineering around a measurable business outcome.'}</p><h3>Outcome</h3><p>{project.outcome||'A secure, scalable platform ready for continued growth.'}</p></div></section><section className="cta-band"><h2>Have a similar challenge?</h2><Link className="btn btn-light" to="/quote">Start a project</Link></section></PageShell>;
}

function CaseStudies() { return <PageShell eyebrow="Case studies" title="From challenge to outcome." intro="How our teams solve complex problems and deliver lasting value."><section className="section"><div className="case-grid"><article><span>Operations · CRM / ERP</span><h2>Pulse Operations Suite</h2><p><b>Challenge:</b> Fragmented workflows slowed service teams.</p><p><b>Solution:</b> A unified operations platform with role-based reporting.</p><p><b>Outcome:</b> Faster fulfillment and a complete view of performance.</p><Link className="text-link" to="/projects/pulse-operations">Read project →</Link></article><article><span>Commerce · E-commerce</span><h2>Atlas Commerce Platform</h2><p><b>Challenge:</b> Siloed channels created an inconsistent customer experience.</p><p><b>Solution:</b> A scalable storefront and shared commerce foundation.</p><p><b>Outcome:</b> Improved conversion and operational efficiency.</p><Link className="text-link" to="/projects/atlas-commerce">Read project →</Link></article></div></section></PageShell>; }

function Team() {
  const team=[['AK','Aarav Kapoor','Managing Director'],['MS','Mira Singh','Director of Delivery'],['DO','David Okoro','Principal Engineer'],['EL','Elena Lin','Head of Design']];
  return <PageShell eyebrow="Our team" title="Senior people, shared ownership." intro="Strategists, designers and engineers working as one team."><section className="section team-grid">{team.map(([initial,name,role])=><article key={name}><div className="avatar">{initial}</div><h3>{name}</h3><p>{role}</p></article>)}</section></PageShell>;
}

function Careers() {
  const [careers,setCareers]=useState([]); const [selected,setSelected]=useState(null); const [status,setStatus]=useState('');
  useEffect(()=>{api('/careers').then(setCareers).catch(()=>{});},[]);
  const apply=async(e)=>{
    e.preventDefault(); const formElement=e.currentTarget; const form=new FormData(formElement); setStatus('Submitting…');
    try { const data=await api(`/careers/${selected._id}/apply`,{method:'POST',body:form}); setStatus(data.message); formElement.reset(); } catch(error){setStatus(error.message);}
  };
  return <PageShell eyebrow="Careers" title="Do meaningful work." intro="Join a team that values clear thinking, strong craft and practical impact."><section className="section career-layout"><div>{careers.map(c=><button className={`career-row ${selected?._id===c._id?'active':''}`} onClick={()=>setSelected(c)} key={c._id}><div><h3>{c.title}</h3><p>{c.department} · {c.location} · {c.type}</p></div><b>→</b></button>)}</div><aside className="application-card"><h3>{selected?selected.title:'Apply for an opportunity'}</h3>{selected?<form onSubmit={apply} className="form-card"><label>Name *<input name="name" required/></label><label>Email *<input name="email" type="email" required/></label><label>Phone<input name="phone"/></label><label>Cover letter<textarea name="coverLetter" rows="4"/></label><label>Resume<input name="resume" type="file" accept=".pdf,.doc,.docx"/></label><button className="btn">Submit application</button>{status&&<p className="form-status success">{status}</p>}</form>:<p>Select a role to view details and apply.</p>}</aside></section></PageShell>;
}

function BlogListing() {
  const [posts,setPosts]=useState([]); const [query,setQuery]=useState('');
  useEffect(()=>{api('/blogs').then(setPosts).catch(()=>{});},[]);
  const filtered=posts.filter(p=>p.title.toLowerCase().includes(query.toLowerCase())||p.category?.toLowerCase().includes(query.toLowerCase()));
  return <PageShell eyebrow="Insights" title="Ideas for building better." intro="Practical perspectives on technology, product and digital transformation."><section className="section"><input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search articles"/><div className="blog-grid">{filtered.map(post=><Link className="blog-card" to={`/blog/${post.slug}`} key={post._id||post.slug}><span className="blog-icon">◫</span><small>{post.category} · 5 min read</small><h3>{post.title}</h3><p>{post.summary}</p><b>Read article →</b></Link>)}</div></section></PageShell>;
}

function BlogDetail() {
  const {slug}=useParams(); const [post,setPost]=useState(null);
  useEffect(()=>{api(`/blogs/${slug}`).then(setPost).catch(()=>setPost(null));},[slug]);
  if(!post)return <PageShell title="Article unavailable" intro="The requested article could not be found." />;
  return <PageShell eyebrow={post.category} title={post.title} intro={post.summary}><article className="article"><p className="article-meta">By {post.author||'Sernite Editorial'} · {new Date(post.createdAt||Date.now()).toLocaleDateString('en-US',dateOptions)}</p><p>{post.content}</p><h2>Turning perspective into action</h2><p>Successful technology decisions begin with clear ownership, measurable outcomes and teams empowered to learn quickly. Sernite helps leaders establish that foundation and carry it through delivery.</p><Link className="text-link" to="/blog">← Back to insights</Link></article></PageShell>;
}
const dateOptions={year:'numeric',month:'long',day:'numeric'};

function Testimonials() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api('/testimonials').then(setItems).catch(()=>{});},[]);
  return <PageShell eyebrow="Client perspectives" title="Trust built through delivery." intro="What our partners say about working with Sernite."><section className="section testimonial-grid">{items.map((t,i)=><article key={t._id||i}><div className="quote-mark">“</div><p>{t.quote}</p><h3>{t.name}</h3><span>{t.role}, {t.company}</span></article>)}</section></PageShell>;
}

function FAQ() {
  const faqs=[['What types of organizations do you work with?','We work with startups, growing businesses and established enterprises across multiple industries.'],['How does a typical engagement begin?','We start with discovery: goals, users, technical context, constraints and success measures.'],['Can you work with our internal team?','Yes. We can lead delivery, add specialist capability or integrate as an embedded multidisciplinary team.'],['How are projects scoped and priced?','Scope and commercials follow discovery. Options include fixed delivery phases and longer-term product partnerships.'],['Do you provide support after launch?','Yes. We offer monitoring, optimization, enhancements and ongoing managed support.'],['How do you approach security and privacy?','Security is built into requirements, architecture, implementation and release processes.']];
  return <PageShell eyebrow="FAQ" title="Answers before we begin." intro="Common questions about working with Sernite."><section className="section faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</section></PageShell>;
}

function AuthPage({ mode }) {
  const navigate=useNavigate(); const [status,setStatus]=useState('');
  const submit=async(e)=>{
    e.preventDefault(); const body=Object.fromEntries(new FormData(e.currentTarget).entries()); setStatus('Please wait…');
    try {
      const data=await api(`/auth/${mode==='register'?'register':'login'}`,{method:'POST',body:JSON.stringify(body)});
      localStorage.setItem('sernite_token',data.token); localStorage.setItem('sernite_user',JSON.stringify(data.user)); window.dispatchEvent(new Event('storage'));
      navigate(data.user.role==='admin'?'/admin':'/dashboard');
    } catch(error){setStatus(error.message);}
  };
  return <main className="auth-page"><section className="auth-visual"><Link className="brand brand-light" to="/"><span>S</span>SERNITE</Link><h1>{mode==='register'?'Create your account.':'Welcome back.'}</h1><p>Access inquiries, applications and your Sernite workspace.</p></section><section className="auth-form"><div><span className="eyebrow">{mode==='register'?'Join Sernite':'Secure sign in'}</span><h2>{mode==='register'?'Create account':'Sign in'}</h2><form className="form-card" onSubmit={submit}>{mode==='register'&&<><label>Full name<input name="name" required/></label><label>Company<input name="company"/></label><label>Phone<input name="phone"/></label></>}<label>Email address<input name="email" type="email" required/></label><label>Password<input name="password" type="password" minLength="8" required/></label><button className="btn">{mode==='register'?'Create account':'Sign in'} <b>↗</b></button>{status&&<p className="form-status error">{status}</p>}</form><p className="auth-switch">{mode==='register'?<>Already have an account? <Link to="/login">Sign in</Link></>:<>New to Sernite? <Link to="/register">Create account</Link></>}</p></div></section></main>;
}

function Protected({role='user',children}) {
  const user=getSession();
  if(!getToken()||!user)return <Navigate to="/login" replace />;
  if(role==='admin'&&user.role!=='admin')return <Navigate to="/dashboard" replace />;
  return children;
}

function Dashboard() {
  const [data,setData]=useState(null); const [error,setError]=useState('');
  useEffect(()=>{api('/dashboard/me').then(setData).catch(e=>setError(e.message));},[]);
  const user=getSession();
  return <main className="dashboard-page"><aside className="dashboard-nav"><Link className="brand" to="/"><span>S</span>SERNITE</Link><Link className="active" to="/dashboard">Overview</Link><Link to="/portfolio">Browse work</Link><Link to="/quote">New quote</Link></aside><section className="dashboard-main"><div className="dash-head"><div><span className="eyebrow">User dashboard</span><h1>Good to see you, {user?.name?.split(' ')[0]}.</h1></div></div>{error&&<p className="form-status error">{error}</p>}<div className="dash-cards"><article><span>Inquiries</span><strong>{data?.inquiries?.length||0}</strong></article><article><span>Applications</span><strong>{data?.applications?.length||0}</strong></article><article><span>Account role</span><strong>{user?.role||'User'}</strong></article></div><h2>Recent inquiries</h2><div className="table-wrap"><table><thead><tr><th>Subject</th><th>Status</th><th>Date</th></tr></thead><tbody>{data?.inquiries?.map(x=><tr key={x._id}><td>{x.subject}</td><td><span className="status">{x.status}</span></td><td>{new Date(x.createdAt).toLocaleDateString('en-US',dateOptions)}</td></tr>)}</tbody></table>{!data?.inquiries?.length&&<p className="empty">No inquiries submitted yet.</p>}</div></section></main>;
}

function AdminLayout({children}) {
  return <main className="dashboard-page admin"><aside className="dashboard-nav"><Link className="brand" to="/"><span>S</span>SERNITE</Link><Link className="active" to="/admin">Overview</Link><Link to="/admin/inquiries">Inquiries</Link><Link to="/blog">Blog</Link><Link to="/portfolio">Portfolio</Link><Link to="/testimonials">Testimonials</Link><Link to="/careers">Careers</Link></aside><section className="dashboard-main">{children}</section></main>;
}

function AdminDashboard() {
  const [stats,setStats]=useState({});
  useEffect(()=>{api('/admin/stats').then(setStats).catch(()=>{});},[]);
  return <Protected role="admin"><AdminLayout><div className="dash-head"><div><span className="eyebrow">Administration</span><h1>Website overview</h1></div></div><div className="dash-cards admin-cards">{Object.entries(stats).map(([key,value])=><article key={key}><span>{key}</span><strong>{value}</strong></article>)}</div><div className="admin-actions"><Link className="service-card" to="/admin/inquiries"><span>01</span><h3>Manage inquiries</h3><p>Review and update contact and quote requests.</p><b>→</b></Link><Link className="service-card" to="/portfolio"><span>02</span><h3>Review portfolio</h3><p>Inspect public project and case study content.</p><b>→</b></Link></div></AdminLayout></Protected>;
}

function ManageInquiries() {
  const [items,setItems]=useState([]); const [selected,setSelected]=useState(null); const [filter,setFilter]=useState('');
  const load=()=>api(`/admin/inquiries${filter?`?status=${filter}`:''}`).then(setItems).catch(()=>{});
  useEffect(() => { load(); }, [filter]);
  const update=async(status)=>{await api(`/admin/inquiries/${selected._id}`,{method:'PATCH',body:JSON.stringify({status})}); setSelected({...selected,status}); load();};
  return <Protected role="admin"><AdminLayout><div className="dash-head"><div><span className="eyebrow">Manage</span><h1>Contact inquiries</h1></div><select className="filter-select" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All statuses</option><option>New</option><option>In Progress</option><option>Resolved</option></select></div><div className="inquiry-layout"><div className="table-wrap"><table><thead><tr><th>Contact</th><th>Subject</th><th>Status</th><th>Date</th></tr></thead><tbody>{items.map(x=><tr className={selected?._id===x._id?'selected':''} onClick={()=>setSelected(x)} key={x._id}><td>{x.name}<small>{x.email}</small></td><td>{x.subject}</td><td><span className="status">{x.status}</span></td><td>{new Date(x.createdAt).toLocaleDateString('en-US',dateOptions)}</td></tr>)}</tbody></table></div>{selected&&<aside className="inquiry-detail"><span className="eyebrow">{selected.source==='quote'?'Quote request':'Contact inquiry'}</span><h2>{selected.subject}</h2><p>{selected.message}</p><dl><dt>Name</dt><dd>{selected.name}</dd><dt>Email</dt><dd>{selected.email}</dd><dt>Phone</dt><dd>{selected.phone||'—'}</dd></dl><label>Status<select value={selected.status} onChange={e=>update(e.target.value)}><option>New</option><option>In Progress</option><option>Resolved</option></select></label></aside>}</div></AdminLayout></Protected>;
}

function NotFound(){return <PageShell title="Page not found" intro="The requested page does not exist or may have moved."><section className="section"><Link className="btn" to="/">Return home</Link></section></PageShell>}

function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const frame = requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    return undefined;
  }, [pathname, search, hash, key]);

  return null;
}

function App() {
  return <>
    <ScrollToTop />
    <GlobalScrollMotion />
    <Routes>
      <Route path="/dashboard" element={<><Header/><UserDashboardPage/><Footer/></>}/>
      <Route path="/admin" element={<AdminDashboardPage/>}/>
      <Route path="/admin/inquiries" element={<ManageInquiriesPage/>}/>
      <Route path="*" element={<><Header/><RoutesInner/><Footer/></>}/>
    </Routes>
    <CookieConsentBanner />
  </>;
}

function RoutesInner() {
  return <Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/about" element={<AboutPage/>}/><Route path="/services" element={<ServicesPage/>}/>
    <Route path="/industries" element={<IndustriesPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/quote" element={<QuotePage/>}/>
    <Route path="/web-development" element={<ServiceDetailPage/>}/><Route path="/software-development" element={<ServiceDetailPage/>}/><Route path="/mobile-app-development" element={<ServiceDetailPage/>}/><Route path="/android-app-development" element={<ServiceDetailPage/>}/><Route path="/ios-app-development" element={<ServiceDetailPage/>}/><Route path="/cloud-computing" element={<ServiceDetailPage/>}/><Route path="/ai-machine-learning" element={<ServiceDetailPage/>}/><Route path="/ui-ux-design" element={<ServiceDetailPage/>}/><Route path="/e-commerce-development" element={<ServiceDetailPage/>}/><Route path="/crm-erp-development" element={<ServiceDetailPage/>}/>
    <Route path="/portfolio" element={<PortfolioPage/>}/><Route path="/projects" element={<ProjectsPage/>}/><Route path="/projects/:slug" element={<ProjectDetailPage/>}/><Route path="/case-studies" element={<CaseStudiesPage/>}/>
    <Route path="/team" element={<TeamPage/>}/><Route path="/careers" element={<CareersPage/>}/><Route path="/blog" element={<BlogListingPage/>}/><Route path="/blog/:slug" element={<BlogDetailPage/>}/><Route path="/testimonials" element={<TestimonialsPage/>}/><Route path="/faq" element={<FaqPage/>}/>
    <Route path="/register" element={<RegisterPage/>}/><Route path="/login" element={<SignInPage/>}/>
    <Route path="/forgot-password" element={<ForgotPasswordPage/>}/><Route path="/reset-password" element={<ResetPasswordPage/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes>;
}

export default App;
