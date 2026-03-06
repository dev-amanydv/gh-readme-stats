export interface GitHubStats {
  username: string;
  name: string;
  avatarUrl: string;
  totalCommits: number;
  totalPRs: number;
  totalIssues: number;
  totalStars: number;
  totalRepos: number;
}

export interface LanguageNode {
  name: string;
  size: number;
  color: string;
  percentage: number;
}

export interface LanguageStats {
  username: string;
  languages: LanguageNode[];
  totalSize: number;
}

export interface WeeklyContribution {
  week: string;
  count: number;
}

export interface ContributionData {
  username: string;
  totalContributions: number;
  weeks: WeeklyContribution[];
}


export interface PRStats {
  username: string;
  totalPRs: number;
  mergedPRs: number;
  openPRs: number;
  closedPRs: number;
}


export interface StreakData {
  username: string;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  currentStreakStart: string;
  currentStreakEnd: string;
  longestStreakStart: string;
  longestStreakEnd: string;
  contributionStartDate: string;
}


export interface GraphQLUserResponse {
  user: {
    name: string | null;
    avatarUrl: string;
    repositories: {
      totalCount: number;
      nodes: Array<{
        stargazerCount: number;
        languages: {
          edges: Array<{
            size: number;
            node: {
              name: string;
              color: string | null;
            };
          }>;
        };
      }>;
    };
    pullRequests: {
      totalCount: number;
    };
    mergedPullRequests: {
      totalCount: number;
    };
    openPullRequests: {
      totalCount: number;
    };
    closedPullRequests: {
      totalCount: number;
    };
    issues: {
      totalCount: number;
    };
    contributionsCollection: {
      totalCommitContributions: number;
      restrictedContributionsCount: number;
      contributionCalendar: {
        totalContributions: number;
        weeks: Array<{
          firstDay: string;
          contributionDays: Array<{
            date: string;
            contributionCount: number;
          }>;
        }>;
      };
    };
  };
}


export interface CacheEntry<T> {
  data: T;
  expiry: number;
}


export interface CardOptions {
  title?: string;
  width?: number;
  height?: number;
}
