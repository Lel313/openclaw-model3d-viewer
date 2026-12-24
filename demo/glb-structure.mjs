// Dump node/mesh hierarchy of a GLB for debugging selection issues.
// Usage: node glb-structure.mjs <path.glb>
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) { console.error("usage: node glb-structure.mjs <file.glb>"); process.exit(1); }

const buf = readFileSync(file);
// GLB: 12-byte header, then chunks. First chunk must be JSON.
const magic = buf.readUInt32LE(0);
if (magic !== 0x46546c67) { console.error("not a GLB"); process.exit(1); }
const jsonLen = buf.readUInt32LE(12);
const json = JSON.parse(buf.subarray(20, 20 + jsonLen).toString("utf8"));

const nodes = json.nodes || [];
const meshes = json.meshes || [];
const scenes = json.scenes || [];
const root = scenes[json.scene || 0];

function walk(nodeIndex, depth, path) {
  const n = nodes[nodeIndex];
  const label = `${"  ".repeat(depth)}${n.name || `(node ${nodeIndex})`}`;
  const extras = [];
  if (n.mesh !== undefined) extras.push(`mesh=${n.mesh}`);
  if (n.skin !== undefined) extras.push(`SKIN`);
  if (n.translation) extras.push(`T=${n.translation.map(v=>v.toFixed(2)).join(",")}`);
  if (n.rotation) extras.push(`R=${n.rotation.map(v=>v.toFixed(2)).join(",")}`);
  if (n.scale) extras.push(`S=${n.scale.map(v=>v.toFixed(2)).join(",")}`);
  console.log(`${label} [${extras.join(" ")}]`);
  const children = n.children || [];
  for (const c of children) walk(c, depth + 1, `${path}/${n.name || nodeIndex}`);
}

console.log(`scenes=${scenes.length}, nodes=${nodes.length}, meshes=${meshes.length}`);
console.log(`scene root: ${root.name || root}`);
for (const r of root.nodes || root.children || []) walk(r, 0, "");

// mesh summary: primitive counts + material names
console.log("\n--- meshes ---");
meshes.forEach((m, i) => {
  const prims = (m.primitives || []).map(p => `${p.material !== undefined ? `mat:${json.materials[p.material]?.name || p.material}` : "no-mat"} (${p.mode ?? 4})`).join(", ");
  console.log(`mesh[${i}] "${m.name || ""}": ${prims}`);
});

// materials
console.log("\n--- materials ---");
(json.materials || []).forEach((m, i) => console.log(`mat[${i}] "${m.name || ""}"`));

// duplicate mesh names?
const names = nodes.map(n => n.name).filter(Boolean);
const dupes = names.filter((n, i) => names.indexOf(n) !== i);
console.log(`\nduplicate node names: ${dupes.length ? JSON.stringify([...new Set(dupes)]) : "none"}`);
const meshNames = meshes.map(m => m.name).filter(Boolean);
const meshDupes = meshNames.filter((n, i) => meshNames.indexOf(n) !== i);
console.log(`duplicate mesh names: ${meshDupes.length ? JSON.stringify([...new Set(meshDupes)]) : "none"}`);