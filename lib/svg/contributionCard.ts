import { ContributionData } from "../../types";
import { cardWrapper, THEME, ICONS } from "./common";
import { formatNumber } from "../../utils/formatting";

export function renderContributionCard(data: ContributionData): string {
  const width = 495;
  const height = 260;

  const weeks = data.weeks.map((w) => w.count).slice(-30);
  const maxVal = Math.max(...weeks, 1);

  const chartX = 28;
  const chartY = 10;
  const chartW = width - 56;
  const chartH = 120;

  const points = weeks.map((val, i) => {
    const x = chartX + (i / (weeks.length - 1)) * chartW;
    const y = chartY + chartH - (val / maxVal) * chartH;
    return `${x},${y}`;
  });

  const linePoints = points.join(" ");
  const areaPoints = `${chartX},${chartY + chartH} ${linePoints} ${chartX + chartW},${chartY + chartH}`;

  const sparkId = Math.random().toString(36).substring(2, 6);

  const gridLines = [0.25, 0.5, 0.75]
    .map((pct) => {
      const y = chartY + chartH * (1 - pct);
      return `<line x1="${chartX}" y1="${y}" x2="${chartX + chartW}" y2="${y}" stroke="${THEME.borderSubtle}" stroke-width="1" stroke-dasharray="4 4" />`;
    })
    .join("");

  const chart = `
    <defs>
      <linearGradient id="sparkFill-${sparkId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${THEME.accent}" stop-opacity="0.25" />
        <stop offset="100%" stop-color="${THEME.accent}" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="sparkLine-${sparkId}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${THEME.accent}" stop-opacity="0.6" />
        <stop offset="50%" stop-color="${THEME.accent}" stop-opacity="1" />
        <stop offset="100%" stop-color="${THEME.accent}" stop-opacity="0.6" />
      </linearGradient>
    </defs>

    <g class="fade-in delay-1">
      ${gridLines}
      <polygon fill="url(#sparkFill-${sparkId})" points="${areaPoints}" />
      <polyline fill="none" stroke="url(#sparkLine-${sparkId})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${linePoints}" />
    </g>
  `;

  const statsY = chartY + chartH + 30;

  const bottomStats = `
    <g transform="translate(${chartX}, ${statsY})">
      <g class="fade-in delay-3">
        <text font-family="${THEME.fontSans}" font-size="11" font-weight="500" fill="${THEME.textMuted}" letter-spacing="0.04em" y="0">Total Contributions (last year)</text>
        <text font-family="${THEME.fontSans}" font-size="32" font-weight="700" fill="${THEME.text}" letter-spacing="-0.03em" y="40">${formatNumber(data.totalContributions)}</text>
      </g>
    </g>

    <g transform="translate(${width - 28}, ${statsY})">
      <g class="fade-in delay-4">
        <text font-family="${THEME.fontSans}" font-size="11" font-weight="500" fill="${THEME.textFaint}" text-anchor="end" letter-spacing="0.04em" y="0">Weekly Activity</text>
        <text font-family="${THEME.fontSans}" font-size="11" font-weight="400" fill="${THEME.textFaint}" text-anchor="end" y="16">Last 30 weeks</text>
      </g>
    </g>
  `;

  const content = `${chart}${bottomStats}`;
  return cardWrapper(content, {
    width,
    height,
    title: "Contribution Activity",
    titleIcon: ICONS.activity,
  });
}
