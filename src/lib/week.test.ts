import { describe, expect, it } from "vitest";
import { countHours, HOURS_PER_WEEK, KINDS, moveHour, nextKind, sampleWeek } from "./week";

describe("sample week", () => {
  it("accounts for all 168 hours", () => {
    const totals = countHours(sampleWeek());
    expect(HOURS_PER_WEEK).toBe(168);
    expect(KINDS.reduce((sum, kind) => sum + totals[kind], 0)).toBe(168);
    expect(totals).toEqual({ sleep: 56, training: 4, food: 21, work: 40, open: 47 });
  });

  it("cycles through every kind and back", () => {
    let kind = KINDS[0] as (typeof KINDS)[number];
    const seen = KINDS.map(() => (kind = nextKind(kind)));
    expect(new Set(seen).size).toBe(KINDS.length);
    expect(kind).toBe(KINDS[0]);
  });
});

describe("moveHour", () => {
  it("moves by hour along a row and by day down a column", () => {
    expect(moveHour(0, "ArrowRight", false)).toBe(1);
    expect(moveHour(0, "ArrowDown", false)).toBe(24);
  });

  it("swaps the axes when days are columns", () => {
    expect(moveHour(0, "ArrowRight", true)).toBe(24);
    expect(moveHour(0, "ArrowDown", true)).toBe(1);
  });

  it("stops at the edges and ignores other keys", () => {
    expect(moveHour(23, "ArrowRight", false)).toBeNull();
    expect(moveHour(0, "ArrowUp", false)).toBeNull();
    expect(moveHour(167, "ArrowDown", true)).toBeNull();
    expect(moveHour(5, "Enter", false)).toBeNull();
  });
});
