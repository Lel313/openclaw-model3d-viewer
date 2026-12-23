import { Type } from "typebox";
import { defineFeatureContract } from "openclaw/plugin-sdk/feature-contract";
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
            description: "Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config.",
            input: Type.Object({
                name: Type.String({ maxLength: 200 }),
                format: Type.String({ maxLength: 32 }),
                sizeBytes: Type.Number({ minimum: 0 }),
                dataBase64: Type.String({ maxLength: 16_000_000 }),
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
            description: "Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed.",
            input: Type.Object({
                name: Type.String({ maxLength: 200 }),
                format: Type.String({ maxLength: 32 }),
                pngBase64: Type.String({ maxLength: 8_000_000 }),
                metadata: metadataSchema,
            }),
            output: Type.Object({
                ok: Type.Boolean(),
                modelId: Type.String(),
                snapshotPath: Type.String(),
                error: Type.Optional(Type.String()),
            }),
        },
        "model.remove": {
            kind: "action",
            description: "Remove a model entry and its stored snapshots and file bytes from the registry.",
            input: Type.Object({ modelId: Type.String({ maxLength: 128 }) }),
            output: Type.Object({ ok: Type.Boolean(), removed: Type.Boolean() }),
        },
    },
    events: {},
});
