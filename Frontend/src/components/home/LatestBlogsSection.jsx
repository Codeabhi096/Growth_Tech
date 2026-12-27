import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { FALLBACK_BLOGS } from '../../data/homeData';
import { fetchWithFallback } from '../../services/api';

function LatestBlogsSection() {
  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);

  useEffect(() => {
    fetchWithFallback('/blogs', FALLBACK_BLOGS).then((data) => {
      setBlogs(data.slice(0, 3));
    });
  }, []);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Insights &amp; Updates
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Latest from the Sernite Blog
            </h2>
            <p className="mt-3 text-slate-600">
              Engineering perspectives, product design insights, and technology trends.
            </p>
          </div>
          <Link
            to="/blog"
            className="text-sm font-bold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 shrink-0"
          >
            View All Articles
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {blogs.map((post, index) => (
            <motion.article
              key={post._id || post.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col justify-between bg-white rounded-2xl border border-slate-200 p-6 hover:border-teal-500 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 font-semibold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  By {post.author}
                </span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700"
                >
                  Read More
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestBlogsSection;
