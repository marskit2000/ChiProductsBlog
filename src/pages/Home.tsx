import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ProductCard } from '../components/ProductCard';
import { BlogCard } from '../components/BlogCard';
import { FallbackImage } from '../components/FallbackImage';
import { BlogCarousel } from '../components/BlogCarousel';

export function Home() {
  const { products, blogs, loading, error } = useData();

  if (loading) {
    return (
      <section className="section">
        <div className="container empty">
          <p>Loading the latest products and stories…</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section">
        <div className="container empty">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  const featured = products.find((p) => p.featured) ?? products[0];
  const newProducts = [...products]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 4);
  const latestBlogs = [...blogs]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 3);
  const sortedBlogs = [...blogs].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)
  );
  const carouselBlogs = sortedBlogs.filter((b) => b.featured).slice(0, 5);
  const carouselSlides = carouselBlogs.length > 0 ? carouselBlogs : sortedBlogs.slice(0, 3);

  return (
    <>
      {carouselSlides.length > 0 && <BlogCarousel blogs={carouselSlides} />}

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <p className="badge badge-primary">Featured product</p>
            <h1 className="hero-title">
              Meet the <span className="text-gradient">{featured?.name ?? 'next big thing'}</span>
            </h1>
            <p className="hero-lead">
              {featured?.tagline ??
                'Discover the newest, funniest and most inventive products coming out of China every week.'}
            </p>
            <div className="hero-actions">
              {featured && (
                <Link to={`/products/${featured.id}`} className="btn btn-primary btn-lg">
                  Explore now
                </Link>
              )}
              <Link to="/products" className="btn btn-secondary btn-lg">
                Browse products
              </Link>
            </div>
          </div>
          {featured && (
            <div className="hero-visual">
              <FallbackImage
                src={featured.image}
                alt={featured.name}
                title={featured.name}
                category={featured.category}
                type="product"
                className="hero-image"
                loading="eager"
              />
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>New arrivals</h2>
            {products.length > 0 && <Link to="/products">View all products →</Link>}
          </div>
          {newProducts.length === 0 ? (
            <div className="empty">
              <h3>No products yet</h3>
              <p>Check back soon for the latest finds.</p>
            </div>
          ) : (
            <div className="grid">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Fresh from the blog</h2>
            {blogs.length > 0 && <Link to="/blog">Read all posts →</Link>}
          </div>
          {latestBlogs.length === 0 ? (
            <div className="empty">
              <h3>No blog posts yet</h3>
              <p>Stories and deep dives are on the way.</p>
            </div>
          ) : (
            <div className="blog-grid">
              {latestBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
