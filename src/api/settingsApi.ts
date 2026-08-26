import { supabase } from '../lib/supabaseClient';
import type { StylePreset } from '../utils/theme';

const THEME_KEY = 'theme';

interface ThemeRow {
  key: string;
  value: StylePreset;
}

export async function fetchSiteTheme(): Promise<StylePreset | null> {
  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', THEME_KEY)
      .single();
    if (error) {
      if (error.code === 'PGRST116') return null; // no rows
      throw error;
    }
    return (data as ThemeRow).value;
  } catch (error) {
    console.error('fetchSiteTheme failed:', error);
    return null;
  }
}

export async function saveSiteTheme(theme: StylePreset): Promise<void> {
  try {
    const { error } = await supabase.from('site_settings').upsert(
      {
        key: THEME_KEY,
        value: theme,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'key' }
    );
    if (error) throw error;
  } catch (error) {
    console.error('saveSiteTheme failed:', error);
    throw error;
  }
}
