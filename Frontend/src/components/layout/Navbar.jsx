import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/homeData';

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-teal-400 font-extrabold text-lg group-hover:bg-teal-600 group-hover:text-white transition-colors">
              S
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                SERNITE
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-teal-600 font-semibold -mt-1">
                Technology Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            <Link to="/" className="hover:text-teal-600 transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-teal-600 transition-colors">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                to="/services"
                className="flex items-center gap-1 hover:text-teal-600 transition-colors py-2"
              >
                Services
                <ChevronDown className="w-4 h-4" />
              </Link>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 grid grid-cols-1 gap-0.5"
                  >
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.slug}
                        to={service.slug}
                        className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/industries" className="hover:text-teal-600 transition-colors">
              Industries
            </Link>
            <Link to="/portfolio" className="hover:text-teal-600 transition-colors">
              Portfolio
            </Link>
            <Link to="/blog" className="hover:text-teal-600 transition-colors">
              Blog
            </Link>
            <Link to="/careers" className="hover:text-teal-600 transition-colors">
              Careers
            </Link>
            <Link to="/contact" className="hover:text-teal-600 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
            >
              Client Login
            </Link>
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-all shadow-sm hover:shadow"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-200"
          >
            <div className="px-4 py-4 space-y-2 text-sm font-medium text-slate-700">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                Home
              </Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                About Us
              </Link>
              <Link to="/services" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                All Services (10)
              </Link>
              <Link to="/industries" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                Industries We Serve
              </Link>
              <Link to="/portfolio" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                Portfolio &amp; Case Studies
              </Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                Blog
              </Link>
              <Link to="/careers" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                Careers
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">
                Contact Us
              </Link>

              <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg border border-slate-300 font-semibold text-slate-800"
                >
                  Client Login
                </Link>
                <Link
                  to="/request-quote"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg bg-teal-600 text-white font-semibold"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
