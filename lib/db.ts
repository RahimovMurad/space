import "server-only";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  INITIAL_ASTRONAUTS,
  INITIAL_MISSIONS,
  INITIAL_SATELLITES,
} from "./seed-data";

let dbInstance: DatabaseSync | null = null;

function hashPasswordSeed(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function getDb(): DatabaseSync {
  if (dbInstance) {
    return dbInstance;
  }

  const dbFileName = path.basename(process.env.DATABASE_PATH ?? "spacetrack.db");
  const dataDir = path.join(process.cwd(), "data");
  const dbPath = path.join(dataDir, dbFileName);
  fs.mkdirSync(dataDir, { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS missions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      status TEXT NOT NULL,
      destination TEXT NOT NULL,
      launch_date TEXT NOT NULL,
      progress INTEGER NOT NULL,
      summary TEXT NOT NULL,
      goal TEXT NOT NULL,
      accent TEXT NOT NULL,
      spacecraft_json TEXT NOT NULL,
      timeline_json TEXT NOT NULL,
      updates_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS astronauts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      flag TEXT NOT NULL,
      agency TEXT NOT NULL,
      role TEXT NOT NULL,
      status TEXT NOT NULL,
      mission_id TEXT,
      initials TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS satellites (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      purpose TEXT NOT NULL,
      orbit_altitude_km INTEGER NOT NULL,
      orbital_period_min REAL NOT NULL,
      signal_strength INTEGER NOT NULL,
      progress INTEGER NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Operator',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  const missionCount = db
    .prepare("SELECT COUNT(*) as count FROM missions")
    .get() as { count: number };

  if (missionCount.count === 0) {
    const insertMission = db.prepare(`
      INSERT INTO missions (
        id, name, category, status, destination, launch_date, progress,
        summary, goal, accent, spacecraft_json, timeline_json, updates_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const m of INITIAL_MISSIONS) {
      insertMission.run(
        m.id,
        m.name,
        m.category,
        m.status,
        m.destination,
        m.launchDate,
        m.progress,
        m.summary,
        m.goal,
        m.accent,
        JSON.stringify(m.spacecraft),
        JSON.stringify(m.timeline),
        JSON.stringify(m.updates)
      );
    }
  }

  const astronautCount = db
    .prepare("SELECT COUNT(*) as count FROM astronauts")
    .get() as { count: number };

  if (astronautCount.count === 0) {
    const insertAstronaut = db.prepare(`
      INSERT INTO astronauts (
        id, name, country, flag, agency, role, status, mission_id, initials
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const a of INITIAL_ASTRONAUTS) {
      insertAstronaut.run(
        a.id,
        a.name,
        a.country,
        a.flag,
        a.agency,
        a.role,
        a.status,
        a.missionId,
        a.initials
      );
    }
  }

  const satelliteCount = db
    .prepare("SELECT COUNT(*) as count FROM satellites")
    .get() as { count: number };

  if (satelliteCount.count === 0) {
    const insertSatellite = db.prepare(`
      INSERT INTO satellites (
        id, code, name, purpose, orbit_altitude_km, orbital_period_min,
        signal_strength, progress, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const s of INITIAL_SATELLITES) {
      insertSatellite.run(
        s.id,
        s.code,
        s.name,
        s.purpose,
        s.orbitAltitudeKm,
        s.orbitalPeriodMin,
        s.signalStrength,
        s.progress,
        s.status
      );
    }
  }

  const userCount = db
    .prepare("SELECT COUNT(*) as count FROM users")
    .get() as { count: number };

  if (userCount.count === 0) {
    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, role, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      randomUUID(),
      "Commander Vusal",
      "commander@spacetrack.dev",
      hashPasswordSeed("space123"),
      "Mission Commander",
      new Date().toISOString()
    );
  }

  dbInstance = db;
  return db;
}
