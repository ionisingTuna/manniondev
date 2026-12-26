import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, isNotFound } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { work } from "@/lib/portfolio-work";
import { routeTree } from "@/routeTree.gen";

// Run the loaders against a memory history, without a server or network.
async function load(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  return router.state;
}

describe("App routing", () => {
  it.each(["/", "/cv"])("loads %s as a public page", async (path) => {
    const state = await load(path);
    expect(state.matches.at(-1)).toMatchObject({ routeId: path, status: "success" });
  });

  it.each(Object.entries(work))("loads the case study for %s on a direct visit", async (slug, project) => {
    const state = await load(`/work/${slug}`);
    expect(state.matches.at(-1)).toMatchObject({
      routeId: "/work/$project",
      status: "success",
      loaderData: { key: slug, project },
    });
  });

  it.each(["/work/not-a-project", "/work/constructor"])("returns not found for %s", async (path) => {
    const state = await load(path);
    expect(state.matches.at(-1)?.loaderData).toBeUndefined();
    expect(state.matches.some((match) => isNotFound(match.error))).toBe(true);
  });
});
