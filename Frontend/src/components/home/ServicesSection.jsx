import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Globe,
  Code2,
  Smartphone,
  TabletSmartphone,
  AppWindow,
  Cloud,
  BrainCircuit,
  Palette,
  ShoppingBag,
  Database,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/homeData';

// Map icon names from homeData.js to Lucide icon components
const ICON_MAP = {
  Globe,
  Code2,
  Smartphone,
  TabletSmartphone,
  AppWindow,
  Cloud,
  BrainCircuit,
  Palette,
  ShoppingBag,
  Database,
};

function ServicesSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Our Capabilities
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Comprehensive Technology Services
            </h2>
            <p className="mt-3 text-slate-600">
              Explore our ten specialized engineering and design practices built to solve real business challenges.
            </p>
          </div>
          <Link
            to="/services"
            className="text-sm font-bold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 shrink-0"
          >
            View All Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 10 Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon] || Globe;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <Link
                  to={service.slug}
                  className="group h-full flex flex-col justify-between bg-white p-6 rounded-2xl border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors mb-4">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-teal-600">
                    Explore Service
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
