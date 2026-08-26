import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { FallbackImage } from '../components/FallbackImage';
import { ProductCard } from '../components/ProductCard';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function readingTimeMinutes(content: string): number {
  const text = content.replace(/<[^>]*>/g, ' ').trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const { blogs, products, loading } = useData();
  const blog = useMemo(() => blogs.find((b) => b.id === id), [blogs, id]);
  const relatedProducts = useMemo(
    () => (blog ? products.filter((p) => blog.productIds.includes(p.id)) : []),
    [blog, products]
  );

  if (loading) {
    return (
      <section className="centered-page">
        <div className="container">
          <p>Loading post…</p>
        </div>
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="centered-page">
        <div className="container">
          <h1>Post not found</h1>
          <p>We could not find the blog post you were looking for.</p>
          <Link to="/blog" className="btn btn-primary">
            Back to blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '820px' }}>
        <article className="blog-post">
          <div className="card-meta">
            <span className="badge badge-secondary">{blog.category}</span>
            <span className="badge">{formatDate(blog.createdAt)}</span>
            <span className="badge">{readingTimeMinutes(blog.content)} min read</span>
          </div>
          <h1 className="detail-title">{blog.title}</h1>
          <p className="hero-lead">{blog.excerpt}</p>
          <div className="blog-post-meta">
            <span className="avatar" aria-hidden="true">
              {initials(blog.author)}
            </span>
            <span>
              Written by <strong>{blog.author}</strong>
            </span>
          </div>
          <FallbackImage
            src={blog.image}
            alt={blog.title}
            title={blog.title}
            category={blog.category}
            type="blog"
            className="blog-cover"
            loading="eager"
          />
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
          <div className="detail-tags">
            {blog.tags.map((tag) => (
              <span key={tag} className="badge badge-accent">
                #{tag}
              </span>
            ))}
          </div>
          <Link to="/blog" className="btn btn-secondary">
            ← Back to blog
          </Link>
        </article>

        {relatedProducts.length > 0 && (
          <aside className="related-section">
            <div className="section-header">
              <h2>Products mentioned in this post</h2>
            </div>
            <div className="grid">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
