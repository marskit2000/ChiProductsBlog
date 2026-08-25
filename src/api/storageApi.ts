import { supabase } from '../lib/supabaseClient';

export async function uploadImage(
  file: File,
  folder: 'products' | 'blogs'
): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'png';
  const safeExt = /^[a-z0-9]+$/.test(ext) ? ext : 'png';
  const random = Math.random().toString(36).slice(2, 8);
  const path = `${folder}/${Date.now().toString(36)}-${random}.${safeExt}`;

  const { error } = await supabase.storage
    .from('images')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) {
    console.error('uploadImage failed:', error);
    throw error;
  }

  const { data } = supabase.storage.from('images').getPublicUrl(path);
  return data.publicUrl;
}
