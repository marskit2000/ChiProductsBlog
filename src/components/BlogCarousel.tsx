import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Blog } from '../types';
import { FallbackImage } from './FallbackImage';

const AUTOPLAY_MS = 6000;

export function BlogCarousel({ blogs }: { blogs: Blog[] }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const count = blogs.length;

  const goTo = useCallback(
    (i: number) => {
      if (count === 0) return;
      setIndex(((i % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (count <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [count]);

  const restartAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (count <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
  };

  if (count === 0) return null;

  return (
    <section className="carousel-section" aria-label="Featured blog posts">
      <div className="container">
        <div className="carousel">
          <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {blogs.map((blog) => (
              <Link to={`/blog/${blog.id}`} key={blog.id} className="carousel-slide">
                <FallbackImage
                  src={blog.image}
                  alt={blog.title}
                  title={blog.title}
                  category={blog.category}
                  type="blog"
                  className="carousel-image"
                />
                <div className="carousel-overlay">
                  <span className="badge badge-secondary">{blog.category}</span>
                  <h2 className="carousel-title">{blog.title}</h2>
                  <p className="carousel-excerpt">{blog.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {count > 1 && (
          <div className="carousel-dots">
            {blogs.map((blog, i) => (
              <button
                key={blog.id}
                type="button"
                className={`carousel-dot ${i === index ? 'active' : ''}`}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => {
                  goTo(i);
                  restartAutoplay();
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
