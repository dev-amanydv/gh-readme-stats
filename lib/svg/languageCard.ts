import { LanguageStats, LanguageNode } from "../../types";
import { cardWrapper, THEME, ICONS } from "./common";

export function renderLanguageCard(langStats: LanguageStats): string {
  const langs = langStats.languages;
  const width = 495;
  const barWidth = width - 56;
  const barY = 12;
  const barH = 8;
  const legendStartY = barY + barH + 28;
  const colL = 28;
  const colR = 260;
  const rowH = 28;
  const maxLangs = 8;

  const topLangs = langs.slice(0, maxLangs);
  const totalSize = topLangs.reduce((s, l) => s + l.size, 0);

  let barX = 28;
  const barSegments = topLangs
    .map((lang, i) => {
      const pct = (lang.size / totalSize) * 100;
      const segWidth = (pct / 100) * barWidth;
      const gap = i > 0 ? 2 : 0;
      const seg = `
      <rect
        x="${barX + gap}" y="${barY}" width="${Math.max(segWidth - gap, 1)}" height="${barH}"
        rx="${i === 0 ? 4 : 0}"
        fill="${lang.color || THEME.textMuted}"
        opacity="0.85"
      />
    `;
      barX += segWidth;
      return seg;
    })
    .join("");

  const barClipId = `bar-clip-${Math.random().toString(36).substring(2, 6)}`;
  const bar = `
    <defs>
      <clipPath id="${barClipId}">
        <rect x="28" y="${barY}" width="${barWidth}" height="${barH}" rx="4" />
      </clipPath>
    </defs>
    <g clip-path="url(#${barClipId})">
      <g class="fade-in delay-1">
        ${barSegments}
      </g>
    </g>
  `;

  const legendItems = topLangs
    .map((lang, i) => {
      const pct = ((lang.size / totalSize) * 100).toFixed(1);
      const col = i % 2 === 0 ? colL : colR;
      const row = Math.floor(i / 2);
      const y = legendStartY + row * rowH;
      const delay = Math.min(i + 2, 6);

      return `
      <g transform="translate(${col}, ${y})">
        <g class="fade-in delay-${delay}">
          <circle cx="5" cy="6" r="4" fill="${lang.color || THEME.textMuted}" opacity="0.85" />
          <text font-family="${THEME.fontSans}" font-size="13" font-weight="500" fill="${THEME.text}" letter-spacing="-0.01em" x="16" y="10">${lang.name}</text>
          <text font-family="${THEME.fontMono}" font-size="11" font-weight="400" fill="${THEME.textMuted}" x="180" y="10" text-anchor="end">${pct}%</text>
        </g>
      </g>
    `;
    })
    .join("");

  const rows = Math.ceil(topLangs.length / 2);
  const height = 52 + barH + 28 + rows * rowH + 20;

  const content = `${bar}${legendItems}`;
  return cardWrapper(content, {
    width,
    height,
    title: "Languages",
    titleIcon: ICONS.code,
  });
}
