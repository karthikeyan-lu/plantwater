// The due derivation, in one pure function so it can be unit-tested and timed (REQ-002, TST-003/004/007).
// Dates are calendar days as `YYYY-MM-DD`. Both ends are read as UTC midnight, so the
// number of whole days between them cannot drift with the process timezone.

const MS_PER_DAY = 86_400_000;

// Whole days from `lastWatered` to `today` (0 when both are the same day).
export function daysSince(lastWatered: string, today: string): number {
  const from = Date.parse(`${lastWatered}T00:00:00Z`);
  const to = Date.parse(`${today}T00:00:00Z`);
  return Math.round((to - from) / MS_PER_DAY);
}

// A plant is due when at least `intervalDays` whole days have passed since it was watered.
export function isDue(lastWatered: string, intervalDays: number, today: string): boolean {
  return daysSince(lastWatered, today) >= intervalDays;
}
