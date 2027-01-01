// Days nobody should be offered a call, beyond weekends. A fixed-date holiday that
// falls on a weekend is observed on the nearest weekday, as US offices do.
const key = (d: Date) => d.toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d, 12));

function observed(y: number, m: number, d: number): string {
  const at = utc(y, m, d);
  const shift = at.getUTCDay() === 6 ? -1 : at.getUTCDay() === 0 ? 1 : 0;
  return key(utc(y, m, d + shift));
}

/** The nth (1-based) or last (-1) given weekday of a month. */
function nth(y: number, m: number, weekday: number, n: number): Date {
  if (n > 0) {
    const first = utc(y, m, 1).getUTCDay();
    return utc(y, m, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7);
  }
  const last = utc(y, m + 1, 0);
  return utc(y, m, last.getUTCDate() - ((last.getUTCDay() - weekday + 7) % 7));
}

export function isHoliday(dayKey: string): boolean {
  const y = Number(dayKey.slice(0, 4));
  const thanksgiving = nth(y, 11, 4, 4);
  return [
    observed(y, 1, 1),
    observed(y + 1, 1, 1), // a Saturday January 1 is observed on December 31
    key(nth(y, 5, 1, -1)), // Memorial Day
    observed(y, 7, 4),
    key(nth(y, 9, 1, 1)), // Labor Day
    key(thanksgiving),
    key(new Date(thanksgiving.getTime() + 86400_000)),
    observed(y, 12, 25),
  ].includes(dayKey);
}
