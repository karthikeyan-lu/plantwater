// Unit tests for the pure due derivation (REQ-002): TST-003, TST-004 and TST-007.
import { describe, expect, it } from "vitest";
import { daysSince, isDue } from "../server/due";

const TODAY = "2026-12-10";

describe("isDue (REQ-002)", () => {
  it("TST-003: due when the days since watering reach the interval", () => {
    expect(isDue("2026-12-02", 7, TODAY)).toBe(true); // 8 days ago > 7
    expect(isDue("2026-12-03", 7, TODAY)).toBe(true); // 7 days ago == interval (boundary)
    expect(isDue("2026-11-30", 10, TODAY)).toBe(true); // month boundary, 10 days
  });

  it("TST-004: not due while the days since watering are below the interval", () => {
    expect(isDue(TODAY, 7, TODAY)).toBe(false); // watered today
    expect(isDue("2026-12-04", 7, TODAY)).toBe(false); // 6 days ago
    expect(isDue("2026-12-05", 7, TODAY)).toBe(false); // 5 days ago
  });

  it("counts whole days in UTC, with no timezone drift", () => {
    expect(daysSince("2026-11-30", "2026-12-10")).toBe(10);
    expect(daysSince(TODAY, TODAY)).toBe(0);
    expect(isDue("2026-12-11", 7, TODAY)).toBe(false); // future date is never due
  });

  it("TST-007: computes the due list for 100 plants in under 200 ms", () => {
    const plants = Array.from({ length: 100 }, (_, i) => ({
      lastWatered: `2026-11-${String((i % 28) + 1).padStart(2, "0")}`,
      intervalDays: 7,
    }));

    const start = performance.now();
    const due = plants.filter((p) => isDue(p.lastWatered, p.intervalDays, TODAY));
    const elapsed = performance.now() - start;

    expect(due.length).toBeGreaterThan(0);
    expect(elapsed).toBeLessThan(200);
  });
});
