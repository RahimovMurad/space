export type MissionStatus = "Active" | "Upcoming" | "Completed";
export type MissionCategory = "Crewed" | "Robotic" | "Orbital";

export interface MissionMilestone {
  stage: string;
  date: string;
  status: "Completed" | "In Progress" | "Upcoming";
}

export interface MissionUpdate {
  title: string;
  detail: string;
  timestamp: string;
}

export interface SpacecraftInfo {
  name: string;
  crewCapacity: number;
  height: string;
  diameter: string;
  operator: string;
  description: string;
}

export interface Mission {
  id: string;
  name: string;
  category: MissionCategory;
  status: MissionStatus;
  destination: string;
  launchDate: string;
  progress: number;
  summary: string;
  goal: string;
  accent: string;
  spacecraft: SpacecraftInfo;
  timeline: MissionMilestone[];
  updates: MissionUpdate[];
}

export type AstronautStatus = "In Orbit" | "Available" | "On Mission";

export interface Astronaut {
  id: string;
  name: string;
  country: string;
  flag: string;
  agency: string;
  role: string;
  status: AstronautStatus;
  missionId: string | null;
  initials: string;
}

export type SatelliteStatus = "Active" | "Maintenance";

export interface Satellite {
  id: string;
  code: string;
  name: string;
  purpose: string;
  orbitAltitudeKm: number;
  orbitalPeriodMin: number;
  signalStrength: number;
  progress: number;
  status: SatelliteStatus;
}

export interface TelemetryData {
  temperatureC: number;
  velocityKms: number;
  signalStrengthPct: number;
  batteryPct: number;
  timestamp: string;
  tempSeries: number[];
  velocitySeries: number[];
  signalSeries: number[];
  batterySeries: number[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}
