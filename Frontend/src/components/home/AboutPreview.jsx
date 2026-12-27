import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function AboutPreview() {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Who We Are
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Transforming Ideas Into Production-Ready Software
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-slate-600 leading-relaxed">
            <p>
              Sernite is a full-service technology company dedicated to helping organizations modernize operations, launch digital products faster, and scale securely.
            </p>
            <p>
              Our multidisciplinary team of software architects, full-stack engineers, UI/UX designers, and cloud specialists collaborates closely with your business to deliver measurable results.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 hover:text-teal-700"
              >
                Learn More About Sernite
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutPreview;
