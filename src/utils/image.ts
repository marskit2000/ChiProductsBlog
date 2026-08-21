const categoryPalette: Record<string, [string, string]> = {
  Gadgets: ['#0c4a6e', '#22d3ee'],
  'Smart Living': ['#1e1b4b', '#6366f1'],
  Lifestyle: ['#4a044e', '#f472b6'],
  Kitchen: ['#7c2d12', '#fb923c'],
  Office: ['#064e3b', '#34d399'],
  Wearables: ['#4c0519', '#f43f5e'],
  Toys: ['#0f766e', '#2dd4bf'],
  Eco: ['#14532d', '#86efac'],
  Trends: ['#1e3a8a', '#60a5fa'],
  Health: ['#701a75', '#d946ef'],
};

const defaultPalette: [string, string] = ['#0f172a', '#38bdf8'];

function initials(text: string, count = 2): string {
  const words = text.split(/\s+/).filter(Boolean);
  const chars = words.slice(0, count).map((w) => w[0]?.toUpperCase() ?? '');
  return chars.join('') || 'PB';
}

function makeSvg(title: string, category: string, label: string): string {
  const [c1, c2] = categoryPalette[category] ?? defaultPalette;
  const text = initials(title);
  const safeTitle = title.replace(/[<>&]/g, '');
  const safeCategory = category.replace(/[<>&]/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <rect width="100%" height="100%" fill="url(#grid)"/>
      <circle cx="500" cy="100" r="120" fill="rgba(255,255,255,0.06)" filter="blur(40px)"/>
      <circle cx="100" cy="320" r="100" fill="rgba(0,0,0,0.12)" filter="blur(40px)"/>
      <text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="96" font-weight="800" font-family="system-ui, sans-serif" letter-spacing="-2">${text}</text>
      <text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-size="16" font-weight="600" font-family="system-ui, sans-serif" letter-spacing="3">${label}</text>
      <text x="50%" y="72%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="14" font-family="system-ui, sans-serif">${safeCategory} • ${safeTitle}</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export function getProductImage(name: string, category: string): string {
  return makeSvg(name, category, 'PRODUCT');
}

export function getBlogImage(title: string, category: string): string {
  return makeSvg(title, category, 'BLOG');
}
