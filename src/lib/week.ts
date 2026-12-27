export const KINDS = ["sleep", "training", "food", "work", "open"] as const;
export type Kind = (typeof KINDS)[number];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const HOURS_PER_WEEK = DAYS.length * 24;

/** Sample sessions as [day, hour]. */
const SESSIONS = [
  [0, 17],
  [2, 17],
  [4, 17],
  [5, 9],
];

function sampleHour(day: number, hour: number): Kind {
  if (hour >= 23 || hour < 7) return "sleep";
  if (hour === 7 || hour === 12 || hour === 18) return "food";
  if (SESSIONS.some(([d, h]) => d === day && h === hour)) return "training";
  if (day < 5 && hour >= 8 && hour <= 16) return "work";
  return "open";
}

/** An invented week, Monday 00:00 first. Index is day * 24 + hour. */
export function sampleWeek(): Kind[] {
  return Array.from({ length: HOURS_PER_WEEK }, (_, i) => sampleHour(Math.floor(i / 24), i % 24));
}

export function countHours(week: readonly Kind[]): Record<Kind, number> {
  const totals: Record<Kind, number> = { sleep: 0, training: 0, food: 0, work: 0, open: 0 };
  for (const kind of week) totals[kind] += 1;
  return totals;
}

export function nextKind(kind: Kind): Kind {
  return KINDS[(KINDS.indexOf(kind) + 1) % KINDS.length];
}

/**
 * Where an arrow key lands, or null when the key does nothing. Days are rows on
 * wide screens and columns on narrow ones, so the axes swap.
 */
export function moveHour(index: number, key: string, daysAreColumns: boolean): number | null {
  const vertical = key === "ArrowUp" || key === "ArrowDown";
  if (!vertical && key !== "ArrowLeft" && key !== "ArrowRight") return null;
  const sign = key === "ArrowDown" || key === "ArrowRight" ? 1 : -1;
  const day = Math.floor(index / 24) + (vertical === daysAreColumns ? 0 : sign);
  const hour = (index % 24) + (vertical === daysAreColumns ? sign : 0);
  if (day < 0 || day >= DAYS.length || hour < 0 || hour >= 24) return null;
  return day * 24 + hour;
}
