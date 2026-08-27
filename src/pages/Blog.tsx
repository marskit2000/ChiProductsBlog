import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { BlogCard } from '../components/BlogCard';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';

export function Blog() {
  const { blogs, loading, error } = useData();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const categories = useMemo(
    () => Array.from(new Set(blogs.map((b) => b.category))).sort(),
    [blogs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      const matchesCategory = !category || b.category === category;
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [blogs, query, category]);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Blog</h1>
          <p className="page-subtitle">
            Stories, trend reports and deep dives behind the products we feature.
          </p>
          <div className="filter-row">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search posts, tags..."
            />
            <CategoryFilter
              categories={categories}
              value={category}
              onChange={setCategory}
              allLabel="All topics"
            />
            {(query || category) && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setQuery('');
                  setCategory('');
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {loading ? (
            <div className="empty">
              <p>Loading blog posts…</p>
            </div>
          ) : error ? (
            <div className="empty">
              <p>{error}</p>
            </div>
          ) : filtered.length ? (
            <div className="blog-grid">
              {filtered.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>No posts found</h3>
              <p>Try a different search or topic.</p>
              {(query || category) && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setQuery('');
                    setCategory('');
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
