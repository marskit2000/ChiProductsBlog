import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { FallbackImage } from '../components/FallbackImage';
import { StyleEditor } from '../components/StyleEditor';
import { AdminLogin } from '../components/AdminLogin';
import { ImageUpload } from '../components/ImageUpload';
import { ImageGalleryUpload } from '../components/ImageGalleryUpload';
import { RichEditor } from '../components/RichEditor';
import { ConfirmModal } from '../components/ConfirmModal';
import type { Product, Blog } from '../types';

type Tab = 'overview' | 'product' | 'blog' | 'style';
type FormState = 'closed' | 'open' | 'closing';
type DeleteTarget = { type: 'product' | 'blog'; id: string; name: string } | null;

const PRODUCT_CATEGORIES = [
  'Gadgets',
  'Smart Living',
  'Lifestyle',
  'Kitchen',
  'Office',
  'Wearables',
  'Toys',
  'Eco',
];

const BLOG_CATEGORIES = ['Trends', 'Lifestyle', 'Health'];

const FORM_TRANSITION_MS = 300;

function parseTags(value: string): string[] {
  return value
    .split(/[,，]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString();
}

export function AdminDashboard() {
  const { isAuthenticated, loading } = useAuth();
  const devBypass = import.meta.env.DEV;

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <p className="card-text">Checking session…</p>
        </div>
      </section>
    );
  }

  if (!isAuthenticated && !devBypass) {
    return <AdminLogin />;
  }

  return <AdminDashboardContent devBypass={devBypass} />;
}

function AdminDashboardContent({ devBypass }: { devBypass: boolean }) {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const authHint = devBypass
    ? ' You are using the dev bypass. Log in normally to save changes.'
    : '';
  const {
    products,
    blogs,
    loading,
    error,
    addProduct,
    updateProduct,
    addBlog,
    updateBlog,
    deleteProduct,
    deleteBlog,
  } = useData();
  const [tab, setTab] = useState<Tab>('overview');

  const [productQuery, setProductQuery] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productFeatured, setProductFeatured] = useState(false);

  const [blogQuery, setBlogQuery] = useState('');
  const [blogCategory, setBlogCategory] = useState('');
  const [blogFeatured, setBlogFeatured] = useState(false);

  const [productSaving, setProductSaving] = useState(false);
  const [productError, setProductError] = useState<string | null>(null);
  const [blogSaving, setBlogSaving] = useState(false);
  const [blogError, setBlogError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);

  const [productFormState, setProductFormState] = useState<FormState>('closed');
  const [blogFormState, setBlogFormState] = useState<FormState>('closed');

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);

  const [productForm, setProductForm] = useState({
    name: '',
    tagline: '',
    description: '',
    category: PRODUCT_CATEGORIES[0],
    tags: '',
    price: '',
    origin: 'Made in China',
    image: '',
    gallery: [] as string[],
    featured: false,
  });

  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: BLOG_CATEGORIES[0],
    tags: '',
    author: 'ProductsBlog Team',
    image: '',
    featured: false,
    productIds: [] as string[],
  });

  const clearProductForm = () => {
    setProductForm({
      name: '',
      tagline: '',
      description: '',
      category: PRODUCT_CATEGORIES[0],
      tags: '',
      price: '',
      origin: 'Made in China',
      image: '',
      gallery: [],
      featured: false,
    });
    setEditingProductId(null);
    setProductFormState('closed');
    setProductError(null);
  };

  const openProductAdd = () => {
    clearProductForm();
    setProductFormState('open');
  };

  const openProductEdit = (product: Product) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      tagline: product.tagline,
      description: product.description,
      category: product.category,
      tags: product.tags.join(', '),
      price: product.price,
      origin: product.origin,
      image: product.image,
      gallery: product.gallery,
      featured: product.featured,
    });
    setProductFormState('open');
  };

  const closeProductForm = () => {
    if (productFormState === 'closing') return;
    setProductFormState('closing');
    setTimeout(() => {
      clearProductForm();
    }, FORM_TRANSITION_MS);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const product: Omit<Product, 'id' | 'createdAt'> = {
      ...productForm,
      tags: parseTags(productForm.tags),
      price: productForm.price || 'TBA',
    };
    setProductSaving(true);
    setProductError(null);
    try {
      if (editingProductId) {
        await updateProduct(editingProductId, product);
        showToast('Product updated successfully');
      } else {
        await addProduct(product);
        showToast('Product added successfully');
      }
      closeProductForm();
    } catch (err) {
      console.error(err);
      setProductError(`Could not save the product.${authHint}`);
      showToast(devBypass ? 'Log in normally to save changes' : 'Could not save the product', 'error');
    } finally {
      setProductSaving(false);
    }
  };

  const handleDeleteProduct = (product: Product) => {
    setDeleteTarget({ type: 'product', id: product.id, name: product.name });
  };

  const confirmDeleteProduct = async () => {
    if (!deleteTarget || deleteTarget.type !== 'product') return;
    try {
      await deleteProduct(deleteTarget.id);
      setDeleteTarget(null);
      showToast('Product deleted successfully');
    } catch (err) {
      console.error(err);
      setProductError(`Could not delete the product.${authHint}`);
      showToast(devBypass ? 'Log in normally to delete items' : 'Could not delete the product', 'error');
    }
  };

  const clearBlogForm = () => {
    setBlogForm({
      title: '',
      excerpt: '',
      content: '',
      category: BLOG_CATEGORIES[0],
      tags: '',
      author: 'ProductsBlog Team',
      image: '',
      featured: false,
      productIds: [],
    });
    setEditingBlogId(null);
    setBlogFormState('closed');
    setBlogError(null);
  };

  const openBlogAdd = () => {
    clearBlogForm();
    setBlogFormState('open');
  };

  const openBlogEdit = (blog: Blog) => {
    setEditingBlogId(blog.id);
    setBlogForm({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      tags: blog.tags.join(', '),
      author: blog.author,
      image: blog.image,
      featured: blog.featured,
      productIds: blog.productIds,
    });
    setBlogFormState('open');
  };

  const closeBlogForm = () => {
    if (blogFormState === 'closing') return;
    setBlogFormState('closing');
    setTimeout(() => {
      clearBlogForm();
    }, FORM_TRANSITION_MS);
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const blog: Omit<Blog, 'id' | 'createdAt'> = {
      ...blogForm,
      tags: parseTags(blogForm.tags),
    };
    setBlogSaving(true);
    setBlogError(null);
    try {
      if (editingBlogId) {
        await updateBlog(editingBlogId, blog);
        showToast('Blog post updated successfully');
      } else {
        await addBlog(blog);
        showToast('Blog post added successfully');
      }
      closeBlogForm();
    } catch (err) {
      console.error(err);
      setBlogError(`Could not save the blog post.${authHint}`);
      showToast(devBypass ? 'Log in normally to save changes' : 'Could not save the blog post', 'error');
    } finally {
      setBlogSaving(false);
    }
  };

  const handleDeleteBlog = (blog: Blog) => {
    setDeleteTarget({ type: 'blog', id: blog.id, name: blog.title });
  };

  const confirmDeleteBlog = async () => {
    if (!deleteTarget || deleteTarget.type !== 'blog') return;
    try {
      await deleteBlog(deleteTarget.id);
      setDeleteTarget(null);
      showToast('Blog post deleted successfully');
    } catch (err) {
      console.error(err);
      setBlogError(`Could not delete the blog post.${authHint}`);
      showToast(devBypass ? 'Log in normally to delete items' : 'Could not delete the blog post', 'error');
    }
  };

  const selectedBlogProducts = products.filter((p) => blogForm.productIds.includes(p.id));

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = !productCategory || p.category === productCategory;
      const matchesFeatured = !productFeatured || p.featured;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesFeatured && matchesQuery;
    });
  }, [products, productQuery, productCategory, productFeatured]);

  const filteredBlogs = useMemo(() => {
    const q = blogQuery.trim().toLowerCase();
    return blogs.filter((b) => {
      const matchesCategory = !blogCategory || b.category === blogCategory;
      const matchesFeatured = !blogFeatured || b.featured;
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesFeatured && matchesQuery;
    });
  }, [blogs, blogQuery, blogCategory, blogFeatured]);

  const stats = useMemo(() => {
    const featuredProducts = products.filter((p) => p.featured).length;
    const featuredBlogs = blogs.filter((b) => b.featured).length;
    const categoryCounts = PRODUCT_CATEGORIES.map((c) => ({
      category: c,
      count: products.filter((p) => p.category === c).length,
    })).filter((c) => c.count > 0);
    const blogCategoryCounts = BLOG_CATEGORIES.map((c) => ({
      category: c,
      count: blogs.filter((b) => b.category === c).length,
    })).filter((c) => c.count > 0);
    const lastProduct = [...products].sort(
      (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)
    )[0];
    const lastBlog = [...blogs].sort(
      (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)
    )[0];
    return {
      products: products.length,
      blogs: blogs.length,
      featuredProducts,
      featuredBlogs,
      categoryCounts,
      blogCategoryCounts,
      lastProduct,
      lastBlog,
    };
  }, [products, blogs]);

  const productFormClass = `admin-form-roller ${
    productFormState === 'open' ? 'open' : productFormState === 'closing' ? 'closing' : ''
  }`;
  const blogFormClass = `admin-form-roller ${
    blogFormState === 'open' ? 'open' : blogFormState === 'closing' ? 'closing' : ''
  }`;

  const productFormFields = (key: string) => (
    <form key={key} className="admin-form form" onSubmit={handleProductSubmit}>
      <h3 className="form-title">{editingProductId ? 'Edit product' : 'Add product'}</h3>
      <div className="form-group">
        <label className="form-label" htmlFor="p-name">Name</label>
        <input id="p-name" className="form-input" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} required />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="p-tagline">Tagline</label>
        <input id="p-tagline" className="form-input" value={productForm.tagline} onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="p-desc">Description</label>
        <textarea id="p-desc" className="form-textarea" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} required />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="p-category">Category</label>
        <select id="p-category" className="form-select" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}>
          {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="p-tags">Tags (comma separated)</label>
        <input id="p-tags" className="form-input" value={productForm.tags} onChange={(e) => setProductForm({ ...productForm, tags: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="p-price">Price</label>
        <input id="p-price" className="form-input" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="p-origin">Origin</label>
        <input id="p-origin" className="form-input" value={productForm.origin} onChange={(e) => setProductForm({ ...productForm, origin: e.target.value })} />
      </div>
      <div className="form-group">
        <ImageUpload
          value={productForm.image}
          folder="products"
          title={productForm.name}
          category={productForm.category}
          onChange={(image) => setProductForm({ ...productForm, image })}
        />
      </div>
      <div className="form-group">
        <ImageGalleryUpload
          images={productForm.gallery}
          title={productForm.name}
          category={productForm.category}
          onChange={(gallery) => setProductForm({ ...productForm, gallery })}
        />
      </div>
      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
        <input type="checkbox" checked={productForm.featured} onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })} />
        Featured on home
      </label>
      {productError && (
        <p className="card-text" style={{ color: 'var(--color-danger)' }}>
          {productError}
        </p>
      )}
      <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
        <button type="submit" className="btn btn-primary" disabled={productSaving}>
          {productSaving ? 'Saving…' : editingProductId ? 'Save changes' : 'Add product'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={closeProductForm} disabled={productSaving}>
          Cancel
        </button>
      </div>
    </form>
  );

  const blogFormFields = (key: string) => (
    <form key={key} className="admin-form form" onSubmit={handleBlogSubmit}>
      <h3 className="form-title">{editingBlogId ? 'Edit blog post' : 'Add blog post'}</h3>
      <div className="form-group">
        <label className="form-label" htmlFor="b-title">Title</label>
        <input id="b-title" className="form-input" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} required />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="b-excerpt">Excerpt</label>
        <input id="b-excerpt" className="form-input" value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="b-content">Content</label>
        <RichEditor
          value={blogForm.content}
          onChange={(content) => setBlogForm({ ...blogForm, content })}
          productImages={selectedBlogProducts.flatMap((p) =>
            [p.image, ...p.gallery]
              .filter(Boolean)
              .map((src, i) => ({
                src,
                name: `${p.name}${i > 0 ? ` ${i + 1}` : ''}`,
                category: p.category,
              }))
          )}
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="b-category">Category</label>
        <select id="b-category" className="form-select" value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}>
          {BLOG_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="b-tags">Tags (comma separated)</label>
        <input id="b-tags" className="form-input" value={blogForm.tags} onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="b-author">Author</label>
        <input id="b-author" className="form-input" value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} />
      </div>
      <div className="form-group">
        <ImageUpload
          value={blogForm.image}
          folder="blogs"
          title={blogForm.title}
          category={blogForm.category}
          onChange={(image) => setBlogForm({ ...blogForm, image })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Related products</label>
        <div className="admin-product-picker">
          {products.map((p) => (
            <label key={p.id} className="admin-product-option">
              <input
                type="checkbox"
                checked={blogForm.productIds.includes(p.id)}
                onChange={(e) => {
                  const next = e.target.checked
                    ? [...blogForm.productIds, p.id]
                    : blogForm.productIds.filter((id) => id !== p.id);
                  setBlogForm({ ...blogForm, productIds: next });
                }}
              />
              <FallbackImage
                src={p.image}
                alt={p.name}
                title={p.name}
                category={p.category}
                type="product"
                className="admin-product-thumb"
              />
              <span className="admin-product-name">{p.name}</span>
            </label>
          ))}
        </div>

        {selectedBlogProducts.length > 0 && (
          <div className="blog-product-images">
            <p className="form-label" style={{ marginTop: 'var(--space-md)' }}>Click a product image to use it as the blog cover:</p>
            <div className="blog-product-image-grid">
              {selectedBlogProducts.flatMap((p) =>
                [p.image, ...p.gallery].filter(Boolean).map((src, i) => (
                  <button
                    key={`${p.id}-${src}`}
                    type="button"
                    className="blog-product-image-btn"
                    onClick={() => setBlogForm({ ...blogForm, image: src })}
                    title={`Use image ${i + 1} from ${p.name}`}
                  >
                    <FallbackImage
                      src={src}
                      alt={`${p.name} ${i + 1}`}
                      title={p.name}
                      category={p.category}
                      type="product"
                      className="card-image"
                    />
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
        <input type="checkbox" checked={blogForm.featured} onChange={(e) => setBlogForm({ ...blogForm, featured: e.target.checked })} />
        Featured in homepage carousel
      </label>
      {blogError && (
        <p className="card-text" style={{ color: 'var(--color-danger)' }}>
          {blogError}
        </p>
      )}
      <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
        <button type="submit" className="btn btn-primary" disabled={blogSaving}>
          {blogSaving ? 'Saving…' : editingBlogId ? 'Save changes' : 'Add blog post'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={closeBlogForm} disabled={blogSaving}>
          Cancel
        </button>
      </div>
    </form>
  );

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">Admin dashboard</h1>
            <p className="page-subtitle">Add new products or blog posts and manage the existing collection.</p>
          </div>
          {!devBypass && (
            <button type="button" className="btn btn-secondary" onClick={logout}>
              Log out
            </button>
          )}
        </div>

        {devBypass && (
          <div className="dev-auth-banner" role="alert">
            <strong>Dev mode:</strong> authentication is bypassed. Writes still require a real
            Supabase session, so add/edit/delete may fail until you log in normally.
          </div>
        )}

        {error && (
          <p className="card-text" style={{ color: 'var(--color-danger)', marginTop: 'var(--space-md)' }}>
            {error}
          </p>
        )}

        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${tab === 'overview' ? 'active' : ''}`}
            onClick={() => setTab('overview')}
          >
            Overview
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === 'product' ? 'active' : ''}`}
            onClick={() => setTab('product')}
          >
            Products
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === 'blog' ? 'active' : ''}`}
            onClick={() => setTab('blog')}
          >
            Blog posts
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === 'style' ? 'active' : ''}`}
            onClick={() => setTab('style')}
          >
            Style
          </button>
        </div>

        {tab === 'overview' ? (
          <div className="admin-panel">
            {loading ? (
              <p className="card-text">Loading dashboard…</p>
            ) : (
              <>
                <div className="overview-grid">
                  <div className="overview-card">
                    <span className="overview-value">{stats.products}</span>
                    <span className="overview-label">Products</span>
                    <span className="overview-meta">{stats.featuredProducts} featured</span>
                  </div>
                  <div className="overview-card">
                    <span className="overview-value">{stats.blogs}</span>
                    <span className="overview-label">Blog posts</span>
                    <span className="overview-meta">{stats.featuredBlogs} featured</span>
                  </div>
                  <div className="overview-card">
                    <span className="overview-value">{stats.featuredProducts + stats.featuredBlogs}</span>
                    <span className="overview-label">Featured items</span>
                    <span className="overview-meta">on homepage</span>
                  </div>
                </div>

                <div className="overview-sections">
                  <div className="overview-section">
                    <h3>Quick actions</h3>
                    <div className="overview-actions">
                      <button type="button" className="btn btn-primary" onClick={() => { setTab('product'); openProductAdd(); }}>
                        + Add product
                      </button>
                      <button type="button" className="btn btn-primary" onClick={() => { setTab('blog'); openBlogAdd(); }}>
                        + Add blog post
                      </button>
                      <button type="button" className="btn btn-secondary" onClick={() => setTab('style')}>
                        Edit theme
                      </button>
                    </div>
                  </div>

                  <div className="overview-section">
                    <h3>Latest additions</h3>
                    <div className="overview-latest">
                      {stats.lastProduct && (
                        <div className="overview-latest-item">
                          <FallbackImage src={stats.lastProduct.image} alt={stats.lastProduct.name} title={stats.lastProduct.name} category={stats.lastProduct.category} type="product" />
                          <div>
                            <div className="overview-latest-title">{stats.lastProduct.name}</div>
                            <div className="overview-latest-meta">Product • {formatDate(stats.lastProduct.createdAt)}</div>
                          </div>
                        </div>
                      )}
                      {stats.lastBlog && (
                        <div className="overview-latest-item">
                          <FallbackImage src={stats.lastBlog.image} alt={stats.lastBlog.title} title={stats.lastBlog.title} category={stats.lastBlog.category} type="blog" />
                          <div>
                            <div className="overview-latest-title">{stats.lastBlog.title}</div>
                            <div className="overview-latest-meta">Blog post • {formatDate(stats.lastBlog.createdAt)}</div>
                          </div>
                        </div>
                      )}
                      {!stats.lastProduct && !stats.lastBlog && (
                        <p className="card-text">No products or blog posts yet.</p>
                      )}
                    </div>
                  </div>

                  <div className="overview-section">
                    <h3>Categories</h3>
                    <div className="overview-categories">
                      <div>
                        <h4>Products</h4>
                        {stats.categoryCounts.length === 0 ? (
                          <p className="card-text">No products yet.</p>
                        ) : (
                          <ul>
                            {stats.categoryCounts.map((c) => (
                              <li key={c.category}>
                                <span>{c.category}</span>
                                <span className="overview-category-count">{c.count}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div>
                        <h4>Blog posts</h4>
                        {stats.blogCategoryCounts.length === 0 ? (
                          <p className="card-text">No blog posts yet.</p>
                        ) : (
                          <ul>
                            {stats.blogCategoryCounts.map((c) => (
                              <li key={c.category}>
                                <span>{c.category}</span>
                                <span className="overview-category-count">{c.count}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : tab === 'product' ? (
          <div className="admin-panel">
            <div className="admin-list">
              {loading ? (
                <p className="card-text">Loading products…</p>
              ) : (
                <>
                  <div className="admin-list-header">
                    <h3>
                      Products <span className="admin-count">({filteredProducts.length})</span>
                    </h3>
                    <button type="button" className="btn btn-primary" onClick={openProductAdd}>
                      + Add product
                    </button>
                  </div>

                  <div className="admin-filters">
                    <input
                      type="search"
                      className="search-bar"
                      placeholder="Search products by name, tagline or tag..."
                      value={productQuery}
                      onChange={(e) => setProductQuery(e.target.value)}
                    />
                    <select
                      className="filter-select"
                      value={productCategory}
                      onChange={(e) => setProductCategory(e.target.value)}
                    >
                      <option value="">All categories</option>
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <label className="admin-filter-toggle">
                      <input
                        type="checkbox"
                        checked={productFeatured}
                        onChange={(e) => setProductFeatured(e.target.checked)}
                      />
                      Featured only
                    </label>
                    {(productQuery || productCategory || productFeatured) && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setProductQuery('');
                          setProductCategory('');
                          setProductFeatured(false);
                        }}
                      >
                        Clear filters
                      </button>
                    )}
                  </div>

                  {productFormState !== 'closed' && !editingProductId && (
                    <div className={productFormClass}>
                      {productFormFields('product-add-form')}
                    </div>
                  )}

                  {products.length === 0 ? (
                    <div className="admin-empty">
                      <p>No products yet.</p>
                      <button type="button" className="btn btn-primary btn-sm" onClick={openProductAdd}>
                        + Add your first product
                      </button>
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <div className="admin-empty">
                      <p>No products match your filters.</p>
                      {(productQuery || productCategory || productFeatured) && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setProductQuery('');
                            setProductCategory('');
                            setProductFeatured(false);
                          }}
                        >
                          Clear filters
                        </button>
                      )}
                    </div>
                  ) : (
                    filteredProducts.map((p) => (
                    <div key={p.id}>
                      <div className="admin-item">
                        <FallbackImage src={p.image} alt={p.name} title={p.name} category={p.category} type="product" />
                        <div className="admin-item-info">
                          <div className="admin-item-title">{p.name}</div>
                          <div className="admin-item-meta">{p.category} • {p.price} • {formatDate(p.createdAt)} {p.featured && '• Featured'}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => openProductEdit(p)}>Edit</button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p)}>Delete</button>
                        </div>
                      </div>
                      {productFormState !== 'closed' && editingProductId === p.id && (
                        <div className={productFormClass}>
                          {productFormFields(`product-edit-form-${p.id}`)}
                        </div>
                      )}
                    </div>
                  )))}
                </>
              )}
            </div>
          </div>
        ) : tab === 'blog' ? (
          <div className="admin-panel">
            <div className="admin-list">
              {loading ? (
                <p className="card-text">Loading blog posts…</p>
              ) : (
                <>
                  <div className="admin-list-header">
                    <h3>
                      Blog posts <span className="admin-count">({filteredBlogs.length})</span>
                    </h3>
                    <button type="button" className="btn btn-primary" onClick={openBlogAdd}>
                      + Add blog post
                    </button>
                  </div>

                  <div className="admin-filters">
                    <input
                      type="search"
                      className="search-bar"
                      placeholder="Search posts by title, excerpt or tag..."
                      value={blogQuery}
                      onChange={(e) => setBlogQuery(e.target.value)}
                    />
                    <select
                      className="filter-select"
                      value={blogCategory}
                      onChange={(e) => setBlogCategory(e.target.value)}
                    >
                      <option value="">All categories</option>
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <label className="admin-filter-toggle">
                      <input
                        type="checkbox"
                        checked={blogFeatured}
                        onChange={(e) => setBlogFeatured(e.target.checked)}
                      />
                      Featured only
                    </label>
                    {(blogQuery || blogCategory || blogFeatured) && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setBlogQuery('');
                          setBlogCategory('');
                          setBlogFeatured(false);
                        }}
                      >
                        Clear filters
                      </button>
                    )}
                  </div>

                  {blogFormState !== 'closed' && !editingBlogId && (
                    <div className={blogFormClass}>
                      {blogFormFields('blog-add-form')}
                    </div>
                  )}

                  {blogs.length === 0 ? (
                    <div className="admin-empty">
                      <p>No blog posts yet.</p>
                      <button type="button" className="btn btn-primary btn-sm" onClick={openBlogAdd}>
                        + Add your first blog post
                      </button>
                    </div>
                  ) : filteredBlogs.length === 0 ? (
                    <div className="admin-empty">
                      <p>No blog posts match your filters.</p>
                      {(blogQuery || blogCategory || blogFeatured) && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setBlogQuery('');
                            setBlogCategory('');
                            setBlogFeatured(false);
                          }}
                        >
                          Clear filters
                        </button>
                      )}
                    </div>
                  ) : (
                    filteredBlogs.map((b) => (
                    <div key={b.id}>
                      <div className="admin-item">
                        <FallbackImage src={b.image} alt={b.title} title={b.title} category={b.category} type="blog" />
                        <div className="admin-item-info">
                          <div className="admin-item-title">{b.title}</div>
                          <div className="admin-item-meta">{b.category} • {b.author} • {formatDate(b.createdAt)} {b.featured && '• Featured'}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => openBlogEdit(b)}>Edit</button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteBlog(b)}>Delete</button>
                        </div>
                      </div>
                      {blogFormState !== 'closed' && editingBlogId === b.id && (
                        <div className={blogFormClass}>
                          {blogFormFields(`blog-edit-form-${b.id}`)}
                        </div>
                      )}
                    </div>
                  )))}
                </>
              )}
            </div>
          </div>
        ) : (
          <StyleEditor />
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        title={`Delete ${deleteTarget?.type === 'product' ? 'product' : 'blog post'}?`}
        message={`Are you sure you want to delete "${deleteTarget?.name ?? ''}"? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget?.type === 'product') {
            confirmDeleteProduct();
          } else if (deleteTarget?.type === 'blog') {
            confirmDeleteBlog();
          }
        }}
      />
    </section>
  );
}
