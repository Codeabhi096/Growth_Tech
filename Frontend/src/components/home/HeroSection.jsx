import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white py-20 lg:py-28">
      {/* Subtle animated background glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/25 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Trusted Technology Partner
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Engineering Scalable{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                Digital Solutions
              </span>{' '}
              for Modern Businesses
            </h1>

            <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
              Sernite partners with startups, growing companies, and enterprises to design and build high-performing web platforms, mobile apps, cloud infrastructure, and AI-driven software.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-sm hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold text-sm hover:border-teal-500/60 transition-colors"
              >
                Explore Services
              </Link>
            </div>

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                Full-Stack MERN &amp; Cloud Experts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                Agile Transparent Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                24/7 Enterprise Support
              </span>
            </div>
          </motion.div>

          {/* Right Column: Animated Interactive Metrics Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Sernite Delivery Impact
                  </p>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    Built for Scale &amp; Reliability
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-teal-500/15 text-teal-300 text-xs font-semibold">
                  99.9% Uptime
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <p className="text-3xl font-extrabold text-teal-400">120+</p>
                  <p className="text-xs text-slate-400 mt-1">Projects Delivered</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <p className="text-3xl font-extrabold text-white">50+</p>
                  <p className="text-xs text-slate-400 mt-1">Global Clients</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <p className="text-3xl font-extrabold text-white">10</p>
                  <p className="text-xs text-slate-400 mt-1">Core Tech Practices</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <p className="text-3xl font-extrabold text-teal-400">98%</p>
                  <p className="text-xs text-slate-400 mt-1">Client Retention</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
