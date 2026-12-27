import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Quote, ArrowRight } from 'lucide-react';
import { FALLBACK_TESTIMONIALS } from '../../data/homeData';
import { fetchWithFallback } from '../../services/api';

function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);

  useEffect(() => {
    fetchWithFallback('/testimonials', FALLBACK_TESTIMONIALS).then((data) => {
      setTestimonials(data.slice(0, 3));
    });
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Client Feedback
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-slate-600">
              Long-term partnerships built on transparency, quality code, and dependable delivery.
            </p>
          </div>
          <Link
            to="/testimonials"
            className="text-sm font-bold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 shrink-0"
          >
            Read All Testimonials
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={item._id || item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col justify-between p-7 rounded-2xl bg-slate-950 text-white shadow-lg"
            >
              <div>
                <Quote className="w-8 h-8 text-teal-400 mb-4" />
                <p className="text-slate-300 text-sm leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <p className="font-bold text-white text-sm">{item.name}</p>
                <p className="text-xs text-teal-400 mt-0.5">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
