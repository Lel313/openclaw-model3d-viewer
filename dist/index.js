import * as fs from "node:fs";
import * as path from "node:path";
import { defineFeaturePlugin } from "openclaw/plugin-sdk/feature-plugin";
import { resolveStateDir } from "openclaw/plugin-sdk/state-paths";
import { contract } from "./contract.js";
const MAX_JOURNAL_COMMANDS = 500;
const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;
const DEFAULT_MAX_UPLOAD_MIB = 6;
const DEFAULT_MAX_SNAPSHOT_MIB = 2;
// The gateway caps session-action payloads at 64 KiB per string and
// 256 KiB serialized (isPluginJsonValue limits), so the viewer sends
// large binaries in base64 chunks. Chunks are reassembled per uploadId;
// sessions are pruned by age and count so abandoned uploads cannot
// accumulate in memory.
const UPLOAD_SESSION_TTL_MS = 10 * 60 * 1000;
const MAX_UPLOAD_SESSIONS = 8;
const MAX_SESSION_ACCUMULATED_MIB = 24;
const uploadSessions = new Map();
function panelPath(modelId) {
    return path.join(stateRoot(), "panels", `${safeName(modelId)}.json`);
}
function writePanelState(modelId, state) {
    ensureDirs();
    const tmp = `${panelPath(modelId)}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(state));
    fs.renameSync(tmp, panelPath(modelId));
}
function readLatestPanelState() {
    const dir = path.join(stateRoot(), "panels");
    let names = [];
    try {
        names = fs.readdirSync(dir);
    }
    catch {
        return null;
    }
    let best = null;
    for (const name of names) {
        if (!name.endsWith(".json") || name.endsWith(".tmp"))
            continue;
        try {
            const parsed = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
            if (typeof parsed?.savedAt !== "string" || !Array.isArray(parsed.cameraPosition))
                continue;
            const modelId = name.slice(0, -5);
            if (!best || parsed.savedAt > best.state.savedAt)
                best = { modelId, state: parsed };
        }
        catch {
            // unreadable session file: skip
        }
    }
    return best;
}
const FETCH_CHUNK_CHAR_LIMIT = 60_000;
const CAPTURE_TIMEOUT_MS = 15_000;
const CAPTURE_POLL_MS = 400;
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
function pruneUploadSessions() {
    const now = Date.now();
    for (const [uploadId, session] of uploadSessions) {
        if (now - session.createdAt > UPLOAD_SESSION_TTL_MS)
            uploadSessions.delete(uploadId);
    }
    if (uploadSessions.size <= MAX_UPLOAD_SESSIONS)
        return;
    const byAge = [...uploadSessions.entries()].sort((a, b) => a[1].createdAt - b[1].createdAt);
    for (const [uploadId] of byAge.slice(0, uploadSessions.size - MAX_UPLOAD_SESSIONS)) {
        uploadSessions.delete(uploadId);
    }
}
function collectChunks(input, chunk, meta) {
    const uploadId = input.uploadId ?? "";
    if (uploadId === "") {
        // single-shot payload (small enough to fit one session action)
        return { pending: false, base64: chunk, meta };
    }
    const expected = input.chunkCount ?? 1;
    const index = input.chunkIndex ?? 0;
    let session = uploadSessions.get(uploadId);
    if (!session || session.expected !== expected || session.name !== meta.name || session.format !== meta.format) {
        session = {
            createdAt: Date.now(),
            name: meta.name,
            format: meta.format,
            sizeBytes: meta.sizeBytes,
            chunks: new Array(expected),
            received: 0,
            expected,
            accumulatedChars: 0,
        };
        uploadSessions.set(uploadId, session);
    }
    if (index >= expected || session.chunks[index] !== undefined) {
        return { pending: false, error: `Chunk ${index} is out of range or duplicated for upload ${uploadId}. Restart the upload.` };
    }
    if (session.accumulatedChars + chunk.length > MAX_SESSION_ACCUMULATED_MIB * 1024 * 1024) {
        return { pending: false, error: `Upload exceeds the ${MAX_SESSION_ACCUMULATED_MIB} MiB reassembly cap.` };
    }
    session.chunks[index] = chunk;
    session.received += 1;
    session.accumulatedChars += chunk.length;
    if (session.received < session.expected)
        return { pending: true };
    const base64 = session.chunks.join("");
    uploadSessions.delete(uploadId);
    return { pending: false, base64, meta };
}
function stateRoot() {
    return path.join(resolveStateDir(), "model3d");
}
function registryPath() {
    return path.join(stateRoot(), "registry.json");
}
function ensureDirs() {
    const root = stateRoot();
    fs.mkdirSync(path.join(root, "snapshots"), { recursive: true });
    fs.mkdirSync(path.join(root, "models"), { recursive: true });
    fs.mkdirSync(path.join(root, "edits"), { recursive: true });
    fs.mkdirSync(path.join(root, "panels"), { recursive: true });
}
function readRegistry() {
    try {
        const raw = fs.readFileSync(registryPath(), "utf8");
        const parsed = JSON.parse(raw);
        if (parsed?.version === 1 && Array.isArray(parsed.models)) {
            return parsed;
        }
    }
    catch {
        // missing or corrupt registry: start fresh (file is backed up separately if declared)
    }
    return { version: 1, models: [] };
}
function writeRegistry(registry) {
    ensureDirs();
    const tmp = `${registryPath()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(registry, null, 2));
    fs.renameSync(tmp, registryPath());
}
function newId() {
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}
function safeName(name) {
    return name.replace(/[^\w.-]+/g, "_").slice(0, 120);
}
function editsPath(modelId) {
    return path.join(stateRoot(), "edits", `${safeName(modelId)}.json`);
}
function readJournal(modelId) {
    try {
        const raw = fs.readFileSync(editsPath(modelId), "utf8");
        const parsed = JSON.parse(raw);
        if (parsed?.version === 1 && Array.isArray(parsed.commands))
            return parsed;
    }
    catch {
        // no journal yet for this model
    }
    return null;
}
function writeJournal(modelId, journal) {
    ensureDirs();
    const tmp = `${editsPath(modelId)}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(journal));
    fs.renameSync(tmp, editsPath(modelId));
}
function validateEditCommand(command, index) {
    if (command.kind === "transform") {
        const provided = [command.position, command.rotation, command.scale].filter(Boolean);
        if (provided.length === 0)
            return `edits[${index}]: transform needs at least one of position/rotation/scale.`;
        for (const vector of provided) {
            if (!Array.isArray(vector) || vector.length !== 3 || vector.some((n) => !Number.isFinite(n))) {
                return `edits[${index}]: transform vectors must be 3 finite numbers.`;
            }
        }
        return null;
    }
    if (command.kind === "color") {
        if (typeof command.hex !== "string" || !HEX_PATTERN.test(command.hex)) {
            return `edits[${index}]: color needs hex like #rrggbb.`;
        }
        return null;
    }
    if (command.kind === "wireframe") {
        if (typeof command.wireframe !== "boolean")
            return `edits[${index}]: wireframe needs a boolean.`;
        return null;
    }
    return `edits[${index}]: unknown kind.`;
}
function capFromConfig(api, key, fallback) {
    const value = api.pluginConfig?.[key];
    return typeof value === "number" && value > 0 ? value : fallback;
}
export default defineFeaturePlugin({
    contract,
    name: "Model 3D Viewer",
    description: "Three.js 3D model viewer for OpenClaw: open glTF/GLB/OBJ/STL/PLY/FBX models locally in the browser panel, send a framed view to chat so the agent can look at it, and keep a server-side registry of opened models.",
    setup(api) {
        ensureDirs();
        const maxUploadBytes = capFromConfig(api, "maxUploadMiB", DEFAULT_MAX_UPLOAD_MIB) * 1024 * 1024;
        const maxSnapshotBytes = capFromConfig(api, "maxSnapshotMiB", DEFAULT_MAX_SNAPSHOT_MIB) * 1024 * 1024;
        function findOrCreateByName(registry, name, format, sizeBytes) {
            const existing = registry.models.find((m) => m.name === name && m.format === format);
            if (existing)
                return existing;
            const entry = {
                id: newId(),
                name,
                format,
                sizeBytes,
                openedAt: new Date().toISOString(),
                stored: false,
                snapshotIds: [],
            };
            registry.models.push(entry);
            return entry;
        }
        return {
            "models.list": () => {
                const registry = readRegistry();
                const models = [...registry.models]
                    .sort((a, b) => a.openedAt.localeCompare(b.openedAt))
                    .map((m) => ({
                    id: m.id,
                    name: m.name,
                    format: m.format,
                    sizeBytes: m.sizeBytes,
                    openedAt: m.openedAt,
                    stored: m.stored,
                    snapshots: m.snapshotIds.length,
                    // only set filePath when present: an explicit `undefined` property
                    // fails the gateway's bounded-JSON output validation
                    ...(typeof m.filePath === "string" ? { filePath: m.filePath } : {}),
                }));
                return { models };
            },
            "model.latest": (input) => {
                const registry = readRegistry();
                const target = input.modelId
                    ? registry.models.find((m) => m.id === input.modelId)
                    : [...registry.models].sort((a, b) => a.openedAt.localeCompare(b.openedAt)).at(-1);
                if (!target) {
                    return {
                        found: false,
                        message: "No 3D model registered yet. Open one in the 3D Viewer panel first.",
                    };
                }
                const lastSnapshot = target.snapshotIds.at(-1);
                if (!lastSnapshot) {
                    return {
                        found: false,
                        modelId: target.id,
                        message: "Model is registered but no snapshot was captured yet. Ask the user to frame the view and click 'Send view' in the 3D Viewer panel.",
                    };
                }
                const pngPath = path.join(stateRoot(), "snapshots", `${lastSnapshot}.png`);
                const metaPath = path.join(stateRoot(), "snapshots", `${lastSnapshot}.json`);
                let metadata;
                try {
                    metadata = JSON.parse(fs.readFileSync(metaPath, "utf8"));
                }
                catch {
                    // snapshot file may exist without metadata; still return the path
                }
                if (!fs.existsSync(pngPath)) {
                    return { found: false, modelId: target.id, message: "Snapshot file is missing from state; it may have been cleaned up." };
                }
                return { found: true, modelId: target.id, snapshotPath: pngPath, ...(metadata ? { metadata } : {}) };
            },
            "model.register": (input) => {
                const registry = readRegistry();
                const entry = findOrCreateByName(registry, input.name, input.format, input.sizeBytes);
                writeRegistry(registry);
                return { ok: true, modelId: entry.id };
            },
            "model.upload": (input) => {
                pruneUploadSessions();
                const collected = collectChunks(input, input.dataBase64, {
                    name: input.name,
                    format: input.format,
                    sizeBytes: input.sizeBytes,
                });
                if (collected.error)
                    return { ok: false, modelId: "", stored: false, error: collected.error };
                if (collected.pending)
                    return { ok: true, modelId: "", stored: false };
                const buffer = Buffer.from(collected.base64 ?? "", "base64");
                if (buffer.length === 0) {
                    return { ok: false, modelId: "", stored: false, error: "Empty or invalid base64 payload." };
                }
                if (buffer.length > maxUploadBytes) {
                    return {
                        ok: false,
                        modelId: "",
                        stored: false,
                        error: `File is ${(buffer.length / 1024 / 1024).toFixed(1)} MiB, above the ${Math.round(maxUploadBytes / 1024 / 1024)} MiB server storage cap. Keep it local or raise maxUploadMiB in plugin config.`,
                    };
                }
                const registry = readRegistry();
                const entry = findOrCreateByName(registry, input.name, input.format, input.sizeBytes || buffer.length);
                const filePath = path.join(stateRoot(), "models", `${entry.id}.${safeName(input.format)}`);
                fs.writeFileSync(filePath, buffer);
                entry.stored = true;
                entry.filePath = filePath;
                entry.sizeBytes = buffer.length;
                writeRegistry(registry);
                return { ok: true, modelId: entry.id, stored: true };
            },
            "model.snapshot.submit": (input) => {
                pruneUploadSessions();
                const collected = collectChunks(input, input.pngBase64, {
                    name: input.name,
                    format: input.format,
                    sizeBytes: 0,
                    metadata: input.metadata,
                });
                if (collected.error)
                    return { ok: false, modelId: "", snapshotPath: "", error: collected.error };
                if (collected.pending)
                    return { ok: true, modelId: "", snapshotPath: "" };
                const buffer = Buffer.from(collected.base64 ?? "", "base64");
                if (buffer.length === 0) {
                    return { ok: false, modelId: "", snapshotPath: "", error: "Empty or invalid PNG payload." };
                }
                if (buffer.length > maxSnapshotBytes) {
                    return {
                        ok: false,
                        modelId: "",
                        snapshotPath: "",
                        error: `Snapshot is ${(buffer.length / 1024 / 1024).toFixed(1)} MiB, above the ${Math.round(maxSnapshotBytes / 1024 / 1024)} MiB cap.`,
                    };
                }
                const registry = readRegistry();
                const entry = findOrCreateByName(registry, input.name, input.format, input.metadata.vertexCount ? 0 : 0);
                const snapshotId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
                const pngPath = path.join(stateRoot(), "snapshots", `${snapshotId}.png`);
                const metaPath = path.join(stateRoot(), "snapshots", `${snapshotId}.json`);
                fs.writeFileSync(pngPath, buffer);
                fs.writeFileSync(metaPath, JSON.stringify(input.metadata));
                entry.snapshotIds.push(snapshotId);
                entry.openedAt = new Date().toISOString();
                writeRegistry(registry);
                return { ok: true, modelId: entry.id, snapshotPath: pngPath };
            },
            "model.edit": (input) => {
                const registry = readRegistry();
                const target = input.modelId
                    ? registry.models.find((m) => m.id === input.modelId)
                    : [...registry.models].sort((a, b) => a.openedAt.localeCompare(b.openedAt)).at(-1);
                if (!target) {
                    return {
                        ok: false,
                        modelId: input.modelId ?? "",
                        applied: 0,
                        revision: 0,
                        error: "No 3D model registered with that id. Open one in the 3D Viewer panel first (or omit modelId to target the most recent one).",
                    };
                }
                for (let index = 0; index < input.edits.length; index += 1) {
                    const problem = validateEditCommand(input.edits[index], index);
                    if (problem)
                        return { ok: false, modelId: target.id, applied: 0, revision: readJournal(target.id)?.revision ?? 0, error: problem };
                }
                const journal = readJournal(target.id) ?? { version: 1, revision: 0, firstIndex: 0, commands: [] };
                journal.commands.push(...input.edits);
                if (journal.commands.length > MAX_JOURNAL_COMMANDS) {
                    const removed = journal.commands.length - MAX_JOURNAL_COMMANDS;
                    journal.commands.splice(0, removed);
                    journal.firstIndex += removed;
                }
                journal.revision = journal.firstIndex + journal.commands.length;
                writeJournal(target.id, journal);
                return { ok: true, modelId: target.id, applied: input.edits.length, revision: journal.revision };
            },
            "model.sync": (input) => {
                const journal = readJournal(input.modelId);
                if (!journal) {
                    return { ok: true, exists: false, revision: 0, firstIndex: 0, commands: [] };
                }
                const start = Math.max(input.cursor, journal.firstIndex);
                const commands = journal.commands.slice(start - journal.firstIndex);
                return { ok: true, exists: true, revision: journal.revision, firstIndex: journal.firstIndex, commands };
            },
            "model.panel.save": (input) => {
                writePanelState(input.modelId, input.state);
                return { ok: true, modelId: input.modelId };
            },
            "model.panel.last": () => {
                const latest = readLatestPanelState();
                if (!latest) {
                    return { found: false, message: "No viewer session saved yet." };
                }
                return { found: true, modelId: latest.modelId, state: latest.state };
            },
            "model.fetch": (input) => {
                const registry = readRegistry();
                const entry = registry.models.find((m) => m.id === input.modelId);
                if (!entry || !entry.stored || !entry.filePath || !fs.existsSync(entry.filePath)) {
                    return {
                        ok: false,
                        modelId: input.modelId,
                        dataBase64: "",
                        chunkCount: 0,
                        done: true,
                        error: "Model bytes are not stored on this server. Open the file in a viewer panel so it is stored, or use « Store on server ».",
                    };
                }
                const base64 = fs.readFileSync(entry.filePath).toString("base64");
                const chunkCount = Math.ceil(base64.length / FETCH_CHUNK_CHAR_LIMIT) || 1;
                const dataBase64 = base64.slice(input.chunkIndex * FETCH_CHUNK_CHAR_LIMIT, (input.chunkIndex + 1) * FETCH_CHUNK_CHAR_LIMIT);
                return { ok: true, modelId: input.modelId, dataBase64, chunkCount, done: input.chunkIndex >= chunkCount - 1 };
            },
            "model.capture": async (input) => {
                const registry = readRegistry();
                const target = input.modelId
                    ? registry.models.find((m) => m.id === input.modelId)
                    : [...registry.models].sort((a, b) => a.openedAt.localeCompare(b.openedAt)).at(-1);
                if (!target) {
                    return { ok: false, message: "No 3D model registered yet. Open one in the 3D Viewer panel first." };
                }
                const before = new Set(target.snapshotIds);
                // queue the capture command in the journal; the open panel polls it
                const journal = readJournal(target.id) ?? { version: 1, revision: 0, firstIndex: 0, commands: [] };
                journal.commands.push({ kind: "capture" });
                journal.revision = journal.firstIndex + journal.commands.length;
                writeJournal(target.id, journal);
                const deadline = Date.now() + CAPTURE_TIMEOUT_MS;
                for (;;) {
                    await sleep(CAPTURE_POLL_MS);
                    const fresh = readRegistry();
                    const entry = fresh.models.find((m) => m.id === target.id);
                    const newIds = entry ? entry.snapshotIds.filter((id) => !before.has(id)) : [];
                    if (newIds.length > 0) {
                        const lastSnapshot = newIds.at(-1);
                        const pngPath = path.join(stateRoot(), "snapshots", `${lastSnapshot}.png`);
                        let metadata;
                        try {
                            metadata = JSON.parse(fs.readFileSync(path.join(stateRoot(), "snapshots", `${lastSnapshot}.json`), "utf8"));
                        }
                        catch {
                            // snapshot without metadata: still return the path
                        }
                        return { ok: true, modelId: target.id, snapshotPath: pngPath, ...(metadata ? { metadata } : {}) };
                    }
                    if (Date.now() > deadline) {
                        return {
                            ok: false,
                            modelId: target.id,
                            message: "No open 3D Viewer panel responded to the capture request within 15 s. Reopen the model in the panel (it restores automatically) and ask again.",
                        };
                    }
                }
            },
            "model.remove": (input) => {
                const registry = readRegistry();
                const index = registry.models.findIndex((m) => m.id === input.modelId);
                if (index === -1)
                    return { ok: true, removed: false };
                const entry = registry.models[index];
                for (const snapshotId of entry.snapshotIds) {
                    for (const ext of ["png", "json"]) {
                        const file = path.join(stateRoot(), "snapshots", `${snapshotId}.${ext}`);
                        try {
                            fs.rmSync(file, { force: true });
                        }
                        catch {
                            // best effort cleanup
                        }
                    }
                }
                if (entry.filePath) {
                    try {
                        fs.rmSync(entry.filePath, { force: true });
                    }
                    catch {
                        // best effort cleanup
                    }
                }
                try {
                    fs.rmSync(editsPath(entry.id), { force: true });
                }
                catch {
                    // best effort cleanup
                }
                registry.models.splice(index, 1);
                writeRegistry(registry);
                return { ok: true, removed: true };
            },
        };
    },
});
