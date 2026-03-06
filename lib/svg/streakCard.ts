import { StreakData } from "../../types";
import { cardWrapper, THEME, ICONS } from "./common";
import { formatNumber } from "../../utils/formatting";

export function renderStreakCard(data: StreakData): string {
  const width = 495;
  const height = 220;

  const fmt = (iso: string): string => {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const cx = width / 2;
  const cy = 72;
  const r = 44;
  const strokeW = 6;
  const circ = 2 * Math.PI * r;
  const maxForRing = Math.max(data.currentStreak, 30);
  const fillPct = Math.min(data.currentStreak / maxForRing, 1);
  const dashLen = fillPct * circ;

  const ringId = Math.random().toString(36).substring(2, 6);

  const centerPanel = `
    <defs>
      <linearGradient id="ringGrad-${ringId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${THEME.accent}" stop-opacity="0.9" />
        <stop offset="100%" stop-color="${THEME.accentLight}" stop-opacity="1" />
      </linearGradient>
    </defs>

    <g class="fade-in delay-2">
      <!-- Fire icon (simplified flame) -->
      <g transform="translate(${cx - 8}, ${cy - r - 16})">
        <svg viewBox="0 0 24 24" width="16" height="16" color="${THEME.accent}" opacity="0.85">${ICONS.flame}</svg>
      </g>

      <!-- Track ring -->
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${THEME.borderSubtle}" stroke-width="${strokeW}" />

      <!-- Accent fill ring -->
      <circle
        cx="${cx}" cy="${cy}" r="${r}"
        fill="none" stroke="url(#ringGrad-${ringId})" stroke-width="${strokeW}"
        stroke-dasharray="${dashLen} ${circ - dashLen}"
        stroke-dashoffset="0"
        stroke-linecap="round"
        transform="rotate(-90 ${cx} ${cy})"
        opacity="0.9"
      />

      <!-- Center number -->
      <text font-family="${THEME.fontSans}" font-size="30" font-weight="700" fill="${THEME.text}" letter-spacing="-0.03em" x="${cx}" y="${cy + 6}" text-anchor="middle">${data.currentStreak}</text>

      <!-- Labels below ring -->
      <text font-family="${THEME.fontSans}" font-size="11" font-weight="600" fill="${THEME.textSecondary}" letter-spacing="0.04em" x="${cx}" y="${cy + r + 22}" text-anchor="middle">Current Streak</text>
      <text font-family="${THEME.fontMono}" font-size="10" font-weight="400" fill="${THEME.textFaint}" x="${cx}" y="${cy + r + 36}" text-anchor="middle">${fmt(data.currentStreakEnd)}</text>
    </g>
  `;

  const leftX = 28;
  const panelCenterY = 72;

  const leftPanel = `
    <g class="fade-in delay-1">
      <text font-family="${THEME.fontSans}" font-size="30" font-weight="700" fill="${THEME.text}" letter-spacing="-0.03em" x="${leftX + 70}" y="${panelCenterY}" text-anchor="middle">${formatNumber(data.totalContributions)}</text>
      <text font-family="${THEME.fontSans}" font-size="11" font-weight="600" fill="${THEME.textSecondary}" letter-spacing="0.04em" x="${leftX + 70}" y="${panelCenterY + 22}" text-anchor="middle">Total Contributions</text>
      <text font-family="${THEME.fontMono}" font-size="10" font-weight="400" fill="${THEME.textFaint}" x="${leftX + 70}" y="${panelCenterY + 36}" text-anchor="middle">${fmt(data.contributionStartDate)} - Present</text>
    </g>
  `;

  const rightX = width - 28;

  const rightPanel = `
    <g class="fade-in delay-3">
      <text font-family="${THEME.fontSans}" font-size="30" font-weight="700" fill="${THEME.text}" letter-spacing="-0.03em" x="${rightX - 70}" y="${panelCenterY}" text-anchor="middle">${data.longestStreak}</text>
      <text font-family="${THEME.fontSans}" font-size="11" font-weight="600" fill="${THEME.textSecondary}" letter-spacing="0.04em" x="${rightX - 70}" y="${panelCenterY + 22}" text-anchor="middle">Longest Streak</text>
      <text font-family="${THEME.fontMono}" font-size="10" font-weight="400" fill="${THEME.textFaint}" x="${rightX - 70}" y="${panelCenterY + 36}" text-anchor="middle">${fmt(data.longestStreakStart)} - ${fmt(data.longestStreakEnd)}</text>
    </g>
  `;

  const divL = cx - 80;
  const divR = cx + 80;
  const divTop = 20;
  const divBot = 140;

  const dividers = `
    <line x1="${divL}" y1="${divTop}" x2="${divL}" y2="${divBot}" stroke="${THEME.borderSubtle}" stroke-width="1" />
    <line x1="${divR}" y1="${divTop}" x2="${divR}" y2="${divBot}" stroke="${THEME.borderSubtle}" stroke-width="1" />
  `;

  const content = `${dividers}${leftPanel}${centerPanel}${rightPanel}`;

  return cardWrapper(content, {
    width,
    height,
    title: "Contribution Streak",
    titleIcon: ICONS.flame,
  });
}
