import { spawn } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const dir = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(dir, "..", "media", "social-preview.png");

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

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "edge-model3d-preview-profile"),
  args: ["--no-first-run", "--no-default-browser-check", "--enable-unsafe-swiftshader"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 640 });
await page.goto("http://127.0.0.1:8765/demo/tour.html", { waitUntil: "networkidle0", timeout: 60000 });
await page.waitForFunction("window.tour && window.tour.ready", { timeout: 30000 });
await page.evaluate(() => window.tour.sceneIntro());
await new Promise((resolve) => setTimeout(resolve, 500));
await page.screenshot({ path: outPath, type: "png" });
await browser.close();
server.kill();
console.log("social preview written:", outPath);
