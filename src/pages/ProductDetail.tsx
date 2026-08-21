import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { FallbackImage } from '../components/FallbackImage';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { products, loading } = useData();
  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);

  if (loading) {
    return (
      <section className="centered-page">
        <div className="container">
          <p>Loading product…</p>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="centered-page">
        <div className="container">
          <h1>Product not found</h1>
          <p>We could not find the product you were looking for.</p>
          <Link to="/products" className="btn btn-primary">
            Back to products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="detail-layout">
          <div className="detail-image">
            <FallbackImage
              src={product.image}
              alt={product.name}
              title={product.name}
              category={product.category}
              type="product"
              className="card-image"
            />
          </div>
          <div className="detail-body">
            <div className="detail-meta">
              <span className="badge badge-primary">{product.category}</span>
              <span className="badge">{product.origin}</span>
              <span className="badge badge-secondary">{product.price}</span>
            </div>
            <h1 className="detail-title">{product.name}</h1>
            <p className="hero-lead">{product.tagline}</p>
            <p>{product.description}</p>
            <div className="detail-tags">
              {product.tags.map((tag) => (
                <span key={tag} className="badge badge-accent">
                  #{tag}
                </span>
              ))}
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
              Added on {formatDate(product.createdAt)}
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
              <Link to="/products" className="btn btn-secondary">
                ← Back to products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
