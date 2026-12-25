# v0.3.2 — Selection, undo & snapshot transport fixes

The 0.3.x line hardens the viewer panel: clearer object selection, a reliable
undo/redo stack, and a snapshot/upload transport that survives the gateway's
session-action payload limits.

## v0.3.1 — panel UX & undo fixes

- **Click-based selection**: picking happens on `pointerup` without movement
  instead of `pointerdown`. Grabbing a gizmo no longer re-picks the mesh under
  the cursor — previously dragging a small part could snap the selection (and
  the drag) to the fuselage. Orbit and gizmo interactions no longer change the
  selection at all. Parts hidden inside the hull are selected from the Objects
  list, then transformed with their gizmo.
- **Reliable undo/redo**: the journal replay on model load restores state
  without polluting the undo stack; history is cleared when a new model loads
  (stale entries used to make Ctrl+Z silently do nothing); Ctrl+Z / Ctrl+Y /
  Ctrl+Shift+Z now work while focus sits on checkbox or color inputs.
- Undo and redo refresh the Objects list so Hide/Show state stays in sync.

## v0.3.2 — chunked snapshot & upload transport

- **Root cause fixed**: the gateway validates session-action payloads with
  bounded-JSON limits (64 KiB per string, 256 KiB serialized). A full-size PNG
  in base64 is a single string of several hundred KiB, so "Send view to chat"
  was always rejected with `plugin session action payload must be
  JSON-compatible`, and "Store on server" failed for any file above ~48 KiB.
- **Chunked transport**: the viewer splits binaries into sequential
  60,000-character base64 chunks (`uploadId` / `chunkIndex` / `chunkCount`).
  The backend reassembles them per upload (10-minute TTL, bounded session
  count and reassembly cap), then applies the existing size caps and writes
  the snapshot PNG plus metadata, or stores the model bytes server-side.

## Install

```bash
openclaw plugins install . --force --accept-capabilities
```

If the install reports a stuck drain, finish the current agent turn and run
`openclaw plugins reloadAndResume` (or `openclaw plugins reload model3d`
from a shell outside an agent session), then refresh the Control UI with
Ctrl+F5.