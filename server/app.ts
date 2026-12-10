// The JSON API. Add a route: one more app.get / app.post here, with its test in tests/api.test.ts.
import express from "express";
import type { DatabaseSync } from "node:sqlite";
import { addPlant, getPlant, listPlants, waterPlant, type PlantRow } from "./db.js";
import { isDue } from "./due.js";

// The plant as the client sees it: camelCase keys + the derived `due` flag (design.md §Interface Contracts).
export type Plant = {
  id: number;
  name: string;
  intervalDays: number;
  lastWatered: string;
  due: boolean;
};

// "Today" is the server's *local* calendar date (DEC-003), not the UTC date: getFullYear/
// getMonth/getDate read the machine's local timezone. Exported so it can be replaced.
export function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const NAME_MAX = 50;

function toPlant(row: PlantRow, now: string): Plant {
  return {
    id: row.id,
    name: row.name,
    intervalDays: row.interval_days,
    lastWatered: row.last_watered,
    due: isDue(row.last_watered, row.interval_days, now),
  };
}

// `getToday` is injectable so the tests can pin a deterministic date (test-strategy: fixed clock).
export function createApp(db: DatabaseSync, getToday: () => string = today) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // REQ-002 / REQ-004: the list, each plant carrying its current `due` flag.
  // Design contract: load never throws; a corrupt or unusable database yields an empty list.
  app.get("/api/plants", (_req, res) => {
    try {
      const now = getToday();
      res.json(listPlants(db).map((row) => toPlant(row, now)));
    } catch {
      res.json([]);
    }
  });

  // REQ-001: record a plant. A newly added plant counts as watered today.
  app.post("/api/plants", (req, res) => {
    const rawName = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const intervalDays = req.body?.intervalDays;

    if (rawName.length === 0 || rawName.length > NAME_MAX) {
      res.status(400).json({ error: `name must have 1 to ${NAME_MAX} characters` });
      return;
    }
    if (typeof intervalDays !== "number" || !Number.isInteger(intervalDays) || intervalDays < 1) {
      res.status(400).json({ error: "intervalDays must be a positive whole number" });
      return;
    }

    const now = getToday();
    res.status(201).json(toPlant(addPlant(db, rawName, intervalDays, now), now));
  });

  // REQ-003: mark a plant watered today; idempotent when it already is today.
  app.post("/api/plants/:id/water", (req, res) => {
    const id = Number(req.params.id);
    const existing = Number.isInteger(id) ? getPlant(db, id) : undefined;
    if (!existing) {
      res.status(404).json({ error: "plant not found" });
      return;
    }
    const now = getToday();
    res.json(toPlant(waterPlant(db, id, now)!, now));
  });

  return app;
}
