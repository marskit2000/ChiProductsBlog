import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';

export function Products() {
  const { products, loading, error } = useData();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = !category || p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, query, category]);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">All products</h1>
          <p className="page-subtitle">
            Search and filter the collection of the latest, funniest and most useful products made in China.
          </p>
          <div className="filter-row">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search products, tags or categories..."
            />
            <CategoryFilter
              categories={categories}
              value={category}
              onChange={setCategory}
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
              <p>Loading products…</p>
            </div>
          ) : error ? (
            <div className="empty">
              <p>{error}</p>
            </div>
          ) : filtered.length ? (
            <div className="grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>No products found</h3>
              <p>Try a different search or category.</p>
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
