# Model 3D Viewer — OpenClaw plugin

A native **Model 3D Viewer** panel for the [OpenClaw](https://docs.openclaw.ai) Control UI: load 3D models locally in your browser, tweak them with simple tools, and let the OpenClaw agent *look at* your model through a canvas snapshot.

![Viewer screenshot](demo/demo.png)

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
- **Server-side model registry:** models you open are registered in the Gateway state dir, so they stay reachable from any device or session
- **Upload:** push the current model file to the Gateway registry via `model.upload`
- Works on **any OpenClaw configuration**: degrades gracefully when the Control UI, nodes, or File Transfer are unavailable

## Agent tools

| Tool | Purpose |
| --- | --- |
| `model3d_list` | List models registered on the Gateway |
| `model3d_view` | Return the latest snapshot path for a model (the agent reads the image with vision) |

Backend operations: `models.list`, `model.latest`, `model.register`, `model.upload`, `model.snapshot.submit`, `model.remove`. State lives under the Gateway state dir (`resolveStateDir()/model3d`: `registry.json`, `snapshots/`, `models/`).

## Install

```sh
npm install
npm run build
npm run validate
openclaw plugins install . --force --accept-capabilities
```

Then open the Control UI and select **Model 3D Viewer** in the sidebar. Refresh the page (Ctrl+F5) after a plugin update so the new panel bundle loads.

> Native plugins run trusted code in the Gateway and the browser — install only code you trust.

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
```

## Presentation video

See the video asset attached to the [latest release](https://github.com/Lel313/openclaw-model3d-viewer/releases).

## License

MIT — see [LICENSE](LICENSE).
