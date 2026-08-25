import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { FallbackImage } from '../components/FallbackImage';
import { StyleEditor } from '../components/StyleEditor';
import { AdminLogin } from '../components/AdminLogin';
import { ImageUpload } from '../components/ImageUpload';
import { ImageGalleryUpload } from '../components/ImageGalleryUpload';
import { RichEditor } from '../components/RichEditor';
import type { Product, Blog } from '../types';

type Tab = 'product' | 'blog' | 'style';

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

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <p className="card-text">Checking session…</p>
        </div>
      </section>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return <AdminDashboardContent />;
}

function AdminDashboardContent() {
  const { logout } = useAuth();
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
  const [tab, setTab] = useState<Tab>('product');
  const [productSaving, setProductSaving] = useState(false);
  const [productError, setProductError] = useState<string | null>(null);
  const [blogSaving, setBlogSaving] = useState(false);
  const [blogError, setBlogError] = useState<string | null>(null);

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
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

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
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);

  const resetProductForm = () => {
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
      } else {
        await addProduct(product);
      }
      resetProductForm();
    } catch (err) {
      console.error(err);
      setProductError('Could not save the product. Please try again.');
    } finally {
      setProductSaving(false);
    }
  };

  const handleEditProduct = (product: Product) => {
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
  };

  const handleCancelProduct = () => {
    resetProductForm();
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await deleteProduct(id);
    } catch (err) {
      console.error(err);
      setProductError('Could not delete the product. Please try again.');
    }
  };

  const resetBlogForm = () => {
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
      } else {
        await addBlog(blog);
      }
      resetBlogForm();
    } catch (err) {
      console.error(err);
      setBlogError('Could not save the blog post. Please try again.');
    } finally {
      setBlogSaving(false);
    }
  };

  const handleEditBlog = (blog: Blog) => {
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
  };

  const handleCancelBlog = () => {
    resetBlogForm();
  };

  const handleDeleteBlog = async (id: string) => {
    try {
      await deleteBlog(id);
    } catch (err) {
      console.error(err);
      setBlogError('Could not delete the blog post. Please try again.');
    }
  };

  const selectedBlogProducts = products.filter((p) => blogForm.productIds.includes(p.id));

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">Admin dashboard</h1>
            <p className="page-subtitle">Add new products or blog posts and manage the existing collection.</p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={logout}>
            Log out
          </button>
        </div>

        {error && (
          <p className="card-text" style={{ color: 'var(--color-danger)', marginTop: 'var(--space-md)' }}>
            {error}
          </p>
        )}

        <div className="admin-tabs">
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

        {tab === 'product' ? (
          <div className="admin-panel">
            <form className="admin-form form" onSubmit={handleProductSubmit}>
              <h3>{editingProductId ? 'Edit product' : 'Add product'}</h3>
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
                {editingProductId && (
                  <button type="button" className="btn btn-secondary" onClick={handleCancelProduct} disabled={productSaving}>
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="admin-list">
              {loading ? (
                <p className="card-text">Loading products…</p>
              ) : (
                products.map((p) => (
                  <div className="admin-item" key={p.id}>
                    <FallbackImage src={p.image} alt={p.name} title={p.name} category={p.category} type="product" />
                    <div className="admin-item-info">
                      <div className="admin-item-title">{p.name}</div>
                      <div className="admin-item-meta">{p.category} • {p.price} • {formatDate(p.createdAt)} {p.featured && '• Featured'}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleEditProduct(p)}>Edit</button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : tab === 'blog' ? (
          <div className="admin-panel">
            <form className="admin-form form" onSubmit={handleBlogSubmit}>
              <h3>{editingBlogId ? 'Edit blog post' : 'Add blog post'}</h3>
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
                {editingBlogId && (
                  <button type="button" className="btn btn-secondary" onClick={handleCancelBlog} disabled={blogSaving}>
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="admin-list">
              {loading ? (
                <p className="card-text">Loading blog posts…</p>
              ) : (
                blogs.map((b) => (
                  <div className="admin-item" key={b.id}>
                    <FallbackImage src={b.image} alt={b.title} title={b.title} category={b.category} type="blog" />
                    <div className="admin-item-info">
                      <div className="admin-item-title">{b.title}</div>
                      <div className="admin-item-meta">{b.category} • {b.author} • {formatDate(b.createdAt)} {b.featured && '• Featured'}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleEditBlog(b)}>Edit</button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteBlog(b.id)}>Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <StyleEditor />
        )}
      </div>
    </section>
  );
}
