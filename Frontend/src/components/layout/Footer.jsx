import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-extrabold text-lg">
                S
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                SERNITE
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Delivering modern web, mobile, cloud, and AI-powered software solutions for startups, growing businesses, and global enterprises.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-teal-500 hover:text-teal-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-teal-500 hover:text-teal-400 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-teal-500 hover:text-teal-400 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services/web-development" className="hover:text-teal-400 transition-colors">Web Development</Link></li>
              <li><Link to="/services/software-development" className="hover:text-teal-400 transition-colors">Software Development</Link></li>
              <li><Link to="/services/mobile-app-development" className="hover:text-teal-400 transition-colors">Mobile App Development</Link></li>
              <li><Link to="/services/cloud-computing" className="hover:text-teal-400 transition-colors">Cloud Computing</Link></li>
              <li><Link to="/services/ai-ml" className="hover:text-teal-400 transition-colors">AI &amp; Machine Learning</Link></li>
              <li><Link to="/services/crm-erp-development" className="hover:text-teal-400 transition-colors">Custom CRM &amp; ERP</Link></li>
            </ul>
          </div>

          {/* Company & Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-teal-400 transition-colors">About Sernite</Link></li>
              <li><Link to="/portfolio" className="hover:text-teal-400 transition-colors">Our Portfolio</Link></li>
              <li><Link to="/case-studies" className="hover:text-teal-400 transition-colors">Case Studies</Link></li>
              <li><Link to="/team" className="hover:text-teal-400 transition-colors">Our Team</Link></li>
              <li><Link to="/careers" className="hover:text-teal-400 transition-colors">Careers</Link></li>
              <li><Link to="/faq" className="hover:text-teal-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>450 Tech Park Avenue, Suite 300, Austin, TX 78701</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>+1 (512) 555-0194</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>contact@sernite.com</span>
              </li>
            </ul>
            <Link
              to="/request-quote"
              className="mt-5 inline-block px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-500 transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Sernite Technology Services. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/testimonials" className="hover:text-slate-300">Testimonials</Link>
            <Link to="/blog" className="hover:text-slate-300">Blog</Link>
            <Link to="/login" className="hover:text-slate-300">Client Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
