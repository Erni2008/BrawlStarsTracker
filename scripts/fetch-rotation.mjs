// Fetches the live Brawl Stars event rotation from the official Supercell API
// (through the RoyaleAPI proxy, whose fixed IP 45.79.218.79 is whitelisted on the key)
// and writes a normalized data/rotation.json that the PWA reads from its own origin.
import { mkdir, writeFile } from "node:fs/promises";

const token = process.env.BRAWL_API_TOKEN;
const out = "data/rotation.json";
const base = process.env.BRAWL_API_BASE || "https://bsproxy.royaleapi.dev/v1";

async function write(payload) {
  await mkdir("data", { recursive: true });
  await writeFile(out, JSON.stringify(payload, null, 2));
}

if (!token) {
  console.warn("BRAWL_API_TOKEN is not set: publishing an empty rotation.");
  await write({ ok: false, reason: "no-token", fetchedAt: new Date().toISOString(), events: [] });
  process.exit(0);
}

// Supercell timestamps look like 20261205T080000.000Z
const parseTime = (s) => s ? new Date(s.replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/, "$1-$2-$3T$4:$5:$6")).toISOString() : null;

try {
  const res = await fetch(`${base}/events/rotation`, { headers: { Authorization: `Bearer ${token}`, Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const raw = await res.json();
  const events = (Array.isArray(raw) ? raw : raw.items || []).map((e) => ({
    slotId: e.slotId ?? null,
    startTime: parseTime(e.startTime),
    endTime: parseTime(e.endTime),
    mapId: e.event?.id ?? null,
    map: e.event?.map ?? null,
    mode: e.event?.mode ?? null,
    modifiers: e.event?.modifiers ?? []
  })).filter((e) => e.map && e.endTime);
  await write({ ok: true, source: "supercell", fetchedAt: new Date().toISOString(), events });
  console.log(`Saved ${events.length} events.`);
} catch (error) {
  console.error(`Rotation fetch failed: ${error.message}`);
  await write({ ok: false, reason: "fetch-failed", fetchedAt: new Date().toISOString(), events: [] });
}
