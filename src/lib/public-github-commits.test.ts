import { afterEach, expect, it, vi } from "vitest";
import {
  publicCommitSearchLink,
  readPublicCommits,
} from "./public-github-commits";

const day = "2026-12-16";
const sha = "a".repeat(40);
const publicItem = {
  author: { login: "ionisingTuna" },
  commit: {
    author: { date: `${day}T08:00:00-05:00`, email: "sample@example.test" },
  },
  repository: { full_name: "ionisingTuna/sample", private: false },
  sha,
  html_url: `https://github.com/ionisingTuna/sample/commit/${sha}`,
};

afterEach(() => vi.unstubAllGlobals());

it("keeps only unique public commits by the profile owner on the selected author date", async () => {
  const fetchMock = vi.fn().mockResolvedValue(
    Response.json({
      total_count: 14,
      items: [
        publicItem,
        publicItem,
        {
          ...publicItem,
          repository: { ...publicItem.repository, private: true },
        },
        {
          ...publicItem,
          repository: { full_name: publicItem.repository.full_name },
        },
        { ...publicItem, author: { login: "someone-else" } },
        {
          ...publicItem,
          commit: { author: { date: "2026-12-15T23:30:00-05:00" } },
        },
        { ...publicItem, html_url: `https://example.test/commit/${sha}` },
      ],
    }),
  );
  vi.stubGlobal("fetch", fetchMock);
  const signal = new AbortController().signal;
  expect(await readPublicCommits(day, signal)).toEqual({
    commits: [
      {
        repo: "ionisingTuna/sample",
        sha: "aaaaaaa",
        href: publicItem.html_url,
      },
    ],
    limited: true,
  });
  expect(fetchMock).toHaveBeenCalledWith(
    expect.stringContaining(`author-date%3A${day}`),
    expect.objectContaining({
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal,
    }),
  );
});

it("rejects rate-limited requests so the UI can offer a direct search link", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(null, { status: 429 })),
  );
  await expect(
    readPublicCommits(day, new AbortController().signal),
  ).rejects.toThrow("GitHub search unavailable");
  const link = new URL(publicCommitSearchLink(day));
  expect(link.origin).toBe("https://github.com");
  expect(link.searchParams.get("q")).toBe(
    `author:ionisingTuna author-date:${day}`,
  );
});
