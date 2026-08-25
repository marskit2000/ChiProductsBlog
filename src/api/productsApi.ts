import type { Product } from '../types';
import { supabase } from '../lib/supabaseClient';
import { generateId } from './client';

// Row shape as stored in the Supabase "products" table (snake_case columns).
interface ProductRow {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  origin: string;
  featured: boolean;
  price: string;
  gallery: string[];
  created_at: string;
}

function fromRow(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    image: row.image ?? '',
    gallery: row.gallery ?? [],
    category: row.category,
    tags: row.tags ?? [],
    origin: row.origin,
    featured: row.featured,
    price: row.price,
    createdAt: row.created_at,
  };
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data as ProductRow[]).map(fromRow);
  } catch (error) {
    console.error('fetchProducts failed:', error);
    throw error;
  }
}

export async function createProduct(
  input: Omit<Product, 'id' | 'createdAt'>
): Promise<Product> {
  try {
    const row = {
      id: generateId('p'),
      name: input.name,
      tagline: input.tagline,
      description: input.description,
      image: input.image,
      category: input.category,
      tags: input.tags,
      origin: input.origin,
      featured: input.featured,
      price: input.price,
      gallery: input.gallery,
    };
    const { data, error } = await supabase
      .from('products')
      .insert(row)
      .select()
      .single();
    if (error) throw error;
    return fromRow(data as ProductRow);
  } catch (error) {
    console.error('createProduct failed:', error);
    throw error;
  }
}

export async function updateProduct(
  id: string,
  input: Omit<Product, 'id' | 'createdAt'>
): Promise<Product> {
  try {
    const { data, error } = await supabase
      .from('products')
      .update({
        name: input.name,
        tagline: input.tagline,
        description: input.description,
        image: input.image,
        category: input.category,
        tags: input.tags,
        origin: input.origin,
        featured: input.featured,
        price: input.price,
        gallery: input.gallery,
      })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return fromRow(data as ProductRow);
  } catch (error) {
    console.error('updateProduct failed:', error);
    throw error;
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
  } catch (error) {
    console.error('deleteProduct failed:', error);
    throw error;
  }
}
