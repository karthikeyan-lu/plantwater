// The database: one SQLite file, $DATA_DIR/$DB_FILE (default app.db; /data on the server, ./data on your laptop).
// node:sqlite is built into Node 22: no native module to compile, it runs on ARM64 as is.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

// One row of the plants table (column names, as stored in SQLite).
export type PlantRow = {
  id: number;
  name: string;
  interval_days: number;
  last_watered: string;
};

// Pass ":memory:" in the tests: a fresh, empty database each time.
export function openDb(dataDir: string, dbFile = "app.db"): DatabaseSync {
  let file = ":memory:";
  if (dataDir !== ":memory:") {
    mkdirSync(dataDir, { recursive: true });
    file = join(dataDir, dbFile);
  }
  const db = new DatabaseSync(file);
  // Add a table: one more CREATE TABLE IF NOT EXISTS here (see STACK.md).
  // Never drop or rename a table that holds data on the server.
  db.exec(`
    CREATE TABLE IF NOT EXISTS plants (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      name         TEXT NOT NULL,
      interval_days INTEGER NOT NULL,
      last_watered TEXT NOT NULL
    )
  `);
  return db;
}

export function listPlants(db: DatabaseSync): PlantRow[] {
  return db
    .prepare("SELECT id, name, interval_days, last_watered FROM plants ORDER BY id")
    .all() as PlantRow[];
}

export function getPlant(db: DatabaseSync, id: number): PlantRow | undefined {
  return db
    .prepare("SELECT id, name, interval_days, last_watered FROM plants WHERE id = ?")
    .get(id) as PlantRow | undefined;
}

export function addPlant(
  db: DatabaseSync,
  name: string,
  intervalDays: number,
  lastWatered: string,
): PlantRow {
  return db
    .prepare(
      `INSERT INTO plants (name, interval_days, last_watered)
       VALUES (?, ?, ?)
       RETURNING id, name, interval_days, last_watered`,
    )
    .get(name, intervalDays, lastWatered) as PlantRow;
}

// Sets last_watered to the given date; returns the updated row, or undefined
// when the id is unknown. Watering twice in a row is idempotent (same date).
export function waterPlant(
  db: DatabaseSync,
  id: number,
  lastWatered: string,
): PlantRow | undefined {
  return db
    .prepare(
      `UPDATE plants SET last_watered = ?
       WHERE id = ?
       RETURNING id, name, interval_days, last_watered`,
    )
    .get(lastWatered, id) as PlantRow | undefined;
}
