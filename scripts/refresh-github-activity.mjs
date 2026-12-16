import { writeFile } from "node:fs/promises";

// Run from anywhere with Node 22+: node scripts/refresh-github-activity.mjs
// Read only what a signed-out visitor sees. The deployed page uses the saved snapshot.
const handle = "ionisingTuna";
const [calendarResponse, profileResponse] = await Promise.all([
  fetch(`https://github.com/users/${handle}/contributions`, { signal: AbortSignal.timeout(10000) }),
  fetch(`https://api.github.com/users/${handle}`, { signal: AbortSignal.timeout(10000) }),
]);
if (!calendarResponse.ok || !profileResponse.ok) throw new Error("Could not fetch GitHub activity");
const [calendar, profile] = await Promise.all([calendarResponse.text(), profileResponse.json()]);
if (profile.login !== handle || !Number.isSafeInteger(profile.public_repos)) {
  throw new Error("Unexpected GitHub profile response");
}

// GitHub's calendar is HTML. If the markup changes, fail without touching the last good snapshot.
const tooltips = new Map(
  [
    ...calendar.matchAll(
      /<tool-tip\b[^>]*\bfor="(contribution-day-component-[0-9-]+)"[^>]*>\s*(No|[\d,]+) contributions? on [^<]+<\/tool-tip>/g,
    ),
  ].map(([, id, count]) => [id, count === "No" ? 0 : Number(count.replaceAll(",", ""))]),
);
const days = [];
for (const [tag] of calendar.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
  const date = tag.match(/\bdata-date="([\d-]+)"/)?.[1];
  const id = tag.match(/\bid="(contribution-day-component-[0-9-]+)"/)?.[1];
  const level = tag.match(/\bdata-level="([0-4])"/)?.[1];
  const count = tooltips.get(id);
  if (
    !date ||
    level === undefined ||
    !Number.isSafeInteger(count) ||
    (count === 0) !== (level === "0")
  ) {
    throw new Error("Unexpected GitHub day markup");
  }
  days.push([date, count, Number(level)]);
}
days.sort(([a], [b]) => a.localeCompare(b));
const dayMs = 86_400_000;
const total = days.reduce((sum, [, count]) => sum + count, 0);
const heading = calendar.match(
  /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\b/,
);
if (
  days.length < 365 ||
  days.length > 372 ||
  days.some(
    ([date], i) =>
      !Number.isFinite(Date.parse(date)) ||
      (i > 0 && Date.parse(date) - Date.parse(days[i - 1][0]) !== dayMs),
  ) ||
  !heading ||
  Number(heading[1].replaceAll(",", "")) !== total ||
  Math.abs(Date.now() - Date.parse(days.at(-1)[0])) > 2 * dayMs
) {
  throw new Error("GitHub returned a stale or incomplete calendar");
}

const [from] = days[0];
const [through] = days.at(-1);
const snapshot = {
  from,
  through,
  total,
  activeDays: days.filter(([, count]) => count > 0).length,
  publicRepos: profile.public_repos,
  counts: days.map(([, count]) => count),
  levels: days.map(([, , level]) => level).join(""),
};
await writeFile(
  new URL("../src/lib/github-activity.json", import.meta.url),
  JSON.stringify(snapshot, null, 2) + "\n",
);
console.log(`Saved ${days.length} days of public GitHub activity through ${through}.`);
