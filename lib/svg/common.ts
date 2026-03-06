
export const THEME = {
  bgDark: "#09090b",
  bgCard: "#0f0f14",
  bgSurface: "#17171e",

  borderSubtle: "rgba(255, 255, 255, 0.06)",
  borderMedium: "rgba(255, 255, 255, 0.1)",

  text: "#f0f0f3", 
  textSecondary: "#a1a1aa",
  textMuted: "#71717a",
  textFaint: "#52525b",

  accent: "#8b5cf6",
  accentLight: "#a78bfa",
  accentMuted: "rgba(139, 92, 246, 0.15)",
  accentGlow: "rgba(139, 92, 246, 0.08)",

  green: "#22c55e",
  greenMuted: "rgba(34, 197, 94, 0.15)",
  red: "#ef4444",
  redMuted: "rgba(239, 68, 68, 0.15)",
  orange: "#f59e0b",
  orangeMuted: "rgba(245, 158, 11, 0.15)",
  blue: "#3b82f6",
  blueMuted: "rgba(59, 130, 246, 0.15)",

  fontSans:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontMono: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
};

const FONT_IMPORT = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap');
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;display=swap');
`;

function svgDefs(width: number, height: number, id: string): string {
  return `
  <defs>
    <!-- Grain texture -->
    <filter id="grain-${id}">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncA type="linear" slope="0.03" />
      </feComponentTransfer>
      <feBlend in="SourceGraphic" mode="overlay" />
    </filter>

    <!-- Background gradient -->
    <linearGradient id="bgGrad-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${THEME.bgDark}" />
      <stop offset="100%" stop-color="${THEME.bgCard}" />
    </linearGradient>

    <!-- Accent glow -->
    <radialGradient id="glow-${id}" cx="0.8" cy="0.2" r="0.6">
      <stop offset="0%" stop-color="${THEME.accent}" stop-opacity="0.06" />
      <stop offset="100%" stop-color="${THEME.accent}" stop-opacity="0" />
    </radialGradient>

    <!-- Top edge highlight -->
    <linearGradient id="topEdge-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="rgba(255,255,255,0)" />
      <stop offset="50%" stop-color="rgba(255,255,255,0.08)" />
      <stop offset="100%" stop-color="rgba(255,255,255,0)" />
    </linearGradient>
  </defs>`;
}

export function cardWrapper(
  content: string,
  opts: { width: number; height: number; title: string; titleIcon?: string },
): string {
  const { width, height, title, titleIcon } = opts;
  const id = Math.random().toString(36).substring(2, 8);

  const iconSize = 12;
  const titleX = titleIcon ? 44 : 28;
  const titleIconSvg = titleIcon
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${iconSize}" height="${iconSize}" x="28" y="24" color="${THEME.textMuted}" opacity="0.7">${titleIcon}</svg>`
    : "";

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
  <style>
    ${FONT_IMPORT}

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .fade-in { animation: fadeIn 0.4s ease-out forwards; opacity: 0; }
    .delay-1 { animation-delay: 0.05s; }
    .delay-2 { animation-delay: 0.1s; }
    .delay-3 { animation-delay: 0.15s; }
    .delay-4 { animation-delay: 0.2s; }
    .delay-5 { animation-delay: 0.25s; }
    .delay-6 { animation-delay: 0.3s; }
  </style>

  ${svgDefs(width, height, id)}

  <!-- Card background -->
  <rect fill="url(#bgGrad-${id})" x="0" y="0" width="${width}" height="${height}" rx="16" ry="16" />

  <!-- Accent glow -->
  <rect fill="url(#glow-${id})" x="0" y="0" width="${width}" height="${height}" rx="16" ry="16" />

  <!-- Grain overlay -->
  <rect fill="transparent" filter="url(#grain-${id})" x="0" y="0" width="${width}" height="${height}" rx="16" ry="16" />

  <!-- Border -->
  <rect stroke="${THEME.borderSubtle}" stroke-width="1" fill="none" x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="16" ry="16" />

  <!-- Top edge highlight -->
  <line x1="24" y1="0.5" x2="${width - 24}" y2="0.5" stroke="url(#topEdge-${id})" stroke-width="1" />

  <!-- Title icon + label -->
  ${titleIconSvg}
  <text
    font-family="${THEME.fontSans}"
    font-size="11"
    font-weight="500"
    fill="${THEME.textMuted}"
    letter-spacing="0.1em"
    x="${titleX}"
    y="34"
  >${title.toUpperCase()}</text>

  <!-- Content -->
  <g transform="translate(0, 50)">
    ${content}
  </g>
</svg>`.trim();
}

export function errorCardSvg(message: string): string {
  const width = 495;
  const height = 150;
  const id = "err";
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <style>${FONT_IMPORT}</style>
  ${svgDefs(width, height, id)}
  <rect fill="url(#bgGrad-${id})" x="0" y="0" width="${width}" height="${height}" rx="16" ry="16"/>
  <rect fill="transparent" filter="url(#grain-${id})" x="0" y="0" width="${width}" height="${height}" rx="16" ry="16"/>
  <rect stroke="${THEME.borderSubtle}" stroke-width="1" fill="none" x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="16" ry="16"/>
  <circle cx="28" cy="40" r="4" fill="${THEME.red}" opacity="0.8" />
  <text fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="14" font-weight="500" x="42" y="44">${message}</text>
  <text fill="${THEME.textFaint}" font-family="${THEME.fontSans}" font-size="12" font-weight="400" letter-spacing="0.01em" x="28" y="80">Please check the username or try again later.</text>
</svg>`.trim();
}

export const ICONS = {
  commit: `<path fill-rule="evenodd" d="M10.5 7.75a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zm1.43.75a4.002 4.002 0 01-7.86 0H.75a.75.75 0 110-1.5h3.32a4.001 4.001 0 017.86 0h3.32a.75.75 0 110 1.5h-3.32z" fill="currentColor"/>`,
  pr: `<path fill-rule="evenodd" d="M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1 1 0 011 1v5.628a2.251 2.251 0 101.5 0V5A2.5 2.5 0 0011 2.5zm1 10.25a.75.75 0 111.5 0 .75.75 0 01-1.5 0zM3.75 12a.75.75 0 100 1.5.75.75 0 000-1.5z" fill="currentColor"/>`,
  issue: `<path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="currentColor"/><path fill-rule="evenodd" d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z" fill="currentColor"/>`,
  star: `<path fill-rule="evenodd" d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" fill="currentColor"/>`,
  repo: `<path fill-rule="evenodd" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.708A2.486 2.486 0 014.5 9h8.5V1.5zm-8 11h1.5v2H4.5a1 1 0 01-1-1v-.5a1 1 0 011-.5z" fill="currentColor"/>`,

  flame: `<path d="M8.5 14.5A2.5 2.5 0 006 12c0-1.38.5-2 1-3 1.072-2.143-.224-4.054-2-6 .5 2.5-2 4.9-2 8a6 6 0 0012 0c0-1.532-.17-2.57-.5-4-1.5 2-2.5 3-4 3a2.5 2.5 0 01-2-1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  activity: `<path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  code: `<path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  gitMerge: `<circle cx="18" cy="18" r="3" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="6" cy="6" r="3" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M6 21V9a9 9 0 009 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  user: `<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/>`,
  trophy: `<path d="M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 19.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 19.24 17 22M18 2H6v7a6 6 0 0012 0V2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  calendar: `<rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  barChart: `<path d="M12 20V10M18 20V4M6 20v-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
};


export function statItem(
  x: number,
  y: number,
  icon: string,
  label: string,
  value: string,
  iconColor: string = THEME.textMuted,
  delay: number = 0,
): string {
  return `
    <g transform="translate(${x}, ${y})">
      <g class="fade-in delay-${delay}">
        <svg viewBox="0 0 16 16" width="14" height="14" x="0" y="0" fill="${iconColor}" opacity="0.5">${icon}</svg>
        <text font-family="${THEME.fontSans}" font-size="11" font-weight="500" fill="${THEME.textMuted}" letter-spacing="0.04em" x="20" y="11">${label}</text>
        <text font-family="${THEME.fontSans}" font-size="28" font-weight="600" fill="${THEME.text}" letter-spacing="-0.02em" x="0" y="46">${value}</text>
      </g>
    </g>
  `;
}


export function divider(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${THEME.borderSubtle}" stroke-width="1" />`;
}


export function pill(
  x: number,
  y: number,
  text: string,
  bgColor: string = THEME.accentMuted,
  textColor: string = THEME.accentLight,
): string {
  const textLen = text.length * 6.8 + 20;
  return `
    <g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="${textLen}" height="24" rx="6" fill="${bgColor}" />
      <text font-family="${THEME.fontMono}" font-size="11" font-weight="500" fill="${textColor}" letter-spacing="0.02em" x="${textLen / 2}" y="16" text-anchor="middle">${text}</text>
    </g>
  `;
}
