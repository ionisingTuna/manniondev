import { expect, it } from "vitest";
import { rollingGithubActivity } from "./rolling-github-activity";

const counts = Array.from({ length: 367 }, (_, index) => (index % 11 === 0 ? 3 : 0));
const activity = {
  from: "2025-12-21",
  through: "2026-12-22",
  publicRepos: 23,
  counts,
  levels: counts.map((count) => (count ? "1" : "0")).join(""),
};

it("shows only the last three calendar months and totals its real snapshot days", () => {
  const display = rollingGithubActivity(activity, "2026-12-22");
  expect(display.from).toBe("2026-09-22");
  expect(display.through).toBe("2026-12-22");
  expect(display.counts).toHaveLength(92);
  expect(display.levels).toHaveLength(display.counts.length);
  expect(display.total).toBe(display.counts.reduce((a, b) => a + b, 0));
  expect(display.activeDays).toBe(
    display.counts.filter((count) => count > 0).length,
  );
  expect(display.counts.at(-1)).toBe(activity.counts.at(-1));
  expect(display.publicRepos).toBe(activity.publicRepos);
});

it("clamps shorter month ends and uses leap day when available", () => {
  expect(rollingGithubActivity(activity, "2028-05-31").windowFrom).toBe(
    "2028-02-29",
  );
  expect(rollingGithubActivity(activity, "2027-05-31").windowFrom).toBe(
    "2027-02-28",
  );
});

it("does not label unrecorded days as zero contributions", () => {
  const display = rollingGithubActivity(activity, "2026-12-28");
  expect(display.windowFrom).toBe("2026-09-28");
  expect(display.through).toBe(activity.through);
  expect(display.counts).toHaveLength(86);
  expect(rollingGithubActivity(activity, "2027-04-01").counts).toEqual([]);
  expect(rollingGithubActivity(activity, "2026-01-02").through).toBe(
    "2026-01-02",
  );
});
