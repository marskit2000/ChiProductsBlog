export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  createdAt: string; // ISO date
  origin: string;
  featured: boolean;
  price: string;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  createdAt: string;
  category: string;
  tags: string[];
  featured: boolean;
}

export interface DataContextType {
  products: Product[];
  blogs: Blog[];
  loading: boolean;
  error: string | null;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<void>;
  updateProduct: (id: string, product: Omit<Product, 'id' | 'createdAt'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addBlog: (blog: Omit<Blog, 'id' | 'createdAt'>) => Promise<void>;
  updateBlog: (id: string, blog: Omit<Blog, 'id' | 'createdAt'>) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
}
