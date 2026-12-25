// Remove stale content-hashed bundle directories left behind by
// `openclaw plugins build`. Each build writes dist/control-ui/<hash>/ and
// updates the controlUi entry in openclaw.plugin.json, but older hashes are
// never cleaned up — they bloat the repo and any published package (each
// copy embeds a full three.js bundle). Only the directories referenced by
// the current manifest are kept.
import { readFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const manifestPath = join(root, "openclaw.plugin.json");
const bundleRoot = join(root, "dist", "control-ui");

if (!existsSync(bundleRoot)) {
  console.log("nothing to clean (no dist/control-ui)");
  process.exit(0);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const controlUi = manifest.controlUi ?? {};
const referenced = new Set();
const paths = [controlUi.entry, ...(Array.isArray(controlUi.styles) ? controlUi.styles : [])];
for (const p of paths) {
  if (typeof p !== "string" || p === "") continue;
  // dist/control-ui/<hash>/index.js -> keep <hash>
  const parts = p.split("/");
  const hashIndex = parts.indexOf("control-ui");
  if (hashIndex >= 0 && parts[hashIndex + 1]) referenced.add(parts[hashIndex + 1]);
}

let removed = 0;
for (const name of readdirSync(bundleRoot)) {
  if (referenced.has(name)) continue;
  const target = join(bundleRoot, name);
  rmSync(target, { recursive: true, force: true });
  removed += 1;
  console.log(`removed stale bundle: dist/control-ui/${name}`);
}
console.log(removed === 0 ? "dist/control-ui is already clean" : `cleaned ${removed} stale bundle director${removed === 1 ? "y" : "ies"}`);
