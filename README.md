# Model 3D Viewer — OpenClaw plugin

A native **Model 3D Viewer** panel for the [OpenClaw](https://docs.openclaw.ai) Control UI: load 3D models locally in your browser, tweak them with simple tools, and let the OpenClaw agent *look at* your model through a canvas snapshot.

## ▶ Demo

![Animated preview](media/demo-preview.gif)

*Animated preview — orbit + gizmos loop (640×360, 12 s).*

![Editing preview](media/demo-preview-edit.gif)

*Animated preview — material color · wireframe · undo/redo (640×360, 10 s).*

*The full 40 s presentation video (1280×720, H.264) is attached to the release and plays in any browser: [model3d-tour.mp4 — v0.1.0](https://github.com/Lel313/openclaw-model3d-viewer/releases/download/v0.1.0/model3d-tour.mp4).*

*Note: GitHub only renders an inline video player for files uploaded through its web editor (CSP blocks committed `.mp4`), so the animated GIF is the inline preview here and the release asset is the full video.*

![Viewer screenshot](demo/demo.png)

## Quick install

```sh
git clone https://github.com/Lel313/openclaw-model3d-viewer
cd openclaw-model3d-viewer
npm install
npm run build
npm run validate
openclaw plugins install . --force --accept-capabilities
```

Then **Ctrl+F5** the OpenClaw Control UI and select **Model 3D Viewer** in the sidebar.
The full walkthrough (prerequisites, what each flag does, verification, uninstall, troubleshooting) is in [Install (step by step)](#install-step-by-step) below.

## Features

- **Docked native panel** in the OpenClaw Control UI (no Labs opt-in required)
- **Local import** in the browser: file picker + drag & drop
- **Formats:** glTF (`.gltf`), binary glTF (`.glb`), `.obj`, `.stl`, `.ply`, `.fbx`
- **Basic edits:**
  - Move / rotate / scale gizmos (TransformControls)
  - Material color picker
  - Wireframe toggle
  - Reset view
  - **Undo / Redo** (buttons + `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z`, 50-step history)
- **Agent vision loop:** *Capture* sends a PNG snapshot of the canvas plus metadata to the Gateway, so the agent can inspect the model you are looking at ("look at the model")
- **Agent-triggered capture (v0.3.3):** the `model3d_capture` tool makes the open panel render its current camera view and return the snapshot — no manual "Send view to chat" click needed; the call waits up to 15 s for the panel and fails with a clear message when no panel is open
- **Session persistence (v0.3.3):** camera, target, selection and hidden objects are autosaved per model; opening a model also stores its bytes server-side, so closing the OpenClaw page and coming back — on this or any other device — reopens the same model with the same view
- **Live agent edits (v0.2.0):** the agent can change the model while you watch — moves, rotations, colors, wireframe appear in your open panel within ~1 s (flash + status line), and **Ctrl+Z undoes them too** (shared undo stack)
- **Server-side model registry:** models you open are registered in the Gateway state dir, so they stay reachable from any device or session
- **Upload:** push the current model file to the Gateway registry via `model.upload`
- Works on **any OpenClaw configuration**: degrades gracefully when the Control UI, nodes, or File Transfer are unavailable

## Agent tools

| Tool | Purpose |
| --- | --- |
| `model3d_list` | List models registered on the Gateway |
| `model3d_view` | Return the latest snapshot path for a model (the agent reads the image with vision) |
| `model3d_edit` | Apply live edits (transform / color / wireframe) to a registered model; the open panel shows them in real time |
| `model3d_capture` | Render the open panel's current view and return the snapshot path + metadata (waits up to 15 s for the panel) |

Backend operations: `models.list`, `model.latest`, `model.register`, `model.upload`, `model.snapshot.submit`, `model.remove`, `model.edit` (agent), `model.capture` (agent), `model.sync`, `model.panel.save`, `model.panel.last` and `model.fetch` (panel). State lives under the Gateway state dir (`resolveStateDir()/model3d`: `registry.json`, `snapshots/`, `models/`, `edits/`, `panels/`).

### How live agent edits work (v0.2.0)

1. You open a model in the panel → it registers server-side and the panel starts polling `model.sync` every 700 ms with a journal cursor.
2. The agent calls `model3d_edit` (kinds: `transform` with `position`/`rotation`/`scale` 3-number arrays, `color` with `hex`, `wireframe` with a boolean; optional `mesh` name substring to scope the edit) → the Gateway appends the commands to a per-model journal (`edits/<id>.json`, 500-command cap).
3. Your panel picks up the new commands on the next poll and applies them to the Three.js scene, pushes them onto the local undo stack, flashes the view and updates the status line.
4. `Ctrl+Z` / `Ctrl+Y` undo or redo agent edits just like your own edits.

Try it: open a model, then ask the agent « move the duck a bit to the left » or « make it wireframe » and watch the panel update live.

## Install (step by step)

**Prerequisites**

- Node.js (tested with v26; any recent LTS works)
- An OpenClaw installation with a **running Gateway** (the install command applies changes through it)
- Only install code you trust: a local-path plugin runs trusted code in the Gateway *and* in your browser.

**Steps**

```sh
git clone https://github.com/Lel313/openclaw-model3d-viewer
cd openclaw-model3d-viewer

npm install        # deps: three.js (viewer) + dev tools (esbuild, typescript, puppeteer-core for the demo harness)
npm run build      # bundles the Gateway backend (dist/index.js) and the native Control UI assets (dist/control-ui/<hash>/…)
npm run validate   # checks plugin metadata + UI assets → expect {"valid": true, "errors": []}

openclaw plugins install . --force --accept-capabilities
```

What the install command does, flag by flag:

- `.` — install from this local directory (the Gateway copies the built package into `~/.openclaw/extensions/model3d` and records it in its plugin registry)
- `--force` — replace an existing installation of the same plugin id (needed when updating)
- `--accept-capabilities` — accept the capabilities the plugin declares (here: a native Control UI panel + agent tools); without it the Gateway asks for approval

You may see a warning that a local path is "outside ClawHub review and trust metadata" — that is expected for a git install; it is your trust decision.

**Use it**

1. Open the OpenClaw Control UI and **refresh the page (Ctrl+F5)** so it re-syncs plugin surfaces.
2. In the sidebar, select **Model 3D Viewer**.
3. Import a model with the file button or drag & drop (`.glb`, `.gltf`, `.obj`, `.stl`, `.ply`, `.fbx`).
4. Tweak with the gizmos / color / wireframe, then **Capture** to send a framed view to chat — ask the agent to "look at the model" and it reads the snapshot with its vision.

**Verify the install**

```sh
openclaw plugins list          # model3d should show "enabled"
openclaw plugins doctor        # no load issues reported for model3d
openclaw plugins registry --json   # "state": "fresh", no differences for model3d
```

Models you open are registered server-side under the Gateway state dir (`model3d/registry.json`, `snapshots/`, `models/`), so they stay reachable from any device or session.

## Uninstall

```sh
openclaw plugins uninstall model3d
```

The Gateway-side state (registry, snapshots, uploaded models) stays under the state dir; delete that `model3d` folder if you want a full clean.

## Troubleshooting

- **Panel button missing from the Control UI sidebar after an update** — the persisted plugin registry went `stale` (typical after copying `dist/` + manifests by hand). Fix: reinstall through the Gateway (`openclaw plugins install . --force --accept-capabilities`), confirm `openclaw plugins registry --json` shows `"state": "fresh"`, then Ctrl+F5 the Control UI.
- **`openclaw plugins reload model3d` times out** ("admitted work did not settle within 60s") — retained plugin work blocks the drain. Use `openclaw plugins reload model3d --wait` for a bounded 10-minute drain.
- **Install command seems to hang after printing the result** — the effect is usually already applied; verify with `openclaw plugins list` / `registry --json` before retrying.
- **Native UI not showing at all** — check for an advanced native UI opt-out in your config: https://docs.openclaw.ai/plugins/feature-plugins#enable-custom-plugin-ui

## Update after source edits

```sh
npm run build
openclaw plugins install . --force --accept-capabilities   # reliable: applies through the running Gateway and refreshes the persisted plugin registry
```

Prefer the reinstall above over copying `dist/` + manifests by hand: a manual copy leaves the persisted plugin registry `stale` (`openclaw plugins registry --json` → `"state": "stale"`, reason `stale-manifest`) and the panel silently disappears from the Control UI sidebar. `openclaw plugins registry --refresh` is offline-only (requires the Gateway to be stopped), so reinstalling through the Gateway is the in-service fix.

After a backend-only reload, `openclaw plugins reload model3d --wait` also works (`--wait` uses the bounded drain; a plain reload can time out while retained plugin work settles). Verify with `openclaw plugins registry --json` (`state: fresh`, no differences) and refresh the Control UI page (Ctrl+F5) so it re-syncs plugin surfaces.

## Development

- `src/contract.ts` — typed plugin contract (operations + agent tools)
- `src/index.ts` — Gateway backend (registry, snapshots, uploads)
- `src/control-ui.ts` + `src/control-ui.css` — native panel (Three.js)
- `demo/` — headless demo harness (Puppeteer + Edge) used to verify rendering and produce screenshots

```sh
npm run build     # esbuild bundles for node + browser
npm run validate  # openclaw plugins validate --json
npm run clean     # drop stale dist/control-ui/<hash> bundles (build only keeps the referenced one)
```

`openclaw plugins build` writes a new content-hashed bundle under `dist/control-ui/` on each build but does not remove the older ones, so run `npm run clean` after building (or before packing) to keep the repo and published package slim — each stale copy embeds a full Three.js bundle.

## Contributors

- **[Lel313](https://github.com/Lel313)** — creator, tester and maintainer
- **[OpenClaw](https://github.com/openclaw/openclaw)** — AI agent assistant that designed and built the plugin: typed contract, Gateway backend, native Three.js panel, live edit sync (v0.2.0), demo harness, video and docs

## License

MIT — see [LICENSE](LICENSE).
