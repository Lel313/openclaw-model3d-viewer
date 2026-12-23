# v0.1.0 — Model 3D Viewer

Première release du plugin OpenClaw **Model 3D Viewer**.

## Fonctionnalités
- Panneau natif dans la Control UI d'OpenClaw (Three.js)
- Import local navigateur : file picker + drag & drop
- Formats : glTF, GLB, OBJ, STL, PLY, FBX
- Gizmos move / rotate / scale, couleur des matériaux, wireframe, reset view
- Undo / Redo : boutons + `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` (50 steps)
- Capture du canvas → snapshot PNG + metadonnées au Gateway → l'agent « regarde le modèle » via sa vision (`model3d_view`)
- Registre serveur des modèles ouverts (state dir du Gateway), accessible de n'importe quel appareil/session
- Fonctionne sur n'importe quelle configuration OpenClaw (dégradation propre sans Control UI / nodes)

## Vidéo de présentation
Asset ci-joint : `model3d-tour.mp4` (40 s, 1280×720) — intro, import, orbit, gizmos, couleur, wireframe, undo/redo, boucle vision de l'agent, outro.

## Install
```sh
npm install
npm run build
openclaw plugins install . --force --accept-capabilities
```
