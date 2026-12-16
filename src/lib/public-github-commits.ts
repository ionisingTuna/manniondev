const handle = "ionisingTuna";
const dayPattern = /^\d{4}-\d{2}-\d{2}$/;

export type PublicCommit = { repo: string; sha: string; href: string };
export type PublicCommits = { commits: PublicCommit[]; limited: boolean };

function commitQuery(day: string) {
  if (!dayPattern.test(day)) throw new Error("Invalid day");
  return `author:${handle} author-date:${day}`;
}

export function publicCommitSearchLink(day: string) {
  return `https://github.com/search?${new URLSearchParams({ q: commitQuery(day), type: "commits" })}`;
}

type SearchItem = {
  author?: { login?: string };
  commit?: { author?: { date?: string } };
  repository?: { private?: boolean; full_name?: string };
  sha?: string;
  html_url?: string;
};

export async function readPublicCommits(
  day: string,
  signal: AbortSignal,
): Promise<PublicCommits> {
  const params = new URLSearchParams({ q: commitQuery(day), per_page: "12" });
  // No GitHub session or token. The public endpoint cannot read private repositories.
  const response = await fetch(
    `https://api.github.com/search/commits?${params}`,
    {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal,
      headers: { Accept: "application/vnd.github+json" },
    },
  );
  if (!response.ok) throw new Error("GitHub search unavailable");
  const result = (await response.json()) as {
    items?: SearchItem[];
    total_count?: number;
    incomplete_results?: boolean;
  };
  if (!Array.isArray(result.items))
    throw new Error("GitHub search unavailable");
  const seen = new Set<string>();
  const commits = result.items.flatMap((item) => {
    const repo = item.repository?.full_name;
    const sha = item.sha;
    if (
      item.repository?.private !== false ||
      item.author?.login?.toLowerCase() !== handle.toLowerCase() ||
      item.commit?.author?.date?.slice(0, 10) !== day ||
      !repo ||
      !/^[\w.-]+\/[\w.-]+$/.test(repo) ||
      !sha ||
      !/^[a-f\d]{40}$/.test(sha) ||
      item.html_url !== `https://github.com/${repo}/commit/${sha}` ||
      seen.has(item.html_url)
    ) {
      return [];
    }
    seen.add(item.html_url);
    return [{ repo, sha: sha.slice(0, 7), href: item.html_url }];
  });
  // Show only public repository names and links, not author emails or commit message text.
  return {
    commits,
    limited:
      result.incomplete_results === true ||
      (typeof result.total_count === "number" &&
        result.total_count > result.items.length),
  };
}
