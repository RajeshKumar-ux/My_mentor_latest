import { mkdir } from "node:fs/promises";
import path from "node:path";
import { JSONFilePreset } from "lowdb/node";
import type { Low } from "lowdb";
import type { SkillHubDB } from "@/lib/skillhub/types";
import { buildSeedData } from "@/lib/skillhub/seed-data";

/**
 * Pragmatic persistence layer for this environment: a JSON-file-backed store
 * (lowdb) behind the same shape a real FastAPI + PostgreSQL service would
 * expose. Every API route in app/api/skillhub/** talks to this module only,
 * so swapping in a real backend later means replacing this file, not the
 * routes that call it.
 */

const DB_PATH = path.join(process.cwd(), ".data", "skillhub-db.json");

declare global {
  var __skillhubDb: Promise<Low<SkillHubDB>> | undefined;
}

async function initDb(): Promise<Low<SkillHubDB>> {
  await mkdir(path.dirname(DB_PATH), { recursive: true });
  const db = await JSONFilePreset<SkillHubDB>(DB_PATH, buildSeedData());
  if (!db.data.users || db.data.users.length === 0) {
    db.data = buildSeedData();
    await db.write();
  }
  return db;
}

export function getDb(): Promise<Low<SkillHubDB>> {
  if (!global.__skillhubDb) {
    global.__skillhubDb = initDb();
  }
  return global.__skillhubDb;
}

export async function resetDb(): Promise<void> {
  const db = await getDb();
  db.data = buildSeedData();
  await db.write();
}
