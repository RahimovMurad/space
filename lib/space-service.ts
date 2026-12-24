import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import type {
  Astronaut,
  Mission,
  MissionCategory,
  MissionMilestone,
  MissionStatus,
  MissionUpdate,
  Satellite,
  SatelliteStatus,
  SpacecraftInfo,
  TelemetryData,
} from "@/types/space";
import { getDb } from "./db";

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface MissionRow {
  id: string;
  name: string;
  category: string;
  status: string;
  destination: string;
  launch_date: string;
  progress: number;
  summary: string;
  goal: string;
  accent: string;
  spacecraft_json: string;
  timeline_json: string;
  updates_json: string;
}

interface AstronautRow {
  id: string;
  name: string;
  country: string;
  flag: string;
  agency: string;
  role: string;
  status: string;
  mission_id: string | null;
  initials: string;
}

interface SatelliteRow {
  id: string;
  code: string;
  name: string;
  purpose: string;
  orbit_altitude_km: number;
  orbital_period_min: number;
  signal_strength: number;
  progress: number;
  status: string;
}

function mapMission(row: MissionRow): Mission {
  return {
    id: row.id,
    name: row.name,
    category: row.category as MissionCategory,
    status: row.status as MissionStatus,
    destination: row.destination,
    launchDate: row.launch_date,
    progress: row.progress,
    summary: row.summary,
    goal: row.goal,
    accent: row.accent,
    spacecraft: JSON.parse(row.spacecraft_json) as SpacecraftInfo,
    timeline: JSON.parse(row.timeline_json) as MissionMilestone[],
    updates: JSON.parse(row.updates_json) as MissionUpdate[],
  };
}

function mapAstronaut(row: AstronautRow): Astronaut {
  return {
    id: row.id,
    name: row.name,
    country: row.country,
    flag: row.flag,
    agency: row.agency,
    role: row.role,
    status: row.status as Astronaut["status"],
    missionId: row.mission_id,
    initials: row.initials,
  };
}

function mapSatellite(row: SatelliteRow): Satellite {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    purpose: row.purpose,
    orbitAltitudeKm: row.orbit_altitude_km,
    orbitalPeriodMin: row.orbital_period_min,
    signalStrength: row.signal_strength,
    progress: row.progress,
    status: row.status as SatelliteStatus,
  };
}

export async function getCachedMissions(): Promise<{
  missions: Mission[];
  generatedAt: string;
}> {
  "use cache";

  cacheLife("spaceCatalog");
  cacheTag("missions");

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM missions ORDER BY launch_date DESC")
    .all() as unknown as MissionRow[];

  return {
    missions: rows.map(mapMission),
    generatedAt: new Date().toISOString(),
  };
}

export async function getCachedMissionById(id: string): Promise<{
  mission: Mission | null;
  generatedAt: string;
}> {
  "use cache";

  cacheLife("spaceCatalog");
  cacheTag("missions", `mission-${id}`);

  const db = getDb();
  const row = db
    .prepare("SELECT * FROM missions WHERE id = ?")
    .get(id) as unknown as MissionRow | undefined;

  return {
    mission: row ? mapMission(row) : null,
    generatedAt: new Date().toISOString(),
  };
}

export async function getCachedAstronauts(): Promise<{
  astronauts: Astronaut[];
  generatedAt: string;
}> {
  "use cache";

  cacheLife("crewProfiles");
  cacheTag("astronauts");

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM astronauts ORDER BY name ASC")
    .all() as unknown as AstronautRow[];

  return {
    astronauts: rows.map(mapAstronaut),
    generatedAt: new Date().toISOString(),
  };
}

export async function getCachedSatellites(): Promise<{
  satellites: Satellite[];
  generatedAt: string;
}> {
  "use cache";

  cacheLife("spaceCatalog");
  cacheTag("satellites");

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM satellites ORDER BY code ASC")
    .all() as unknown as SatelliteRow[];

  return {
    satellites: rows.map(mapSatellite),
    generatedAt: new Date().toISOString(),
  };
}

export async function getStreamingActiveMissions(delayMs = 2000): Promise<{
  missions: Mission[];
  loadedAt: string;
}> {
  await connection();
  await wait(delayMs);

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM missions WHERE status = 'Active' ORDER BY progress DESC")
    .all() as unknown as MissionRow[];

  return {
    missions: rows.map(mapMission),
    loadedAt: new Date().toISOString(),
  };
}

export async function getStreamingAstronauts(delayMs = 3000): Promise<{
  astronauts: Astronaut[];
  loadedAt: string;
}> {
  await connection();
  await wait(delayMs);

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM astronauts ORDER BY name ASC")
    .all() as unknown as AstronautRow[];

  return {
    astronauts: rows.map(mapAstronaut),
    loadedAt: new Date().toISOString(),
  };
}

export async function getStreamingSatellites(delayMs = 4000): Promise<{
  satellites: Satellite[];
  loadedAt: string;
}> {
  await connection();
  await wait(delayMs);

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM satellites ORDER BY code ASC")
    .all() as unknown as SatelliteRow[];

  return {
    satellites: rows.map(mapSatellite),
    loadedAt: new Date().toISOString(),
  };
}

export async function getLiveTelemetry(delayMs = 6000): Promise<TelemetryData> {
  await connection();
  await wait(delayMs);

  const jitter = (base: number, range: number) =>
    Number((base + (Math.random() - 0.5) * range).toFixed(1));

  const temperatureC = jitter(22.4, 2.2);
  const velocityKms = Number((7.66 + (Math.random() - 0.5) * 0.12).toFixed(2));
  const signalStrengthPct = jitter(98.2, 1.4);
  const batteryPct = jitter(87.5, 4.0);

  return {
    temperatureC,
    velocityKms,
    signalStrengthPct,
    batteryPct,
    timestamp: new Date().toISOString(),
    tempSeries: [21.8, 22.9, 22.1, 22.4, 23.0, 21.9, 22.5, temperatureC],
    velocitySeries: [7.52, 7.55, 7.58, 7.6, 7.62, 7.64, 7.65, velocityKms],
    signalSeries: [97.4, 98.1, 98.6, 97.9, 98.3, 98.5, 98.0, signalStrengthPct],
    batterySeries: [92.0, 91.2, 90.5, 89.8, 89.0, 88.4, 88.0, batteryPct],
  };
}

export async function getMissionCrewAsync(missionId: string): Promise<Astronaut[]> {
  await connection();
  await wait(700);

  const db = getDb();
  const assigned = db
    .prepare("SELECT * FROM astronauts WHERE mission_id = ?")
    .all(missionId) as unknown as AstronautRow[];

  if (assigned.length > 0) {
    return assigned.map(mapAstronaut);
  }

  const fallback = db
    .prepare("SELECT * FROM astronauts LIMIT 4")
    .all() as unknown as AstronautRow[];
  return fallback.map(mapAstronaut);
}

export async function getMissionUpdatesAsync(
  missionId: string
): Promise<MissionUpdate[]> {
  await connection();
  await wait(1100);

  const db = getDb();
  const row = db
    .prepare("SELECT updates_json FROM missions WHERE id = ?")
    .get(missionId) as { updates_json: string } | undefined;

  return row ? (JSON.parse(row.updates_json) as MissionUpdate[]) : [];
}

export async function getRelatedMissionsAsync(
  missionId: string
): Promise<Mission[]> {
  await connection();
  await wait(1400);

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM missions WHERE id != ? ORDER BY launch_date DESC LIMIT 3")
    .all(missionId) as unknown as MissionRow[];

  return rows.map(mapMission);
}
