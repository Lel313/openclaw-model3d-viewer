# Construction Plan — OpenClaw Model 3D Viewer

Project: `projects/model3d` · OpenClaw plugin (feature plugin, native UI)
Client: Lelio (GitHub: Lel313) · Started: 2026-12-22 ~23:15 · Delegated: « take care of everything »

## Vision

A 3D viewer integrated into OpenClaw as a **distributable plugin**:
- Panel inside the Control UI (docked next to the session, like the Browser/GitHub panel).
- **Local browser** model import (file picker + drag & drop) — the file never leaves the machine for rendering.
- Web formats: **glTF/GLB, OBJ, STL, PLY** (+ FBX if the loader fits within bundle limits).
- Basic edits: move/rotate/scale gizmos, material color, wireframe, reset.
- « **Look at the model** »: canvas capture → PNG + metadata sent to the gateway → the agent reads them (vision + technical context).
- **Server-side registry** of opened models (metadata + hash; optional byte upload for multi-device reopening in v2).
- Secondary sources: gateway host folders and paired nodes (File Transfer plugin) — feature detection, graceful degradation.
- Publication: public GitHub repo + (optional) ClawHub. Presentation video as a bonus.

## Architecture

```
[Control UI browser]
  registerPanel "model3d" panel
    ├─ Three.js scene (OrbitControls, TransformControls, loaders)
    ├─ local import (File API / drag&drop / File System Access if available)
    ├─ canvas capture → PNG + metadata (camera pose, bbox, vertex count, format)
    └─ createFeatureClient → invoke(...)
[Gateway — plugin backend]
  feature contract:
    - models.list        (query, tool: model3d_list)   → registry
    - model.latest       (query, tool: model3d_view)   → latest snapshot (path + metadata)
    - model.upload       (action, UI)                  → optional bytes (cap 8 MiB) → durable state
    - model.snapshot.submit (action, UI)               → PNG + metadata → durable state
    - model.remove       (action, UI)                  → remove from registry
  durable state: under the plugin stateDir (JSON registry + snapshots/)
```

« Look at the model » flow:
1. the user positions the camera in the panel;
2. click « Send view » → `model.snapshot.submit` (base64 PNG + JSON metadata);
3. the user says « look at the model » in chat;
4. the agent calls `model3d_view` → receives snapshot path + metadata;
5. the agent reads the image (view_image / vision) and comments with the technical context.

## Files

- `src/contract.ts` — feature contract (operations, TypeBox schemas, tools)
- `src/index.ts` — backend: operation implementations, durable registry, snapshots
- `src/control-ui.ts` — Three.js panel (import, orbit, gizmos, capture)
- `src/control-ui.css` — panel styles
- `openclaw.plugin.json` — manifest (description, uiCapabilities ["panel"], contracts.tools)
- `package.json` — deps: `three` (runtime, browser bundle)
- `README.md` — installation, compatibility, screenshots
- `LICENSE` — MIT
- `demo/` — sample model + video scripts (video phase)

## Limits and constraints (official OpenClaw docs)

- Plugin APIs are **experimental** → pin `pluginApi >=2026.12.15`, use `openclaw plugins lint/validate`.
- Native UI = trusted JS with the operator's permissions → README with a trust warning.
- Native UI requires HTTPS or trusted loopback → detection + help message if absent.
- Browser bundle sizes: 4 MiB/asset, 8 MiB total, 128 assets → Three.js + loaders OK; FBXLoader to be tested at build time.
- Ops = bounded JSON → upload cap 8 MiB (base64), snapshot cap 4 MiB; explicit error beyond that.
- Unknown manifest fields are ignored by older versions → no regression.

## Compatibility matrix

| Config | Panel | Agent tools | File sources |
|---|---|---|---|
| Control UI HTTPS/app, native UI on | ✅ | ✅ | browser-local ✅ |
| native UI opt-out / plain HTTP LAN | ❌ (help message) | ✅ | browser-local ✅ (if page is served) |
| TUI / headless | ❌ | ✅ | gateway host + nodes ✅ |
| no paired nodes | ✅ | ✅ | hides the « nodes » source |
| limited viewer scopes | partial | depends on scopes | same |

## Phases

1. **Scaffold + inventory** — ✅ done (gh auth Lel313 ✅, node/npm ✅, git ✅; ffmpeg/blender/sag absent → to be resolved in the video phase)
2. **Backend** — contract + durable registry + snapshots + tools. Acceptance: `plugins validate` OK, tools exposed in `tools.effective`.
3. **3D panel** — Three.js, local import, orbit, gizmos, materials, capture. Acceptance: build OK, panel mounts in the Control UI.
4. **Install + smoke test** — `openclaw plugins install .`, reload, inspect, logs, panel screenshot. Acceptance: plugin active, viewer interactive.
5. **GitHub** — public repo `Lel313/openclaw-model3d`, README + LICENSE, push. Acceptance: documented clone + install works.
6. **Video** — pipeline: portable ffmpeg (or winget), frames via headless Edge + puppeteer-core on the viewer (turntable of the sample model), ffmpeg assembly, narration if a TTS voice is available (otherwise on-screen text). Acceptance: ~30–60 s MP4 deliverable in the repo or workspace.
7. **Final report** — honest summary (tested vs assumed) + memory notes.

## Risks

- Experimental SDK API: the generated scaffold + installed `.d.ts` are the source of truth; if a capability is missing (durable storage), fall back to files in the documented stateDir or `host.recoveryStorage`-like approaches browser-side + gateway registry via RPC.
- FBXLoader: if the build exceeds limits → document « v1 formats » without FBX.
- Video: no blender/ffmpeg/sag → portable solutions; if impossible that night, deliver the documented pipeline + ready script.

## v2 — live editing by the agent (2026-12-23, requested by Lelio)

Goal: the AI makes changes directly under the user's eyes and the model updates as the edits happen.

- **Gateway-side edit journal**: `edits/<modelId>.json` (append-only, 500-command cap, `revision`/`firstIndex` cursor); written by `model.edit`, read by `model.sync`.
- **Contract**: `model.edit` (action + agent tool `model3d_edit`: transform position/rotation/scale, color hex, wireframe bool, optional `mesh` to target a subset); `model.sync` (action, no tool — panel polling).
- **Panel**: polls `model.sync` every 700 ms when a model is open and registered; applies commands through the edit helpers (same paths as the buttons → shared undo/redo stack, Ctrl+Z also undoes agent edits); CSS flash on the view + status line « Agent applied N edits live ».
- **Cleanup**: `model.remove` also deletes the journal.
- v0.2.0 state: build ✅ validate ✅; installed on the gateway (generation 9, after the bounded-JSON output fix); live-edit flow verified end-to-end (`model3d_edit` → journal → panel sync).