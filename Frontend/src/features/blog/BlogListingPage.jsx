// Purpose: Render Sernite's Blog listing page with featured article spotlight,
// search, category filters, and editorial updates form.
// Key dependencies: blogData.js, react-router-dom.
// State/Auth notes: Local Phase 1 data only; no backend requests required.

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogCategories, blogPosts } from '../../data/blogData';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import './BlogPages.css';

import { API_URL } from '../../config/api';

const API = API_URL;

const BLOG_FALLBACK_IMAGES = [
  '/media/services/cloud-computing.jpg',
  '/media/portfolio/meridian-cloud.jpg',
  '/media/services/web-development.jpg',
  '/media/services/mobile-app.jpg',
  '/media/home/home-planning.jpg',
  '/media/portfolio/pulse-operations.jpg',
];

const formatDate = (iso) =>
  new Date(iso || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

export default function BlogListingPage() {
  const [posts, setPosts] = useState(blogPosts);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API}/blogs`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const normalized = data.map((item, idx) => {
          const localMatch = blogPosts.find((b) => b.slug === item.slug);
          return {
            ...item,
            date: item.createdAt || item.date || new Date().toISOString(),
            readTime: item.readTime || localMatch?.readTime || '5 min read',
            featured: idx === 0 || Boolean(item.featured),
            image:
              item.thumbnail ||
              item.image ||
              localMatch?.image ||
              BLOG_FALLBACK_IMAGES[idx % BLOG_FALLBACK_IMAGES.length],
            category: item.category || 'Engineering',
            author: item.author || 'Sernite Editorial Team',
            summary: item.summary || item.content?.slice(0, 140) || '',
          };
        });
        setPosts(normalized);
      })
      .catch(() => {
        if (active) setPosts(blogPosts);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const dynamic = new Set(['All', ...blogCategories.filter((c) => c !== 'All')]);
    posts.forEach((p) => {
      if (p.category) dynamic.add(p.category);
    });
    return Array.from(dynamic);
  }, [posts]);

  const featuredPost = posts.find((p) => p.featured) || posts[0];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = activeCategory === 'All' || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title?.toLowerCase().includes(q) ||
        post.summary?.toLowerCase().includes(q) ||
        post.category?.toLowerCase().includes(q) ||
        post.author?.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, activeCategory, query]);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main className="blog-page">
      {/* Hero */}
      <section className="bl-hero">
        <img
          className="bl-hero-video"
          src="/media/services/cloud-computing.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
        />
        <div className="bl-hero-overlay" aria-hidden="true" />
        <div className="bl-hero-inner">
          <div>
            <span className="bl-eyebrow bl-eyebrow-light">Insights &amp; Journal</span>
            <h1>
              Practical ideas for <em>building</em> better systems.
            </h1>
            <p className="bl-lede">
              Perspectives from Sernite engineers, designers, and product leads on modern web architecture, AI readiness, cloud reliability, and thoughtful UX.
            </p>
          </div>
          <AnimatedPageVisual
            src="/media/pages/blog-hero.jpg"
            alt="Minimalist editorial desk with laptop showing structured engineering articles and grid notebook"
            variant="dark"
            topCard={{ icon: '✓', title: `${posts.length} Field Guides`, subtitle: 'Written by builders', pulse: true }}
            bottomCard={{ icon: 'bars', title: 'Architecture & UX', subtitle: 'Zero fluff insights' }}
          />
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="bl-section bl-featured-wrap">
          <article className="bl-featured">
            <Link className="bl-featured-media" to={`/blog/${featuredPost.slug}`}>
              <img src={featuredPost.image} alt={featuredPost.title} />
              <span className="bl-badge">Featured · {featuredPost.category}</span>
            </Link>
            <div className="bl-featured-body">
              <div className="bl-meta">
                <span>{formatDate(featuredPost.date)}</span>
                <span>·</span>
                <span>{featuredPost.readTime}</span>
              </div>
              <h2>
                <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
              </h2>
              <p>{featuredPost.summary}</p>
              <div className="bl-author-row">
                <span className="bl-author">{featuredPost.author}</span>
                <Link className="bl-read-link" to={`/blog/${featuredPost.slug}`}>
                  Read article →
                </Link>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Search, Filter & Grid */}
      <section className="bl-section">
        <div className="bl-controls">
          <div className="bl-filters" role="tablist" aria-label="Filter articles by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`bl-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="bl-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            aria-label="Search blog articles"
          />
        </div>

        {filteredPosts.length === 0 ? (
          <div className="bl-empty">
            <h3>No articles match your search</h3>
            <p>Try a different keyword or reset the category filter.</p>
            <button
              type="button"
              className="bl-btn-outline"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
            >
              Show all articles
            </button>
          </div>
        ) : (
          <div className="bl-grid">
            {filteredPosts.map((post) => (
              <article className="bl-card" key={post.slug}>
                <Link className="bl-card-media" to={`/blog/${post.slug}`}>
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className="bl-card-cat">{post.category}</span>
                </Link>
                <div className="bl-card-body">
                  <div className="bl-meta">
                    <span>{formatDate(post.date)}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.summary}</p>
                  <div className="bl-card-footer">
                    <span>{post.author}</span>
                    <Link className="bl-read-link" to={`/blog/${post.slug}`}>
                      Read →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Band */}
      <section className="bl-newsletter">
        <div className="bl-newsletter-inner">
          <div>
            <span className="bl-eyebrow bl-eyebrow-light">Stay Updated</span>
            <h2>Get practical engineering notes</h2>
            <p>Occasional essays on software architecture, design systems, and delivery practices.</p>
          </div>
          {subscribed ? (
            <div className="bl-sub-ok" role="status">
              Thanks for subscribing. You are on the list for this preview.
            </div>
          ) : (
            <form className="bl-sub-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Email address"
                required
              />
              <button type="submit" className="bl-btn-light">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
