import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { FALLBACK_PROJECTS } from '../../data/homeData';
import { fetchWithFallback } from '../../services/api';

function FeaturedProjectsSection() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);

  useEffect(() => {
    fetchWithFallback('/projects', FALLBACK_PROJECTS).then((data) => {
      setProjects(data.slice(0, 3));
    });
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Featured Work
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Projects &amp; Portfolio Previews
            </h2>
            <p className="mt-3 text-slate-600">
              A look at how we help clients build resilient, high-impact digital products.
            </p>
          </div>
          <Link
            to="/portfolio"
            className="text-sm font-bold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 shrink-0"
          >
            View Full Portfolio
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <motion.div
              key={project._id || project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:bg-white hover:border-teal-500 hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold">
                    <FolderKanban className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {project.summary}
                </p>

                {project.technologies && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80">
                <Link
                  to={project.link || '/portfolio'}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 hover:text-teal-700"
                >
                  View Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjectsSection;
