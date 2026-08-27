const STYLES_STORAGE_KEY = 'pb-style-presets';
const ACTIVE_STYLE_KEY = 'pb-active-style';
const LIGHT_SEEDED_KEY = 'pb-light-style-seeded';
const ANCIENT_SEEDED_KEY = 'pb-ancient-style-seeded';

export type TokenType = 'color' | 'text';

export type Token = {
  name: string;
  label: string;
  type: TokenType;
};

export interface StylePreset {
  id: string;
  name: string;
  values: Record<string, string>;
}

export const THEME_TOKENS: Token[] = [
  { name: '--color-bg', label: 'Page background', type: 'color' },
  { name: '--color-surface', label: 'Surface base', type: 'color' },
  { name: '--color-surface-2', label: 'Card background', type: 'color' },
  { name: '--color-surface-3', label: 'Elevated surface', type: 'color' },
  { name: '--color-text', label: 'Primary text', type: 'color' },
  { name: '--color-text-muted', label: 'Muted text', type: 'color' },
  { name: '--color-primary', label: 'Primary accent', type: 'color' },
  { name: '--color-primary-2', label: 'Primary accent alt', type: 'color' },
  { name: '--color-secondary', label: 'Secondary accent', type: 'color' },
  { name: '--color-secondary-2', label: 'Secondary accent alt', type: 'color' },
  { name: '--color-accent', label: 'Highlight', type: 'color' },
  { name: '--color-accent-2', label: 'Highlight alt', type: 'color' },
  { name: '--color-success', label: 'Success', type: 'color' },
  { name: '--color-warning', label: 'Warning', type: 'color' },
  { name: '--color-danger', label: 'Danger', type: 'color' },
  { name: '--radius-lg', label: 'Large corner radius', type: 'text' },
  { name: '--radius-md', label: 'Medium corner radius', type: 'text' },
];

function rgbToHex(rgb: string): string {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return rgb;
  const [, r, g, b] = match;
  return (
    '#' +
    [r, g, b]
      .map((n) => parseInt(n, 10).toString(16).padStart(2, '0'))
      .join('')
  );
}

export function toHexOrRaw(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('#')) return trimmed.slice(0, 7);
  if (trimmed.startsWith('rgb')) return rgbToHex(trimmed);
  return trimmed;
}

export function getCssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function setCssVar(name: string, value: string): void {
  document.documentElement.style.setProperty(name, value);
}

export function applyStyleValues(values: Record<string, string>): void {
  Object.entries(values).forEach(([name, value]) => setCssVar(name, value));
}

export function readCurrentTokens(): Record<string, string> {
  const tokens: Record<string, string> = {};
  THEME_TOKENS.forEach(({ name, type }) => {
    const raw = getCssVar(name);
    tokens[name] = type === 'color' ? toHexOrRaw(raw) : raw;
  });
  return tokens;
}

function newId(): string {
  return `style-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createDefaultStyle(name = 'Style 1'): StylePreset {
  return { id: newId(), name, values: readCurrentTokens() };
}

// The original dark site theme.
export const DARK_STYLE_VALUES: Record<string, string> = {
  '--color-bg': '#05070a',
  '--color-surface': '#0f1218',
  '--color-surface-2': '#161b24',
  '--color-surface-3': '#1e2532',
  '--color-text': '#e2e8f0',
  '--color-text-muted': '#94a3b8',
  '--color-primary': '#22d3ee',
  '--color-primary-2': '#06b6d4',
  '--color-secondary': '#a78bfa',
  '--color-secondary-2': '#8b5cf6',
  '--color-accent': '#f472b6',
  '--color-accent-2': '#ec4899',
  '--color-success': '#34d399',
  '--color-warning': '#fbbf24',
  '--color-danger': '#f87171',
  '--radius-lg': '1rem',
  '--radius-md': '0.75rem',
};

export function createDarkStyle(name = 'Dark Mode'): StylePreset {
  return { id: newId(), name, values: { ...DARK_STYLE_VALUES } };
}

// A palette inspired by ancient Chinese imperial aesthetics: lacquered wood,
// cinnabar red (朱红), imperial gold, jade green and rice-paper parchment.
export const ANCIENT_CHINESE_STYLE_VALUES: Record<string, string> = {
  '--color-bg': '#140f0c',
  '--color-surface': '#1f1712',
  '--color-surface-2': '#2a1f18',
  '--color-surface-3': '#3a2b20',
  '--color-text': '#f3e3c3',
  '--color-text-muted': '#c7a97a',
  '--color-primary': '#b6122c',
  '--color-primary-2': '#7a0d1f',
  '--color-secondary': '#d4af37',
  '--color-secondary-2': '#a8842c',
  '--color-accent': '#2f6f4e',
  '--color-accent-2': '#1d4a34',
  '--color-success': '#3f7d52',
  '--color-warning': '#d4af37',
  '--color-danger': '#7a0d1f',
  '--radius-lg': '0.25rem',
  '--radius-md': '0.15rem',
};

export function createAncientChineseStyle(): StylePreset {
  return { id: newId(), name: 'Ancient Chinese', values: { ...ANCIENT_CHINESE_STYLE_VALUES } };
}

// A clean light mode: white surfaces, slate text, and modern blue/purple accents.
export const LIGHT_STYLE_VALUES: Record<string, string> = {
  '--color-bg': '#f8fafc',
  '--color-surface': '#ffffff',
  '--color-surface-2': '#f1f5f9',
  '--color-surface-3': '#e2e8f0',
  '--color-text': '#0f172a',
  '--color-text-muted': '#64748b',
  '--color-primary': '#2563eb',
  '--color-primary-2': '#1d4ed8',
  '--color-secondary': '#7c3aed',
  '--color-secondary-2': '#6d28d9',
  '--color-accent': '#db2777',
  '--color-accent-2': '#be185d',
  '--color-success': '#16a34a',
  '--color-warning': '#d97706',
  '--color-danger': '#dc2626',
  '--radius-lg': '1rem',
  '--radius-md': '0.75rem',
};

export function createLightStyle(): StylePreset {
  return { id: newId(), name: 'Light Mode', values: { ...LIGHT_STYLE_VALUES } };
}

export function hasSeededLightStyle(): boolean {
  return localStorage.getItem(LIGHT_SEEDED_KEY) === '1';
}

export function markLightStyleSeeded(): void {
  localStorage.setItem(LIGHT_SEEDED_KEY, '1');
}

export function hasSeededAncientStyle(): boolean {
  return localStorage.getItem(ANCIENT_SEEDED_KEY) === '1';
}

export function markAncientStyleSeeded(): void {
  localStorage.setItem(ANCIENT_SEEDED_KEY, '1');
}

export function loadStyles(): StylePreset[] {
  try {
    const raw = localStorage.getItem(STYLES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StylePreset[]) : [];
  } catch {
    return [];
  }
}

export function saveStyles(styles: StylePreset[]): void {
  localStorage.setItem(STYLES_STORAGE_KEY, JSON.stringify(styles));
}

export function loadActiveStyleId(): string | null {
  return localStorage.getItem(ACTIVE_STYLE_KEY);
}

export function saveActiveStyleId(id: string): void {
  localStorage.setItem(ACTIVE_STYLE_KEY, id);
}

export function loadAndApplyActiveStyle(): StylePreset | null {
  const styles = loadStyles();
  const activeId = loadActiveStyleId();
  const active = styles.find((s) => s.id === activeId) ?? styles[0] ?? null;
  if (active) {
    applyStyleValues(active.values);
    saveActiveStyleId(active.id);
  }
  return active;
}

export function clearThemeOverrides(): void {
  localStorage.removeItem(STYLES_STORAGE_KEY);
  localStorage.removeItem(ACTIVE_STYLE_KEY);
  THEME_TOKENS.forEach(({ name }) => document.documentElement.style.removeProperty(name));
}
