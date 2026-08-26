import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { FallbackImage } from './FallbackImage';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <FallbackImage
          src={product.image}
          alt={product.name}
          title={product.name}
          category={product.category}
          type="product"
          className="card-image"
        />
      </Link>
      <div className="card-body">
        <div className="card-meta">
          <span className="badge badge-primary">{product.category}</span>
          <span className="badge">{product.price}</span>
        </div>
        <h3 className="card-title">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="card-text">{product.tagline}</p>
        <div className="card-footer">
          <span>{formatDate(product.createdAt)}</span>
          <span>•</span>
          <span>{product.origin}</span>
        </div>
      </div>
    </article>
  );
}
