# v0.1.0 — Model 3D Viewer

First release of the **Model 3D Viewer** OpenClaw plugin.

## Features
- Native panel in the OpenClaw Control UI (Three.js)
- Local browser import: file picker + drag & drop
- Formats: glTF, GLB, OBJ, STL, PLY, FBX
- Move / rotate / scale gizmos, material colors, wireframe, reset view
- Undo / Redo: buttons + `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` (50 steps)
- Canvas capture → PNG snapshot + metadata to the Gateway → the agent « looks at the model » via its vision (`model3d_view`)
- Server-side registry of opened models (Gateway state dir), accessible from any device/session
- Works on any OpenClaw configuration (graceful degradation without Control UI / nodes)

## Presentation video
Attached asset: `model3d-tour.mp4` (40 s, 1280×720) — intro, import, orbit, gizmos, colors, wireframe, undo/redo, agent vision loop, outro.

## Install
```sh
npm install
npm run build
openclaw plugins install . --force --accept-capabilities
```