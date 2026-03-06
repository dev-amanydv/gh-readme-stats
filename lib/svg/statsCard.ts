import { GitHubStats } from "../../types";
import { cardWrapper, statItem, divider, pill, ICONS, THEME } from "./common";
import { formatNumber } from "../../utils/formatting";

export function renderStatsCard(stats: GitHubStats): string {
  const width = 495;
  const height = 260;

  const colL = 28;
  const colR = 260;
  const rowGap = 62;
  const startY = 8;

  const content = `
    ${statItem(colL, startY, ICONS.commit, "Commits", formatNumber(stats.totalCommits), THEME.textMuted, 1)}
    ${statItem(colR, startY, ICONS.pr, "Pull Requests", formatNumber(stats.totalPRs), THEME.textMuted, 2)}

    ${divider(colL, startY + rowGap - 6, width - 28, startY + rowGap - 6)}

    ${statItem(colL, startY + rowGap, ICONS.issue, "Issues", formatNumber(stats.totalIssues), THEME.textMuted, 3)}
    ${statItem(colR, startY + rowGap, ICONS.star, "Stars Earned", formatNumber(stats.totalStars), THEME.textMuted, 4)}

    ${divider(colL, startY + rowGap * 2 - 6, width - 28, startY + rowGap * 2 - 6)}

    ${statItem(colL, startY + rowGap * 2, ICONS.repo, "Repositories", formatNumber(stats.totalRepos), THEME.textMuted, 5)}

    <!-- Username pill -->
    <g transform="translate(${colR}, ${startY + rowGap * 2})">
      <g class="fade-in delay-6">
        ${pill(0, 28, `@${stats.username}`)}
        <text font-family="${THEME.fontSans}" font-size="11" font-weight="400" fill="${THEME.textFaint}" x="0" y="11">User</text>
      </g>
    </g>
  `;

  return cardWrapper(content, {
    width,
    height,
    title: "GitHub Stats",
    titleIcon: ICONS.barChart,
  });
}
