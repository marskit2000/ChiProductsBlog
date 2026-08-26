import { Link } from 'react-router-dom';
import type { Blog } from '../types';
import { FallbackImage } from './FallbackImage';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article className="card">
      <Link to={`/blog/${blog.id}`}>
        <FallbackImage
          src={blog.image}
          alt={blog.title}
          title={blog.title}
          category={blog.category}
          type="blog"
          className="card-image"
        />
      </Link>
      <div className="card-body">
        <div className="card-meta">
          <span className="badge badge-secondary">{blog.category}</span>
        </div>
        <h3 className="card-title">
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </h3>
        <p className="card-text">{blog.excerpt}</p>
        <div className="card-footer">
          <span>{formatDate(blog.createdAt)}</span>
          <span>•</span>
          <span>{blog.author}</span>
        </div>
      </div>
    </article>
  );
}
