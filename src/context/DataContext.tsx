import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Product, Blog, DataContextType } from '../types';
import * as productsApi from '../api/productsApi';
import * as blogsApi from '../api/blogsApi';

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load the initial data the same way a real app would: fire off requests,
  // await them, and handle failure with try/catch.
  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      setLoading(true);
      setError(null);
      try {
        const [productsResult, blogsResult] = await Promise.all([
          productsApi.fetchProducts(),
          blogsApi.fetchBlogs(),
        ]);
        if (!cancelled) {
          setProducts(productsResult);
          setBlogs(blogsResult);
        }
      } catch (err) {
        console.error('Failed to load site data:', err);
        if (!cancelled) {
          setError('Could not load products and blog posts. Please try again.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadInitialData();
    return () => {
      cancelled = true;
    };
  }, []);

  const addProduct = async (product: Omit<Product, 'id' | 'createdAt'>) => {
    try {
      const created = await productsApi.createProduct(product);
      setProducts((prev) => [created, ...prev]);
    } catch (err) {
      console.error('Failed to add product:', err);
      throw err;
    }
  };

  const updateProduct = async (id: string, product: Omit<Product, 'id' | 'createdAt'>) => {
    try {
      const updated = await productsApi.updateProduct(id, product);
      setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    } catch (err) {
      console.error('Failed to update product:', err);
      throw err;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await productsApi.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Failed to delete product:', err);
      throw err;
    }
  };

  const addBlog = async (blog: Omit<Blog, 'id' | 'createdAt'>) => {
    try {
      const created = await blogsApi.createBlog(blog);
      setBlogs((prev) => [created, ...prev]);
    } catch (err) {
      console.error('Failed to add blog post:', err);
      throw err;
    }
  };

  const updateBlog = async (id: string, blog: Omit<Blog, 'id' | 'createdAt'>) => {
    try {
      const updated = await blogsApi.updateBlog(id, blog);
      setBlogs((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (err) {
      console.error('Failed to update blog post:', err);
      throw err;
    }
  };

  const deleteBlog = async (id: string) => {
    try {
      await blogsApi.deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error('Failed to delete blog post:', err);
      throw err;
    }
  };

  return (
    <DataContext.Provider
      value={{
        products,
        blogs,
        loading,
        error,
        addProduct,
        updateProduct,
        deleteProduct,
        addBlog,
        updateBlog,
        deleteBlog,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataContextType {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used within a DataProvider');
  }
  return ctx;
}
