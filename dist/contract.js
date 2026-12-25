import { Type } from "typebox";
import { defineFeatureContract } from "openclaw/plugin-sdk/feature-contract";
// The gateway caps session-action payloads at 64 KiB per string and
// 256 KiB serialized (isPluginJsonValue limits), so large binaries are
// uploaded in chunks of at most this many base64 characters.
export const CHUNK_CHAR_LIMIT = 60_000;
const metadataSchema = Type.Object({
    cameraPosition: Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }),
    cameraTarget: Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }),
    boundingBox: Type.Optional(Type.Object({
        min: Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }),
        max: Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }),
    })),
    vertexCount: Type.Optional(Type.Integer({ minimum: 0 })),
    triangleCount: Type.Optional(Type.Integer({ minimum: 0 })),
    materialColors: Type.Optional(Type.Array(Type.Object({ name: Type.String(), hex: Type.String() }), { maxItems: 64 })),
});
const editCommandSchema = Type.Object({
    kind: Type.Union([Type.Literal("transform"), Type.Literal("color"), Type.Literal("wireframe"), Type.Literal("capture")]),
    position: Type.Optional(Type.Array(Type.Number(), { minItems: 3, maxItems: 3 })),
    rotation: Type.Optional(Type.Array(Type.Number(), { minItems: 3, maxItems: 3 })),
    scale: Type.Optional(Type.Array(Type.Number(), { minItems: 3, maxItems: 3 })),
    hex: Type.Optional(Type.String({ pattern: "^#[0-9a-fA-F]{6}$" })),
    wireframe: Type.Optional(Type.Boolean()),
    mesh: Type.Optional(Type.String({ maxLength: 120 })),
}, { additionalProperties: false });
const panelStateSchema = Type.Object({
    savedAt: Type.String({ maxLength: 40 }),
    fileName: Type.String({ maxLength: 200 }),
    format: Type.String({ maxLength: 32 }),
    cameraPosition: Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }),
    cameraTarget: Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }),
    selectionName: Type.Optional(Type.String({ maxLength: 200 })),
    hiddenNames: Type.Optional(Type.Array(Type.String({ maxLength: 200 }), { maxItems: 512 })),
});
const modelEntrySchema = Type.Object({
    id: Type.String(),
    name: Type.String(),
    format: Type.String(),
    sizeBytes: Type.Number(),
    openedAt: Type.String(),
    stored: Type.Boolean(),
    snapshots: Type.Integer(),
    filePath: Type.Optional(Type.String()),
});
export const contract = defineFeatureContract({
    pluginId: "model3d",
    operations: {
        "models.list": {
            kind: "query",
            description: "List 3D models known to this OpenClaw installation: ones opened in the 3D Viewer panel or uploaded to the server. Returns id, name, format, size, whether the file bytes are stored server-side, and snapshot count.",
            input: Type.Object({}, { additionalProperties: false }),
            output: Type.Object({ models: Type.Array(modelEntrySchema) }),
            tool: { name: "model3d_list", label: "List 3D models" },
        },
        "model.latest": {
            kind: "query",
            description: "Get the most recent viewer snapshot of a 3D model: the absolute file path of the rendered PNG plus camera and mesh metadata. To see the model as the user framed it, open the image at snapshotPath with your image/vision tool, then comment using the metadata (camera angle, bounding box, vertex count).",
            input: Type.Object({ modelId: Type.Optional(Type.String({ maxLength: 128 })) }),
            output: Type.Object({
                found: Type.Boolean(),
                modelId: Type.Optional(Type.String()),
                snapshotPath: Type.Optional(Type.String()),
                metadata: Type.Optional(metadataSchema),
                message: Type.Optional(Type.String()),
            }),
            tool: { name: "model3d_view", label: "View latest 3D model snapshot" },
        },
        "model.register": {
            kind: "action",
            description: "Register a 3D model opened in the viewer with metadata only (bytes stay on the client machine). Use from the viewer panel; not for agents.",
            input: Type.Object({
                name: Type.String({ maxLength: 200 }),
                format: Type.String({ maxLength: 32 }),
                sizeBytes: Type.Number({ minimum: 0 }),
            }),
            output: Type.Object({ ok: Type.Boolean(), modelId: Type.String() }),
        },
        "model.upload": {
            kind: "action",
            description: "Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config. Large files arrive in base64 chunks (uploadId/chunkIndex/chunkCount) because the gateway caps session-action payloads; the final chunk completes the upload.",
            input: Type.Object({
                name: Type.String({ maxLength: 200 }),
                format: Type.String({ maxLength: 32 }),
                sizeBytes: Type.Number({ minimum: 0 }),
                dataBase64: Type.String({ maxLength: CHUNK_CHAR_LIMIT }),
                uploadId: Type.Optional(Type.String({ maxLength: 64 })),
                chunkIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 511 })),
                chunkCount: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
            }),
            output: Type.Object({
                ok: Type.Boolean(),
                modelId: Type.String(),
                stored: Type.Boolean(),
                error: Type.Optional(Type.String()),
            }),
        },
        "model.snapshot.submit": {
            kind: "action",
            description: "Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed. Large PNGs arrive in base64 chunks (uploadId/chunkIndex/chunkCount) because the gateway caps session-action payloads; the final chunk completes the snapshot.",
            input: Type.Object({
                name: Type.String({ maxLength: 200 }),
                format: Type.String({ maxLength: 32 }),
                pngBase64: Type.String({ maxLength: CHUNK_CHAR_LIMIT }),
                metadata: metadataSchema,
                uploadId: Type.Optional(Type.String({ maxLength: 64 })),
                chunkIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 511 })),
                chunkCount: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
            }),
            output: Type.Object({
                ok: Type.Boolean(),
                modelId: Type.String(),
                snapshotPath: Type.String(),
                error: Type.Optional(Type.String()),
            }),
        },
        "model.panel.save": {
            kind: "action",
            description: "Internal: the 3D Viewer panel stores its session state (camera, target, selection, hidden objects, file name/format) per model so a closed page can reopen the same model with the same view on any device.",
            input: Type.Object({
                modelId: Type.String({ maxLength: 128 }),
                state: panelStateSchema,
            }),
            output: Type.Object({ ok: Type.Boolean(), modelId: Type.String() }),
        },
        "model.panel.last": {
            kind: "query",
            description: "Internal: return the most recently saved viewer session state (model id + camera/selection state), or found:false when no panel session was saved yet.",
            input: Type.Object({}, { additionalProperties: false }),
            output: Type.Object({
                found: Type.Boolean(),
                modelId: Type.Optional(Type.String()),
                state: Type.Optional(panelStateSchema),
                message: Type.Optional(Type.String()),
            }),
        },
        "model.fetch": {
            kind: "action",
            description: "Internal: stream one base64 chunk of a model's server-stored bytes (chunkIndex based) so the viewer panel can reopen a stored model from any device.",
            input: Type.Object({
                modelId: Type.String({ maxLength: 128 }),
                chunkIndex: Type.Integer({ minimum: 0, maximum: 1023 }),
            }),
            output: Type.Object({
                ok: Type.Boolean(),
                modelId: Type.String(),
                dataBase64: Type.String({ maxLength: CHUNK_CHAR_LIMIT }),
                chunkCount: Type.Integer({ minimum: 0 }),
                done: Type.Boolean(),
                error: Type.Optional(Type.String()),
            }),
        },
        "model.capture": {
            kind: "action",
            description: "Trigger the open 3D Viewer panel to render its current camera view and return the snapshot path plus camera/mesh metadata, without the user clicking 'Send view to chat'. Queues a capture command the panel polls; waits up to 15 s for the panel to submit the snapshot. Fails with a message when no panel is open on this installation.",
            input: Type.Object({ modelId: Type.Optional(Type.String({ maxLength: 128 })) }),
            output: Type.Object({
                ok: Type.Boolean(),
                modelId: Type.Optional(Type.String()),
                snapshotPath: Type.Optional(Type.String()),
                metadata: Type.Optional(metadataSchema),
                message: Type.Optional(Type.String()),
            }),
            tool: { name: "model3d_capture", label: "Capture the viewer's current view" },
        },
        "model.remove": {
            kind: "action",
            description: "Remove a model entry and its stored snapshots and file bytes from the registry.",
            input: Type.Object({ modelId: Type.String({ maxLength: 128 }) }),
            output: Type.Object({ ok: Type.Boolean(), removed: Type.Boolean() }),
        },
        "model.edit": {
            kind: "action",
            description: "Apply live edits to a 3D model that is registered in the Model 3D Viewer. The user's open panel shows the changes within about a second, in the order you send them, and the user can undo them with Ctrl+Z. Edit kinds: transform (position/rotation/scale as 3-number arrays, applied to the selected mesh or the whole model), color (hex #rrggbb on materials), wireframe (boolean). Optional `mesh`: a substring of a mesh name to limit the scope. `modelId` optional; defaults to the most recently opened model.",
            input: Type.Object({
                modelId: Type.Optional(Type.String({ maxLength: 128 })),
                edits: Type.Array(editCommandSchema, { minItems: 1, maxItems: 32 }),
            }),
            output: Type.Object({
                ok: Type.Boolean(),
                modelId: Type.String(),
                applied: Type.Integer({ minimum: 0 }),
                revision: Type.Integer({ minimum: 0 }),
                error: Type.Optional(Type.String()),
            }),
            tool: { name: "model3d_edit", label: "Edit the 3D model live in the viewer panel" },
        },
        "model.sync": {
            kind: "action",
            description: "Internal: the viewer panel polls this to receive agent edit commands in order (journal cursor based). Not intended for agents.",
            input: Type.Object({
                modelId: Type.String({ maxLength: 128 }),
                cursor: Type.Integer({ minimum: 0 }),
            }),
            output: Type.Object({
                ok: Type.Boolean(),
                exists: Type.Boolean(),
                revision: Type.Integer({ minimum: 0 }),
                firstIndex: Type.Integer({ minimum: 0 }),
                commands: Type.Array(editCommandSchema),
            }),
        },
    },
    events: {},
});
