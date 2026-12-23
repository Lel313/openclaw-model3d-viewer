import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, "..");
const framesDir = path.join(dir, "frames");
const outPath = path.join(dir, "model3d-tour.mp4");

const FPS = 20;

const scenes = [
  { id: "intro", static: true, frames: 100 },
  { id: "load", animated: "sceneLoad", frames: 60, caption: "Import local dans le navigateur — file picker ou drag & drop" },
  { id: "orbit", animated: "sceneOrbit", frames: 160, caption: "OrbitControls — orbite · zoom · pan" },
  { id: "move", animated: "sceneMove", frames: 100, caption: "Gizmos — déplacer · rotate · scale" },
  { id: "color", animated: "sceneColor", frames: 60, caption: "Couleur des matériaux" },
  { id: "wire", animated: "sceneWire", frames: 60, caption: "Wireframe on / off" },
  { id: "undo", animated: "sceneUndo", frames: 80, caption: "Undo / Redo — boutons ou Ctrl+Z / Ctrl+Y" },
  { id: "snapshot", static: true, frames: 100 },
  { id: "outro", static: true, frames: 80 },
];

const server = spawn(process.execPath, ["server.cjs"], { cwd: dir, stdio: "ignore" });

async function waitReady() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch("http://127.0.0.1:8765/demo/tour.html");
      if (response.ok) return true;
    } catch {
      // server not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return false;
}

if (!(await waitReady())) {
  console.error("demo server did not become ready");
  server.kill();
  process.exit(1);
}

fs.rmSync(framesDir, { recursive: true, force: true });
fs.mkdirSync(framesDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "edge-model3d-tour-profile"),
  args: ["--no-first-run", "--no-default-browser-check", "--enable-unsafe-swiftshader"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
await page.goto("http://127.0.0.1:8765/demo/tour.html", { waitUntil: "networkidle0", timeout: 60000 });
await page.waitForFunction("window.tour && window.tour.ready", { timeout: 30000 });

let frameIndex = 1;
const pad = (n) => String(n).padStart(4, "0");

for (const scene of scenes) {
  await page.evaluate(() => window.tour.hideAll());
  if (scene.caption) await page.evaluate((text) => window.setCaptionPublic(text), scene.caption).catch(() => {});
  await page.evaluate((text) => {
    const captionEl = document.getElementById("caption");
    if (text) { captionEl.textContent = text; captionEl.classList.remove("hidden"); }
  }, scene.caption ?? null);

  if (scene.static) {
    await page.evaluate((id) => window.tour[id](), scene.id === "intro" ? "sceneIntro" : scene.id === "snapshot" ? "sceneSnapshot" : "sceneOutro");
    const target = path.join(framesDir, `f${pad(frameIndex)}.jpg`);
    await page.screenshot({ path: target, type: "jpeg", quality: 88 });
    for (let i = 1; i < scene.frames; i += 1) {
      fs.copyFileSync(target, path.join(framesDir, `f${pad(frameIndex + i)}.jpg`));
    }
    frameIndex += scene.frames;
    console.log(`scene ${scene.id}: ${scene.frames} frames (static)`);
    continue;
  }

  const fn = scene.animated;
  for (let i = 0; i < scene.frames; i += 1) {
    const t = i / (scene.frames - 1);
    await page.evaluate((name, value) => window.tour[name](value), fn, t);
    await page.screenshot({ path: path.join(framesDir, `f${pad(frameIndex)}.jpg`), type: "jpeg", quality: 88 });
    frameIndex += 1;
  }
  console.log(`scene ${scene.id}: ${scene.frames} frames`);
}

await browser.close();
server.kill();

const ffmpegCandidates = [
  path.join(root, "..", "..", "tools", "ffmpeg"),
];
let ffmpegExe = null;
for (const base of ffmpegCandidates) {
  if (!fs.existsSync(base)) continue;
  for (const entry of fs.readdirSync(base)) {
    const candidate = path.join(base, entry, "bin", "ffmpeg.exe");
    if (fs.existsSync(candidate)) { ffmpegExe = candidate; break; }
  }
  if (ffmpegExe) break;
}
if (!ffmpegExe) {
  console.error("ffmpeg not found; frames kept in", framesDir);
  process.exit(2);
}

execFileSync(
  ffmpegExe,
  [
    "-y",
    "-framerate", String(FPS),
    "-i", path.join(framesDir, "f%04d.jpg"),
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "20",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    outPath,
  ],
  { stdio: "inherit" },
);
console.log("video written:", outPath, fs.statSync(outPath).size, "bytes");
