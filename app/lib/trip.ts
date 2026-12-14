/**
 * The year off: London, 2 Dec 2026 → Australia, end of Jan 2028.
 * Same dates the family page uses, so the day count matches it.
 */
export const TRIP_START = '2026-12-02';
export const TRIP_END = '2028-01-31';

export const FAMILY_PAGE_URL = 'https://world-tour.matthewcarr.dev';

const DAY_MS = 86_400_000;

const utcDay = (isoDate: string) => Date.parse(`${isoDate}T00:00:00Z`);

export type TripProgress =
  | { stage: 'before'; daysToGo: number }
  | { stage: 'during'; day: number; totalDays: number; percent: number }
  | { stage: 'after'; totalDays: number };

export function tripProgress(now: Date = new Date()): TripProgress {
  const start = utcDay(TRIP_START);
  const totalDays = (utcDay(TRIP_END) - start) / DAY_MS + 1;
  const today = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  const day = Math.floor((today - start) / DAY_MS) + 1;

  if (day < 1) {
    return { stage: 'before', daysToGo: 1 - day };
  }
  if (day > totalDays) {
    return { stage: 'after', totalDays };
  }
  return {
    stage: 'during',
    day,
    totalDays,
    percent: Math.max(1, Math.round((day / totalDays) * 100)),
  };
}
