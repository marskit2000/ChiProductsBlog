import type { Blog } from '../types';
import { supabase } from '../lib/supabaseClient';
import { generateId } from './client';

// Row shape as stored in the Supabase "blogs" table (snake_case columns).
interface BlogRow {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  featured: boolean;
  product_ids: string[];
  created_at: string;
}

function fromRow(row: BlogRow): Blog {
  return {
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    image: row.image ?? '',
    author: row.author,
    category: row.category,
    tags: row.tags ?? [],
    featured: row.featured ?? false,
    productIds: row.product_ids ?? [],
    createdAt: row.created_at,
  };
}

export async function fetchBlogs(): Promise<Blog[]> {
  try {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data as BlogRow[]).map(fromRow);
  } catch (error) {
    console.error('fetchBlogs failed:', error);
    throw error;
  }
}

export async function createBlog(input: Omit<Blog, 'id' | 'createdAt'>): Promise<Blog> {
  try {
    const row = {
      id: generateId('b'),
      title: input.title,
      excerpt: input.excerpt,
      content: input.content,
      image: input.image,
      author: input.author,
      category: input.category,
      tags: input.tags,
      featured: input.featured,
      product_ids: input.productIds,
    };
    const { data, error } = await supabase
      .from('blogs')
      .insert(row)
      .select()
      .single();
    if (error) throw error;
    return fromRow(data as BlogRow);
  } catch (error) {
    console.error('createBlog failed:', error);
    throw error;
  }
}

export async function updateBlog(
  id: string,
  input: Omit<Blog, 'id' | 'createdAt'>
): Promise<Blog> {
  try {
    const { data, error } = await supabase
      .from('blogs')
      .update({
        title: input.title,
        excerpt: input.excerpt,
        content: input.content,
        image: input.image,
        author: input.author,
        category: input.category,
        tags: input.tags,
        featured: input.featured,
        product_ids: input.productIds,
      })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return fromRow(data as BlogRow);
  } catch (error) {
    console.error('updateBlog failed:', error);
    throw error;
  }
}

export async function deleteBlog(id: string): Promise<void> {
  try {
    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (error) throw error;
  } catch (error) {
    console.error('deleteBlog failed:', error);
    throw error;
  }
}
