import { motion } from 'framer-motion';
import { TECH_STACK } from '../../data/homeData';

function TechStackSection() {
  return (
    <section className="py-16 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
            Technology Expertise
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
            Modern Tools &amp; Frameworks We Work With
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {TECH_STACK.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center hover:border-teal-500/60 transition-colors"
            >
              <p className="text-sm font-bold text-white">{tech.name}</p>
              <p className="text-xs text-teal-400 mt-1">{tech.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
