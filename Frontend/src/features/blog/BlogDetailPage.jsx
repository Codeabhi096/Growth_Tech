// Purpose: Render a complete individual blog article with structured sections
// and related articles using local Phase 1 data.
// Key dependencies: blogData.js, react-router-dom.
// State/Auth notes: Looks up article by route slug; no backend requests required.

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogPosts } from '../../data/blogData';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './BlogPages.css';

import { API_URL } from '../../config/api';

const API = API_URL;

const formatDate = (iso) =>
  new Date(iso || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(() => blogPosts.find((p) => p.slug === slug) || null);
  const [relatedPosts, setRelatedPosts] = useState(() =>
    blogPosts.filter((p) => p.slug !== slug).slice(0, 3)
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetch(`${API}/blogs/${slug}`).then((res) => (res.ok ? res.json() : null)),
      fetch(`${API}/blogs`).then((res) => (res.ok ? res.json() : [])),
    ])
      .then(([found, all]) => {
        if (!active) return;
        const localMatch = blogPosts.find((p) => p.slug === slug);
        if (found) {
          setPost({
            ...found,
            date: found.createdAt || found.date || new Date().toISOString(),
            readTime: found.readTime || localMatch?.readTime || '5 min read',
            image:
              found.thumbnail ||
              found.image ||
              localMatch?.image ||
              '/media/services/cloud-computing.jpg',
            sections:
              Array.isArray(found.sections) && found.sections.length > 0
                ? found.sections
                : (found.content || '')
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((body, idx) => ({
                      heading: idx === 0 ? 'Overview' : `Key Perspective ${idx + 1}`,
                      body,
                    })),
          });
        } else {
          setPost(localMatch || null);
        }

        if (Array.isArray(all) && all.length > 0) {
          const others = all
            .filter((p) => p.slug !== slug)
            .slice(0, 3)
            .map((item) => {
              const m = blogPosts.find((b) => b.slug === item.slug);
              return {
                ...item,
                date: item.createdAt || item.date || new Date().toISOString(),
                readTime: item.readTime || m?.readTime || '5 min read',
                image:
                  item.thumbnail ||
                  item.image ||
                  m?.image ||
                  '/media/portfolio/meridian-cloud.jpg',
              };
            });
          setRelatedPosts(others);
        }
      })
      .catch(() => {
        if (active) {
          setPost(blogPosts.find((p) => p.slug === slug) || null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading && !post) {
    return (
      <main className="blog-page">
        <section className="bl-hero">
          <div className="bl-hero-inner">
            <span className="bl-eyebrow">Loading</span>
            <h1>Loading article…</h1>
          </div>
        </section>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="blog-page">
        <section className="bl-hero">
          <div className="bl-hero-inner">
            <span className="bl-eyebrow">Article Not Found</span>
            <h1>We could not find that article.</h1>
            <p className="bl-lede">It may have been moved or renamed. Browse our latest insights instead.</p>
            <div className="bl-detail-actions">
              <Link className="bl-btn-primary" to="/blog">
                ← Back to insights
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const related = relatedPosts;

  return (
    <main className="blog-page">
      <section className="bl-hero bl-detail-hero">
        <div className="bl-hero-overlay" aria-hidden="true" />
        <PageHeroBackdrop variant="blog" />
        <div className="bl-hero-inner">
          <div>
            <Link className="bl-back-link" to="/blog">
              ← Back to insights
            </Link>
            <span className="bl-eyebrow bl-eyebrow-light">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="bl-lede">{post.summary}</p>
            <div className="bl-detail-meta">
              <strong>{post.author}</strong>
              <span>·</span>
              <span>{formatDate(post.date)}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <AnimatedPageVisual
            src={post.image}
            alt={post.title}
            variant="dark"
            topCard={{ icon: '✓', title: post.category || 'Engineering Guide', subtitle: post.readTime || '5 min read', pulse: true }}
            bottomCard={{ icon: 'bars', title: 'Sernite Insights', subtitle: 'Practical & tested' }}
          />
        </div>
      </section>

      <article className="bl-article">
        {(Array.isArray(post.sections) && post.sections.length > 0
          ? post.sections
          : [{ heading: 'Overview', body: post.content || post.summary || 'Article content is being updated.' }]
        ).map((section, idx) => (
          <section className="bl-article-section" key={`${section.heading}-${idx}`}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <div className="bl-article-cta">
          <div>
            <h3>Need help putting this into practice?</h3>
            <p>Talk with our team about your architecture, product design, or delivery goals.</p>
          </div>
          <Link className="bl-btn-primary" to="/quote">
            Request a quote ↗
          </Link>
        </div>
      </article>

      <section className="bl-section bl-related">
        <div className="bl-related-head">
          <span className="bl-eyebrow">Keep Reading</span>
          <h2>Related articles</h2>
        </div>
        <div className="bl-grid">
          {related.map((item) => (
            <article className="bl-card" key={item.slug}>
              <Link className="bl-card-media" to={`/blog/${item.slug}`}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="bl-card-cat">{item.category}</span>
              </Link>
              <div className="bl-card-body">
                <div className="bl-meta">
                  <span>{formatDate(item.date)}</span>
                  <span>·</span>
                  <span>{item.readTime}</span>
                </div>
                <h3>
                  <Link to={`/blog/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.summary}</p>
                <div className="bl-card-footer">
                  <span>{item.author}</span>
                  <Link className="bl-read-link" to={`/blog/${item.slug}`}>
                    Read →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
