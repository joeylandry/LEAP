/**
 * DEMO MODE — for clicking through a Vercel preview deployment without email or a real database.
 *
 * On when DEMO_MODE=1, or automatically on Vercel preview deployments (VERCEL_ENV=preview). Never on when
 * VERCEL_ENV=production, whatever else is set; DEMO_MODE=0 turns it off everywhere. In demo mode the app
 * ignores DATABASE_URL, runs on a throwaway in-memory database seeded with the local preview data, sign-in
 * links are shown on screen instead of emailed, and the fixed demo accounts below can sign in with
 * DEMO_PASSWORD. With DEMO_DATABASE_URL set it uses that shared database instead, so saved
 * work is kept; without it each server instance starts from a fresh database.
 */
export function demoMode() {
  if (process.env.VERCEL_ENV === "production" || process.env.DEMO_MODE === "0") return false;
  return process.env.DEMO_MODE === "1" || process.env.VERCEL_ENV === "preview";
}

export type DemoAccount = {
  id: string;
  email: string;
  fullName: string;
  regionId: string | null;
  gameMaster: boolean;
  /** Participant track; null for the Game Master. */
  track: "swe" | "sa" | null;
  note: string;
};

/** Demo mode with DEMO_DATABASE_URL: one shared database, so what testers save is kept. */
export function demoSharedDatabase() {
  return demoMode() && Boolean(process.env.DEMO_DATABASE_URL || process.env.DEMO_POSTGRES_URL);
}

/** Shared password for every demo account. Demo accounts exist only in demo mode and local preview. */
export const DEMO_PASSWORD = "BlackVeil1926";

/** Fixed ids so a demo session stays valid on every server instance (each one seeds its own database). */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  { id: "00000000-0000-4000-8000-00000000d001", email: "demo.merrimack@blackveil.local", fullName: "Avery Collins", regionId: "merrimack", gameMaster: false, track: "swe", note: "Software Engineer · Merrimack, NH (Batch 01 released)" },
  { id: "00000000-0000-4000-8000-00000000d005", email: "demo.analyst@blackveil.local", fullName: "Sam Okafor", regionId: "merrimack", gameMaster: false, track: "sa", note: "Systems Analyst · Merrimack, NH (Batch 01 released)" },
  { id: "00000000-0000-4000-8000-00000000d0aa", email: "gm@blackveil.local", fullName: "Preview Game Master", regionId: null, gameMaster: true, track: null, note: "admin console" },
  { id: "00000000-0000-4000-8000-00000000d002", email: "demo.westlake@blackveil.local", fullName: "Jordan Reyes", regionId: "westlake", gameMaster: false, track: "sa", note: "Systems Analyst · Westlake, TX (awaiting release)" },
  { id: "00000000-0000-4000-8000-00000000d003", email: "demo.raleigh@blackveil.local", fullName: "Morgan Hale", regionId: "raleigh", gameMaster: false, track: "swe", note: "Software Engineer · Raleigh, NC (awaiting release)" },
  { id: "00000000-0000-4000-8000-00000000d004", email: "demo.ireland@blackveil.local", fullName: "Niamh Byrne", regionId: "ireland", gameMaster: false, track: "sa", note: "Systems Analyst · Ireland (awaiting release)" },
];

/** Used only in demo mode when no SESSION_SECRET is configured; demo sessions guard nothing real. */
export const DEMO_SESSION_SECRET = "black-veil-demo-mode-session-secret-not-for-production";
