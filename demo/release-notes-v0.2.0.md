# v0.2.0 — Live agent edits

The agent can now edit your 3D model **while you watch** — changes appear in your open panel within ~1 second.

## What's new

- **`model3d_edit` agent tool**: apply live edits to any registered model — transforms (position / rotation / scale), material colors (hex), wireframe toggle. Optional `mesh` name filter to target part of the model.
- **Gateway edit journal** (`edits/<modelId>.json`, append-only, 500-command cap): edits are queued server-side and the panel polls them every 700 ms (`model.sync`).
- **Shared undo stack**: agent edits go through the same apply path as the manual tools — **Ctrl+Z undoes them too**.
- **Live feedback**: view flash + status line « Agent applied N edits live ».
- **Robustness fix**: operation outputs no longer carry explicit `undefined` properties, which the Gateway's bounded-JSON validation rejected (`model3d_list` used to fail for models without server-stored bytes).

## Try it

1. Open a model in the Model 3D Viewer panel.
2. Ask the agent: « move the duck a bit to the left » / « make it wireframe » / « paint the wings red ».
3. Watch it update in your panel (~1 s). Ctrl+Z to undo.

## Install

Same as before:

```sh
openclaw plugins install . --force --accept-capabilities
```

Then Ctrl+F5 the Control UI.