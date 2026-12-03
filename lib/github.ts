import "server-only";

const username = "adrianbb05";
const apiBase = "https://api.github.com";
const headers = { Accept: "application/vnd.github+json" };

export type GitHubProfile = {
  publicRepos: number;
  followers: number;
  following: number;
};

export type GitHubCommit = {
  sha: string;
  message: string;
  repository: string;
  date: string;
  url: string;
};

export type GitHubCommitSearch = {
  commits: GitHubCommit[];
  total: number | null;
};

export type GitHubPullRequestStats = {
  created: number | null;
  merged: number | null;
};

async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers,
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status}`);
  }
  return response.json();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const data = await getJson(`${apiBase}/users/${username}`);
    if (
      !isRecord(data) ||
      !isCount(data.public_repos) ||
      !isCount(data.followers) ||
      !isCount(data.following)
    ) {
      return null;
    }
    return {
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
    };
  } catch {
    return null;
  }
}

export async function getRecentPublicCommits(): Promise<GitHubCommitSearch | null> {
  try {
    const query = new URLSearchParams({
      q: `author:${username}`,
      sort: "committer-date",
      order: "desc",
      per_page: "5",
    });
    const data = await getJson(`${apiBase}/search/commits?${query}`);
    if (!isRecord(data) || !Array.isArray(data.items)) {
      return null;
    }

    const commits = data.items.flatMap((item): GitHubCommit[] => {
      if (!isRecord(item) || !isRecord(item.commit) || !isRecord(item.repository)) {
        return [];
      }
      const { sha, html_url: url, commit, repository } = item;
      const date = isRecord(commit.committer) ? commit.committer.date : undefined;
      if (
        typeof sha !== "string" ||
        !/^[a-f0-9]{40}$/.test(sha) ||
        typeof url !== "string" ||
        !/^https:\/\/github\.com\//.test(url) ||
        typeof commit.message !== "string" ||
        typeof repository.full_name !== "string" ||
        typeof date !== "string" ||
        Number.isNaN(Date.parse(date))
      ) {
        return [];
      }
      return [
        {
          sha,
          url,
          message: commit.message.split("\n")[0],
          repository: repository.full_name,
          date,
        },
      ];
    });
    return {
      commits,
      total:
        data.incomplete_results === false && isCount(data.total_count) ? data.total_count : null,
    };
  } catch {
    return null;
  }
}

async function getPullRequestCount(query: string): Promise<number | null> {
  try {
    const params = new URLSearchParams({ q: query, per_page: "1" });
    const data = await getJson(`${apiBase}/search/issues?${params}`);
    if (!isRecord(data) || data.incomplete_results !== false || !isCount(data.total_count)) {
      return null;
    }
    return data.total_count;
  } catch {
    return null;
  }
}

export async function getPublicPullRequestStats(): Promise<GitHubPullRequestStats> {
  const [created, merged] = await Promise.all([
    getPullRequestCount(`is:pull-request author:${username}`),
    getPullRequestCount(`is:pull-request is:merged author:${username}`),
  ]);
  return { created, merged };
}
