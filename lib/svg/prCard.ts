import { PRStats } from "../../types";
import { cardWrapper, THEME, ICONS } from "./common";
import { formatNumber } from "../../utils/formatting";

/**
 * PR card — clean donut chart + stat grid with subtle dividers.
 *
 * Design: large donut on the left, 2×2 stat grid on the right.
 * Colors: accent (merged), green (open), red-muted (closed).
 */
export function renderPRCard(prData: PRStats): string {
  const width = 495;
  const height = 220;

  const merged = prData.mergedPRs;
  const open = prData.openPRs;
  const closed = prData.closedPRs;
  const total = merged + open + closed;
  const mergeRate = total > 0 ? Math.round((merged / total) * 100) : 0;

  // Donut chart
  const cx = 90;
  const cy = 82;
  const r = 52;
  const strokeW = 10;
  const circ = 2 * Math.PI * r;

  const segments = [
    { value: merged, color: THEME.accent },
    { value: open, color: THEME.green },
    { value: closed, color: "#6b7280" },
  ];

  let offset = 0;
  const arcs = segments
    .map((s) => {
      const pct = total > 0 ? s.value / total : 0;
      const dash = pct * circ;
      const arc = `
      <circle
        cx="${cx}" cy="${cy}" r="${r}"
        fill="none" stroke="${s.color}" stroke-width="${strokeW}"
        stroke-dasharray="${dash} ${circ - dash}"
        stroke-dashoffset="${-offset}"
        stroke-linecap="round"
        opacity="0.85"
        transform="rotate(-90 ${cx} ${cy})"
      />
    `;
      offset += dash;
      return arc;
    })
    .join("");

  // Track ring (background)
  const trackRing = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${THEME.borderSubtle}" stroke-width="${strokeW}" />`;

  // Center text
  const centerText = `
    <text font-family="${THEME.fontSans}" font-size="28" font-weight="700" fill="${THEME.text}" letter-spacing="-0.03em" x="${cx}" y="${cy + 4}" text-anchor="middle">${formatNumber(total)}</text>
    <text font-family="${THEME.fontSans}" font-size="10" font-weight="500" fill="${THEME.textFaint}" x="${cx}" y="${cy + 18}" text-anchor="middle" letter-spacing="0.12em">TOTAL</text>
  `;

  // Right-side stats (2×2 grid)
  const gridX = 195;
  const gridY = 20;
  const gapX = 140;
  const gapY = 80;

  function statCell(
    x: number,
    y: number,
    label: string,
    value: string,
    dotColor: string,
    delay: number,
  ): string {
    return `
      <g transform="translate(${x}, ${y})">
        <g class="fade-in delay-${delay}">
          <circle cx="5" cy="6" r="4" fill="${dotColor}" opacity="0.85" />
          <text font-family="${THEME.fontSans}" font-size="11" font-weight="500" fill="${THEME.textMuted}" x="16" y="10" letter-spacing="0.04em">${label}</text>
          <text font-family="${THEME.fontSans}" font-size="24" font-weight="600" fill="${THEME.text}" letter-spacing="-0.02em" x="0" y="40">${value}</text>
        </g>
      </g>
    `;
  }

  const stats = `
    ${statCell(gridX, gridY, "Merged", formatNumber(merged), THEME.accent, 2)}
    ${statCell(gridX + gapX, gridY, "Open", formatNumber(open), THEME.green, 3)}
    ${statCell(gridX, gridY + gapY, "Closed", formatNumber(closed), "#6b7280", 4)}
    ${statCell(gridX + gapX, gridY + gapY, "Merge Rate", `${mergeRate}%`, THEME.accent, 5)}
  `;

  const content = `
    <g class="fade-in delay-1">
      ${trackRing}
      ${arcs}
      ${centerText}
    </g>
    ${stats}
  `;

  return cardWrapper(content, {
    width,
    height,
    title: "Pull Requests",
    titleIcon: ICONS.gitMerge,
  });
}
