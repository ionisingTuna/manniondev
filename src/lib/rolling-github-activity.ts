const DAY_MS = 86_400_000;
const dayString = (value: Date) => value.toISOString().slice(0, 10);
const utcDay = (value: string) => new Date(`${value}T00:00:00Z`);

export type ActivitySnapshot = {
  from: string;
  through: string;
  publicRepos: number;
  counts: readonly number[];
  levels: string;
};

/** Use calendar months, clamping at shorter month ends, and never invent missing data. */
export function rollingGithubActivity(
  snapshot: ActivitySnapshot,
  asOf: string,
) {
  const today = utcDay(asOf);
  const cutoff = new Date(today);
  cutoff.setUTCDate(1);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - 3);
  const maxDay = new Date(
    Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0),
  ).getUTCDate();
  cutoff.setUTCDate(Math.min(today.getUTCDate(), maxDay));
  const windowFrom = dayString(cutoff);
  const from = windowFrom > snapshot.from ? windowFrom : snapshot.from;
  const through = asOf < snapshot.through ? asOf : snapshot.through;
  const offset =
    (utcDay(from).getTime() - utcDay(snapshot.from).getTime()) / DAY_MS;
  const length =
    from > through
      ? 0
      : (utcDay(through).getTime() - utcDay(from).getTime()) / DAY_MS + 1;
  const counts = snapshot.counts.slice(offset, offset + length);
  const levels = snapshot.levels.slice(offset, offset + length);
  return {
    from,
    through,
    windowFrom,
    snapshotThrough: snapshot.through,
    publicRepos: snapshot.publicRepos,
    counts,
    levels,
    total: counts.reduce((sum, count) => sum + count, 0),
    activeDays: counts.filter((count) => count > 0).length,
  };
}
