import "server-only";
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { AuthUser } from "@/types/space";
import { getDb } from "./db";

const COOKIE_NAME = process.env.AUTH_COOKIE_NAME ?? "spacetrack_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7;

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) {
    return false;
  }
  const derived = scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  if (derived.length !== keyBuffer.length) {
    return false;
  }
  return timingSafeEqual(derived, keyBuffer);
}

async function createSession(userId: string): Promise<void> {
  const db = getDb();
  const token = randomBytes(32).toString("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_MS);

  db.prepare(
    "INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)"
  ).run(token, userId, expiresAt.toISOString(), now.toISOString());

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function registerUser(
  name: string,
  email: string,
  password: string
): Promise<{ user?: AuthUser; error?: string }> {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (cleanName.length < 2) {
    return { error: "Name must be at least 2 characters." };
  }
  if (!cleanEmail.includes("@")) {
    return { error: "Please enter a valid email address." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(cleanEmail) as { id: string } | undefined;

  if (existing) {
    return { error: "An account with this email already exists." };
  }

  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const passwordHash = hashPassword(password);

  db.prepare(
    "INSERT INTO users (id, name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(id, cleanName, cleanEmail, passwordHash, "Flight Operator", createdAt);

  await createSession(id);

  return {
    user: {
      id,
      name: cleanName,
      email: cleanEmail,
      role: "Flight Operator",
      createdAt,
    },
  };
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ user?: AuthUser; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  const db = getDb();

  const row = db
    .prepare(
      "SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = ?"
    )
    .get(cleanEmail) as
    | {
        id: string;
        name: string;
        email: string;
        password_hash: string;
        role: string;
        created_at: string;
      }
    | undefined;

  if (!row || !verifyPassword(password, row.password_hash)) {
    return { error: "Invalid email or password." };
  }

  await createSession(row.id);

  return {
    user: {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role,
      createdAt: row.created_at,
    },
  };
}

export async function logoutUser(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (token) {
    const db = getDb();
    db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
  }

  cookieStore.delete(COOKIE_NAME);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const db = getDb();
  const row = db
    .prepare(
      `
      SELECT u.id, u.name, u.email, u.role, u.created_at, s.expires_at
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token = ?
      `
    )
    .get(token) as
    | {
        id: string;
        name: string;
        email: string;
        role: string;
        created_at: string;
        expires_at: string;
      }
    | undefined;

  if (!row) {
    return null;
  }

  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
  };
}
