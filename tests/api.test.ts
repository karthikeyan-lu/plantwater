// API tests: a fresh in-memory database for each test, no server to start.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../server/app";
import { addPlant, openDb } from "../server/db";

// The tests pin "today" so the derived due flag is deterministic (fixed clock).
const TODAY = "2026-12-10";

let db: ReturnType<typeof openDb>;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  db = openDb(":memory:");
  app = createApp(db, () => TODAY);
});

describe("plants API", () => {
  it("starts empty", async () => {
    const res = await request(app).get("/api/plants");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("TST-001: accepts a valid plant and lists it", async () => {
    const created = await request(app).post("/api/plants").send({ name: "Fern", intervalDays: 7 });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({
      id: expect.any(Number),
      name: "Fern",
      intervalDays: 7,
      lastWatered: TODAY,
      due: false,
    });

    const res = await request(app).get("/api/plants");
    expect(res.body.map((p: { name: string }) => p.name)).toEqual(["Fern"]);
  });

  it("TST-002: refuses an invalid plant and stores nothing", async () => {
    const badBodies = [
      { name: "", intervalDays: 7 }, // empty name
      { name: "   ", intervalDays: 7 }, // whitespace-only name
      { name: "x".repeat(51), intervalDays: 7 }, // name too long
      { name: "Fern", intervalDays: 0 }, // interval 0
      { name: "Fern", intervalDays: -1 }, // negative interval
      { name: "Fern", intervalDays: 1.5 }, // not a whole number
      { name: "Fern", intervalDays: "7" }, // not a number
      { name: "Fern" }, // missing interval
    ];

    for (const body of badBodies) {
      const res = await request(app).post("/api/plants").send(body);
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    }

    const res = await request(app).get("/api/plants");
    expect(res.body).toEqual([]);

    // REQ-001 boundary: exactly 50 characters is accepted (the 1–50 limit is inclusive).
    const atLimit = await request(app)
      .post("/api/plants")
      .send({ name: "x".repeat(50), intervalDays: 7 });
    expect(atLimit.status).toBe(201);
    expect(atLimit.body.name).toBe("x".repeat(50));
  });

  it("TST-005: watering clears a due plant; re-watering leaves last-watered at today", async () => {
    addPlant(db, "Fern", 7, "2026-12-01"); // 9 days before TODAY -> due

    const before = await request(app).get("/api/plants");
    expect(before.body[0].due).toBe(true);

    const first = await request(app).post("/api/plants/1/water");
    expect(first.status).toBe(200);
    expect(first.body).toMatchObject({ lastWatered: TODAY, due: false });

    const second = await request(app).post("/api/plants/1/water");
    expect(second.status).toBe(200);
    expect(second.body).toMatchObject({ lastWatered: TODAY, due: false });
  });

  it("answers 404 when watering an unknown plant", async () => {
    const res = await request(app).post("/api/plants/999/water");
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  it("TST-006: plants and last-watered dates survive a database reopen (REQ-004)", async () => {
    const dir = mkdtempSync(join(tmpdir(), "plantwater-"));
    try {
      const db1 = openDb(dir, "test.db");
      addPlant(db1, "Fern", 7, "2026-12-01"); // due
      const app1 = createApp(db1, () => TODAY);
      await request(app1).post("/api/plants").send({ name: "Cactus", intervalDays: 14 });
      await request(app1).post("/api/plants/2/water"); // Cactus watered today -> not due
      db1.close();

      // Reopen the same file: the state must be unchanged.
      const db2 = openDb(dir, "test.db");
      const app2 = createApp(db2, () => TODAY);
      const res = await request(app2).get("/api/plants");

      expect(res.body.map((p: { name: string }) => p.name)).toEqual(["Fern", "Cactus"]);
      expect(res.body[0]).toMatchObject({ intervalDays: 7, lastWatered: "2026-12-01", due: true });
      expect(res.body[1]).toMatchObject({ intervalDays: 14, lastWatered: TODAY, due: false });
      db2.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("returns an empty list when the database is corrupt, not a 500 (REQ-004, RVW-001)", async () => {
    db.exec("DROP TABLE plants"); // simulate a corrupt / unusable database

    const res = await request(app).get("/api/plants");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("TST-007: serves the due list for 100 plants in under 200 ms (REQ-101)", async () => {
    for (let i = 0; i < 100; i++) {
      const day = String((i % 28) + 1).padStart(2, "0");
      addPlant(db, `Plant ${i}`, 7, `2026-11-${day}`);
    }

    const start = performance.now();
    const res = await request(app).get("/api/plants");
    const elapsed = performance.now() - start;

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(100);
    expect(res.body.some((p: { due: boolean }) => p.due)).toBe(true);
    expect(elapsed).toBeLessThan(200);
  });
});
