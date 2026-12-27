import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Landmark,
  HeartPulse,
  ShoppingCart,
  Truck,
  GraduationCap,
  Building2,
  ArrowRight,
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/homeData';

const ICON_MAP = {
  Landmark,
  HeartPulse,
  ShoppingCart,
  Truck,
  GraduationCap,
  Building2,
};

function IndustriesSection() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Industries We Serve
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Tailored Solutions Across Key Sectors
            </h2>
            <p className="mt-3 text-slate-600">
              We understand industry regulations, customer expectations, and operational workflows.
            </p>
          </div>
          <Link
            to="/industries"
            className="text-sm font-bold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 shrink-0"
          >
            Explore All Industries
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((industry, index) => {
            const IconComponent = ICON_MAP[industry.icon] || Building2;

            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-teal-500 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center mb-4">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{industry.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {industry.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default IndustriesSection;
