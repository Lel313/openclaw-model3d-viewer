# Plan de construction — OpenClaw Model 3D Viewer

Projet : `projects/model3d` · Plugin OpenClaw (feature plugin, UI native)
Cible : Lelio (GitHub : Lel313) · Démarré : 2026-12-22 ~23h15 · Delegué : « t'occupe de tout »

## Vision

Un viewer 3D intégré à OpenClaw sous forme de **plugin distribuable** :
- Panneau dans le Control UI (docké à côté de la session, comme le panneau Browser/GitHub).
- Import de modèles **local navigateur** (file picker + drag & drop) — le fichier ne quitte pas la machine pour le rendu.
- Formats web : **glTF/GLB, OBJ, STL, PLY** (+ FBX si le loader tient dans les limites de bundle).
- Modifs basiques : gizmos move/rotate/scale, couleur/matériau, wireframe, reset.
- « **Regarde le modèle** » : capture du canvas → PNG + métadonnées envoyés au gateway → l'agent les lit (vision + contexte technique).
- **Registre serveur** des modèles ouverts (métadonnées + hash ; upload optionnel des bytes pour re-ouverture multi-appareils en v2).
- Sources secondaires : dossiers du gateway host et nodes appairés (File Transfer plugin) — détection de features, dégradation propre.
- Publication : repo GitHub public + (option) ClawHub. Vidéo de présentation en bonus.

## Architecture

```
[Control UI navigateur]
  panneau registerPanel "model3d"
    ├─ Three.js scene (OrbitControls, TransformControls, loaders)
    ├─ import local (File API / drag&drop / File System Access si dispo)
    ├─ capture canvas → PNG + métadonnées (pose caméra, bbox, vertex count, format)
    └─ createFeatureClient → invoke(...)
[Gateway — backend plugin]
  feature contract :
    - models.list        (query, tool: model3d_list)   → registre
    - model.latest       (query, tool: model3d_view)   → dernier snapshot (path + métadonnées)
    - model.upload       (action, UI)                  → bytes optionnels (cap 8 MiB) → state durable
    - model.snapshot.submit (action, UI)               → PNG + métadonnées → state durable
    - model.remove       (action, UI)                  → retire du registre
  state durable : sous stateDir du plugin (registre JSON + snapshots/)
```

Flux « regarde le modèle » :
1. utilisateur positionne la caméra dans le panneau ;
2. clic « Envoyer la vue » → `model.snapshot.submit` (PNG base64 + métadonnées JSON) ;
3. l'utilisateur dit « regarde le modèle » dans le chat ;
4. l'agent appelle `model3d_view` → reçoit le chemin du snapshot + métadonnées ;
5. l'agent lit l'image (view_image / vision) et commente avec le contexte technique.

## Fichiers

- `src/contract.ts` — contrat feature (opérations, schémas TypeBox, tools)
- `src/index.ts` — backend : implémentation des opérations, registre durable, snapshots
- `src/control-ui.ts` — panneau Three.js (import, orbit, gizmos, capture)
- `src/control-ui.css` — styles du panneau
- `openclaw.plugin.json` — manifest (description, uiCapabilities ["panel"], contracts.tools)
- `package.json` — deps : `three` (runtime, bundle browser)
- `README.md` — installation, compatibilité, captures d'écran
- `LICENSE` — MIT
- `demo/` — modèle d'exemple + scripts vidéo (phase vidéo)

## Limites et contraintes (doc officielle OpenClaw)

- APIs plugin **expérimentales** → épingler `pluginApi >=2026.12.15`, `openclaw plugins lint/validate`.
- UI native = JS de confiance avec les permissions de l'opérateur → README avec avertissement trust.
- UI native exige HTTPS ou loopback fiable → détection + message d'aide si absent.
- Tailles bundle browser : 4 MiB/asset, 8 MiB total, 128 assets → Three.js + loaders OK ; FBXLoader à tester au build.
- Ops = JSON borné → cap upload 8 MiB (base64), cap snapshot 4 MiB ; erreur explicite au-delà.
- Champs manifest inconnus ignorés par les anciennes versions → pas de régression.

## Matrice de compatibilité

| Config | Panneau | Tools agent | Sources fichiers |
|---|---|---|---|
| Control UI HTTPS/app, native UI on | ✅ | ✅ | navigateur-local ✅ |
| native UI opt-out / plain HTTP LAN | ❌ (message d'aide) | ✅ | navigateur-local ✅ (si page servie) |
| TUI / headless | ❌ | ✅ | gateway host + nodes ✅ |
| sans nodes appairés | ✅ | ✅ | masque la source « nodes » |
| viewer scopes limités | partiel | selon scopes | idem |

## Phases

1. **Scaffold + inventaire** — ✅ fait (gh auth Lel313 ✅, node/npm ✅, git ✅ ; ffmpeg/blender/sag absent → à résoudre phase vidéo)
2. **Backend** — contrat + registre durable + snapshots + tools. Acceptation : `plugins validate` OK, tools exposés dans `tools.effective`.
3. **Panneau 3D** — Three.js, import local, orbit, gizmos, matériaux, capture. Acceptation : build OK, panneau monte dans le Control UI.
4. **Install + smoke test** — `openclaw plugins install .`, reload, inspect, logs, capture d'écran du panneau. Acceptation : plugin actif, viewer interactif.
5. **GitHub** — repo public `Lel313/openclaw-model3d`, README + LICENSE, push. Acceptation : clone + install documentés fonctionnels.
6. **Vidéo** — pipeline : ffmpeg portable (ou winget), frames via headless Edge + puppeteer-core sur le viewer (turntable du modèle d'exemple), montage ffmpeg, narration si voix TTS dispo (sinon texte à l'écran). Acceptation : MP4 ~30-60s livrable dans le repo ou workspace.
7. **Rapport final** — résumé honnête (testé vs supposé) + notes mémoire.

## Risques

- API SDK expérimentale : le scaffold généré + les `.d.ts` installés font foi ; si une capacité manque (storage durable), repli sur fichiers dans le stateDir documenté ou sur `host.recoveryStorage`-like approaches côté browser + registre gateway via RPC.
- FBXLoader : si le build dépasse les limites → documenter « formats v1 » sans FBX.
- Vidéo : pas de blender/ffmpeg/sag → solutions portables ; si impossible cette nuit, livrer le pipeline documenté + script prêt.

## v2 — édition live par l'agent (2026-12-23, demandé par Lelio)

Objectif : l'IA fait les changements directement sous les yeux de l'utilisateur et le modèle s'actualise au fur et à mesure.

- **Journal d'éditions côté Gateway** : `edits/<modelId>.json` (append-only, cap 500 commandes, cursor `revision`/`firstIndex`) ; écrit par `model.edit`, lu par `model.sync`.
- **Contract** : `model.edit` (action + tool agent `model3d_edit` : transform position/rotation/scale, color hex, wireframe bool, `mesh` optionnel pour cibler un sous-ensemble) ; `model.sync` (action, pas de tool — polling du panneau).
- **Panneau** : poll `model.sync` toutes les 700 ms quand un modèle est ouvert et enregistré ; applique les commandes via les helpers d'édition (mêmes chemins que les boutons → stack undo/redo partagée, Ctrl+Z marche aussi sur les modifs de l'agent) ; flash CSS du view + status line « Agent applied N edits live ».
- **Cleanup** : `model.remove` supprime aussi le journal.
- État v0.2.0 : build ✅ validate ✅ ; install gateway en cours au moment du flush ; republish ClawHub/GitHub tag à faire après validation utilisateur.
