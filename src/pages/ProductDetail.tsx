import { useEffect, useMemo, useState } from 'react';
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
  const [activeImage, setActiveImage] = useState<string>(product?.image ?? '');

  useEffect(() => {
    setActiveImage(product?.image ?? '');
  }, [product?.image, product?.gallery]);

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
              src={activeImage}
              alt={product.name}
              title={product.name}
              category={product.category}
              type="product"
              className="card-image"
            />
            {product.gallery.length > 0 && (
              <div className="product-gallery">
                {[product.image, ...product.gallery].map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`product-gallery-thumb ${src === activeImage ? 'active' : ''}`}
                    onClick={() => setActiveImage(src)}
                    aria-label={`View image ${i + 1}`}
                  >
                    <FallbackImage
                      src={src}
                      alt={`${product.name} ${i + 1}`}
                      title={product.name}
                      category={product.category}
                      type="product"
                      className="card-image"
                    />
                  </button>
                ))}
              </div>
            )}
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
