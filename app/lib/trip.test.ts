import { describe, expect, it } from 'vitest';
import { tripProgress } from './trip';

describe('tripProgress', () => {
  it('counts the departure day as day 1', () => {
    expect(tripProgress(new Date('2026-12-02T09:00:00Z'))).toMatchObject({
      stage: 'during',
      day: 1,
      percent: 1,
    });
  });

  it('matches the family page day count mid-trip', () => {
    expect(tripProgress(new Date('2026-12-14T12:00:00Z'))).toMatchObject({
      stage: 'during',
      day: 13,
      totalDays: 426,
      percent: 3,
    });
  });

  it('reports the days still to go before departure', () => {
    expect(tripProgress(new Date('2026-11-30T23:00:00Z'))).toEqual({
      stage: 'before',
      daysToGo: 2,
    });
  });

  it('reaches 100% on the last day and stops after it', () => {
    expect(tripProgress(new Date('2028-01-31T10:00:00Z'))).toMatchObject({
      stage: 'during',
      percent: 100,
    });
    expect(tripProgress(new Date('2028-02-01T00:00:00Z'))).toEqual({
      stage: 'after',
      totalDays: 426,
    });
  });
});
