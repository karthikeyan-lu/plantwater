// Unit tests for the pure due derivation (REQ-002): TST-003 and TST-004.
// TST-007 (REQ-101) times the real GET /api/plants path in tests/api.test.ts.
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
});
