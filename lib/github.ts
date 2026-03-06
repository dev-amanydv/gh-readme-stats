import { graphql } from "@octokit/graphql";
import { cacheGet, cacheSet } from "./cache";
import {
  GitHubStats,
  LanguageStats,
  LanguageNode,
  ContributionData,
  WeeklyContribution,
  PRStats,
  StreakData,
  GraphQLUserResponse,
} from "../types";


function getGraphQLClient() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN environment variable is not set");
  }

  return graphql.defaults({
    headers: {
      authorization: `token ${token}`,
    },
  });
}

const USER_QUERY = `
  query($username: String!) {
    user(login: $username) {
      name
      avatarUrl
      repositories(
        first: 100
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
        privacy: PUBLIC
      ) {
        totalCount
        nodes {
          stargazerCount
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node {
                name
                color
              }
            }
          }
        }
      }
      pullRequests(first: 1) {
        totalCount
      }
      mergedPullRequests: pullRequests(first: 1, states: MERGED) {
        totalCount
      }
      openPullRequests: pullRequests(first: 1, states: OPEN) {
        totalCount
      }
      closedPullRequests: pullRequests(first: 1, states: CLOSED) {
        totalCount
      }
      issues(first: 1) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            firstDay
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;


async function fetchUserData(username: string): Promise<GraphQLUserResponse> {
  const cacheKey = `user:${username}`;
  const cached = cacheGet<GraphQLUserResponse>(cacheKey);
  if (cached) return cached;

  const gql = getGraphQLClient();
  const data = await gql<GraphQLUserResponse>(USER_QUERY, { username });

  cacheSet(cacheKey, data);
  return data;
}


export async function fetchStats(username: string): Promise<GitHubStats> {
  const { user } = await fetchUserData(username);

  const totalStars = user.repositories.nodes.reduce(
    (sum, repo) => sum + repo.stargazerCount,
    0,
  );

  return {
    username,
    name: user.name || username,
    avatarUrl: user.avatarUrl,
    totalCommits:
      user.contributionsCollection.totalCommitContributions +
      user.contributionsCollection.restrictedContributionsCount,
    totalPRs: user.pullRequests.totalCount,
    totalIssues: user.issues.totalCount,
    totalStars,
    totalRepos: user.repositories.totalCount,
  };
}

export async function fetchLanguages(username: string): Promise<LanguageStats> {
  const { user } = await fetchUserData(username);

  const langMap = new Map<string, { size: number; color: string }>();

  for (const repo of user.repositories.nodes) {
    for (const edge of repo.languages.edges) {
      const existing = langMap.get(edge.node.name);
      if (existing) {
        existing.size += edge.size;
      } else {
        langMap.set(edge.node.name, {
          size: edge.size,
          color: edge.node.color || "#8b949e",
        });
      }
    }
  }

  const totalSize = Array.from(langMap.values()).reduce(
    (sum, l) => sum + l.size,
    0,
  );

  const languages: LanguageNode[] = Array.from(langMap.entries())
    .map(([name, { size, color }]) => ({
      name,
      size,
      color,
      percentage:
        totalSize > 0 ? parseFloat(((size / totalSize) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.size - a.size)
    .slice(0, 8);

  return { username, languages, totalSize };
}

export async function fetchContributions(
  username: string,
): Promise<ContributionData> {
  const { user } = await fetchUserData(username);
  const calendar = user.contributionsCollection.contributionCalendar;

  const weeks: WeeklyContribution[] = calendar.weeks.map((week) => ({
    week: week.firstDay,
    count: week.contributionDays.reduce(
      (sum, day) => sum + day.contributionCount,
      0,
    ),
  }));

  const recentWeeks = weeks.slice(-30);

  return {
    username,
    totalContributions: calendar.totalContributions,
    weeks: recentWeeks,
  };
}

export async function fetchPRs(username: string): Promise<PRStats> {
  const { user } = await fetchUserData(username);

  return {
    username,
    totalPRs: user.pullRequests.totalCount,
    mergedPRs: user.mergedPullRequests.totalCount,
    openPRs: user.openPullRequests.totalCount,
    closedPRs: user.closedPullRequests.totalCount,
  };
}

export async function fetchStreak(username: string): Promise<StreakData> {
  const { user } = await fetchUserData(username);
  const calendar = user.contributionsCollection.contributionCalendar;

  const allDays: { date: string; count: number }[] = [];
  for (const week of calendar.weeks) {
    for (const day of week.contributionDays) {
      allDays.push({ date: day.date, count: day.contributionCount });
    }
  }
  allDays.sort((a, b) => a.date.localeCompare(b.date));

  let currentStreak = 0;
  let currentStreakStart = "";
  let currentStreakEnd = "";
  let longestStreak = 0;
  let longestStreakStart = "";
  let longestStreakEnd = "";
  let tempStreak = 0;
  let tempStart = "";

  const today = new Date().toISOString().split("T")[0];

  for (let i = 0; i < allDays.length; i++) {
    if (allDays[i].count > 0) {
      if (tempStreak === 0) tempStart = allDays[i].date;
      tempStreak++;
    } else {
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
        longestStreakStart = tempStart;
        longestStreakEnd = allDays[i - 1]?.date || tempStart;
      }
      tempStreak = 0;
    }
  }
  if (tempStreak > longestStreak) {
    longestStreak = tempStreak;
    longestStreakStart = tempStart;
    longestStreakEnd = allDays[allDays.length - 1]?.date || tempStart;
  }

  tempStreak = 0;
  tempStart = "";
  for (let i = allDays.length - 1; i >= 0; i--) {
    if (allDays[i].count > 0) {
      tempStreak++;
      tempStart = allDays[i].date;
    } else if (allDays[i].date === today) {
      continue;
    } else {
      break;
    }
  }
  currentStreak = tempStreak;
  currentStreakStart = tempStart;
  currentStreakEnd =
    tempStreak > 0 ? allDays[allDays.length - 1]?.date || today : today;

  const contributionStartDate = allDays.length > 0 ? allDays[0].date : today;

  return {
    username,
    totalContributions: calendar.totalContributions,
    currentStreak,
    longestStreak,
    currentStreakStart: currentStreakStart || today,
    currentStreakEnd: currentStreakEnd || today,
    longestStreakStart: longestStreakStart || today,
    longestStreakEnd: longestStreakEnd || today,
    contributionStartDate,
  };
}
