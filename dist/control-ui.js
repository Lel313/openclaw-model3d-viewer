import { defineControlUiPlugin } from "openclaw/plugin-sdk/control-ui";
import { createFeatureClient } from "openclaw/plugin-sdk/feature-contract";
import { contract } from "./contract.js";
import "./control-ui.css";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TransformControls } from "three/addons/controls/TransformControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { PLYLoader } from "three/addons/loaders/PLYLoader.js";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
const SUPPORTED_FORMATS = ["glb", "gltf", "obj", "stl", "ply", "fbx"];
const DEFAULT_COLOR = "#8899bb";
export default defineControlUiPlugin({
    id: contract.pluginId,
    activate(host) {
        host.ui.registerPanel({
            id: "model3d",
            label: "3D Viewer",
            mount(container, context) {
                const feature = createFeatureClient(contract, context.host);
                let disposed = false;
                let rafId = 0;
                let currentFormat = "";
                let currentFile = null;
                let modelRoot = null;
                let attachedObject = null;
                const stats = { vertices: 0, triangles: 0 };
                const undoStack = [];
                const redoStack = [];
                const MAX_HISTORY = 50;
                function updateHistoryButtons() {
                    undoButton.disabled = undoStack.length === 0;
                    redoButton.disabled = redoStack.length === 0;
                }
                function pushHistory(entry) {
                    undoStack.push(entry);
                    if (undoStack.length > MAX_HISTORY)
                        undoStack.shift();
                    redoStack.length = 0;
                    updateHistoryButtons();
                }
                function undo() {
                    const entry = undoStack.pop();
                    if (!entry) {
                        setStatus("Nothing to undo.");
                        return;
                    }
                    entry.revert();
                    redoStack.push(entry);
                    updateHistoryButtons();
                    setStatus(`Undid: ${entry.label}. Ctrl+Z again for the previous change.`);
                }
                function redo() {
                    const entry = redoStack.pop();
                    if (!entry) {
                        setStatus("Nothing to redo.");
                        return;
                    }
                    entry.apply();
                    undoStack.push(entry);
                    updateHistoryButtons();
                    setStatus(`Redid: ${entry.label}.`);
                }
                function restoreTransform(object, state) {
                    object.position.copy(state.position);
                    object.quaternion.copy(state.quaternion);
                    object.scale.copy(state.scale);
                }
                // ---------- DOM ----------
                const panel = document.createElement("div");
                panel.className = "model3d-panel";
                const toolbar = document.createElement("div");
                toolbar.className = "model3d-toolbar";
                const openButton = document.createElement("button");
                openButton.type = "button";
                openButton.textContent = "Open model";
                const fileInput = document.createElement("input");
                fileInput.type = "file";
                fileInput.accept = SUPPORTED_FORMATS.map((extension) => `.${extension}`).join(",");
                fileInput.hidden = true;
                fileInput.setAttribute("aria-label", "3D model file");
                openButton.onclick = () => fileInput.click();
                fileInput.onchange = () => {
                    const file = fileInput.files?.[0];
                    if (file)
                        void loadFile(file);
                };
                const captureButton = document.createElement("button");
                captureButton.type = "button";
                captureButton.textContent = "Send view to chat";
                captureButton.onclick = () => void captureView();
                const uploadButton = document.createElement("button");
                uploadButton.type = "button";
                uploadButton.textContent = "Store on server";
                uploadButton.onclick = () => void uploadFile();
                const resetButton = document.createElement("button");
                resetButton.type = "button";
                resetButton.textContent = "Reset view";
                resetButton.onclick = () => resetView();
                const undoButton = document.createElement("button");
                undoButton.type = "button";
                undoButton.textContent = "Undo";
                undoButton.disabled = true;
                undoButton.onclick = () => undo();
                const redoButton = document.createElement("button");
                redoButton.type = "button";
                redoButton.textContent = "Redo";
                redoButton.disabled = true;
                redoButton.onclick = () => redo();
                const modes = [
                    { mode: "translate", label: "Move" },
                    { mode: "rotate", label: "Rotate" },
                    { mode: "scale", label: "Scale" },
                ];
                const modeButtons = [];
                const modeGroup = document.createElement("div");
                modeGroup.className = "model3d-modes";
                for (const entry of modes) {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.textContent = entry.label;
                    button.onclick = () => {
                        transform.setMode(entry.mode);
                        for (const other of modeButtons)
                            other.classList.remove("model3d-active");
                        button.classList.add("model3d-active");
                    };
                    modeButtons.push(button);
                    modeGroup.append(button);
                }
                modeButtons[0].classList.add("model3d-active");
                const colorInput = document.createElement("input");
                colorInput.type = "color";
                colorInput.value = DEFAULT_COLOR;
                colorInput.setAttribute("aria-label", "Material color");
                const colorButton = document.createElement("button");
                colorButton.type = "button";
                colorButton.textContent = "Apply color";
                colorButton.onclick = () => applyColor(colorInput.value);
                const wireframeInput = document.createElement("input");
                wireframeInput.type = "checkbox";
                wireframeInput.id = "model3d-wireframe";
                const wireframeLabel = document.createElement("label");
                wireframeLabel.htmlFor = "model3d-wireframe";
                wireframeLabel.textContent = "Wireframe";
                wireframeInput.onchange = () => applyWireframe(wireframeInput.checked);
                const status = document.createElement("output");
                status.className = "model3d-status";
                status.setAttribute("aria-live", "polite");
                toolbar.append(openButton, captureButton, uploadButton, resetButton, undoButton, redoButton, modeGroup, colorInput, colorButton, wireframeLabel, wireframeInput);
                panel.append(toolbar);
                const view = document.createElement("div");
                view.className = "model3d-view";
                const statsLine = document.createElement("div");
                statsLine.className = "model3d-stats";
                panel.append(view, statsLine, status);
                container.append(panel);
                // ---------- three.js scene ----------
                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 2000);
                const HOME_POSITION = new THREE.Vector3(6, 4, 8);
                camera.position.copy(HOME_POSITION);
                const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                view.append(renderer.domElement);
                const controls = new OrbitControls(camera, renderer.domElement);
                controls.enableDamping = true;
                const transform = new TransformControls(camera, renderer.domElement);
                let dragBefore = null;
                transform.addEventListener("dragging-changed", (event) => {
                    controls.enabled = !event.value;
                    if (event.value) {
                        if (attachedObject) {
                            dragBefore = {
                                object: attachedObject,
                                position: attachedObject.position.clone(),
                                quaternion: attachedObject.quaternion.clone(),
                                scale: attachedObject.scale.clone(),
                            };
                        }
                    }
                    else {
                        const before = dragBefore;
                        dragBefore = null;
                        if (before) {
                            const object = before.object;
                            const after = {
                                position: object.position.clone(),
                                quaternion: object.quaternion.clone(),
                                scale: object.scale.clone(),
                            };
                            const changed = !object.position.equals(before.position) ||
                                !object.quaternion.equals(before.quaternion) ||
                                !object.scale.equals(before.scale);
                            if (changed) {
                                pushHistory({
                                    label: "object transform",
                                    apply: () => restoreTransform(object, after),
                                    revert: () => restoreTransform(object, before),
                                });
                            }
                        }
                    }
                });
                scene.add(transform.getHelper());
                scene.add(new THREE.HemisphereLight(0xffffff, 0x111111, 1.0));
                const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
                keyLight.position.set(5, 8, 5);
                scene.add(keyLight);
                const grid = new THREE.GridHelper(12, 24);
                scene.add(grid);
                const raycaster = new THREE.Raycaster();
                const pointer = new THREE.Vector2();
                renderer.domElement.addEventListener("pointerdown", (event) => pickMesh(event));
                function resize() {
                    const width = view.clientWidth || 320;
                    const height = view.clientHeight || 240;
                    renderer.setSize(width, height, false);
                    camera.aspect = width / height;
                    camera.updateProjectionMatrix();
                }
                const resizeObserver = new ResizeObserver(resize);
                resizeObserver.observe(view);
                resize();
                function tick() {
                    if (disposed)
                        return;
                    controls.update();
                    renderer.render(scene, camera);
                    rafId = requestAnimationFrame(tick);
                }
                rafId = requestAnimationFrame(tick);
                // ---------- helpers ----------
                function setStatus(message, isProblem = false) {
                    status.textContent = message;
                    status.classList.toggle("model3d-problem", isProblem);
                }
                function pickMesh(event) {
                    if (!modelRoot)
                        return;
                    const rect = renderer.domElement.getBoundingClientRect();
                    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
                    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
                    raycaster.setFromCamera(pointer, camera);
                    const hits = raycaster.intersectObject(modelRoot, true);
                    const mesh = hits.find((hit) => hit.object instanceof THREE.Mesh);
                    if (mesh) {
                        transform.attach(mesh.object);
                        attachedObject = mesh.object;
                    }
                    else {
                        transform.detach();
                        attachedObject = null;
                    }
                }
                function defaultMaterial() {
                    return new THREE.MeshStandardMaterial({ color: DEFAULT_COLOR, metalness: 0.1, roughness: 0.6 });
                }
                function computeStats(root) {
                    stats.vertices = 0;
                    stats.triangles = 0;
                    root.traverse((object) => {
                        if (!(object instanceof THREE.Mesh))
                            return;
                        const geometry = object.geometry;
                        if (!geometry)
                            return;
                        const position = geometry.getAttribute("position");
                        if (position)
                            stats.vertices += position.count;
                        const index = geometry.getIndex();
                        const count = index ? index.count : position ? position.count : 0;
                        stats.triangles += Math.floor(count / 3);
                    });
                }
                function collectColors(root) {
                    const colors = [];
                    const seen = new Set();
                    root.traverse((object) => {
                        if (!(object instanceof THREE.Mesh))
                            return;
                        const material = object.material;
                        const list = Array.isArray(material) ? material : material ? [material] : [];
                        for (const entry of list) {
                            const withColor = entry;
                            if (!withColor.color)
                                continue;
                            const hex = `#${withColor.color.getHexString()}`;
                            if (seen.has(hex))
                                continue;
                            seen.add(hex);
                            colors.push({ name: withColor.name ?? `material-${colors.length}`, hex });
                        }
                    });
                    return colors;
                }
                function meshesOf(root) {
                    const meshes = [];
                    root.traverse((object) => {
                        if (object instanceof THREE.Mesh)
                            meshes.push(object);
                    });
                    return meshes;
                }
                function applyColorTo(meshes, hex) {
                    const changes = [];
                    for (const mesh of meshes) {
                        const material = mesh.material;
                        const list = Array.isArray(material) ? material : material ? [material] : [];
                        for (const entry of list) {
                            const withColor = entry;
                            if (!withColor.color)
                                continue;
                            changes.push({ target: withColor, before: withColor.color.clone() });
                            withColor.color.set(hex);
                        }
                    }
                    if (changes.length === 0)
                        return 0;
                    const appliedHex = hex;
                    pushHistory({
                        label: `material color (${changes.length})`,
                        apply: () => {
                            for (const change of changes)
                                change.target.color?.set(appliedHex);
                        },
                        revert: () => {
                            for (const change of changes)
                                change.target.color?.copy(change.before);
                        },
                    });
                    return changes.length;
                }
                function applyWireframeTo(meshes, on) {
                    const changes = [];
                    for (const mesh of meshes) {
                        const material = mesh.material;
                        const list = Array.isArray(material) ? material : material ? [material] : [];
                        for (const entry of list) {
                            const withWireframe = entry;
                            if (typeof withWireframe.wireframe !== "boolean")
                                continue;
                            changes.push({ target: withWireframe, before: withWireframe.wireframe });
                            withWireframe.wireframe = on;
                        }
                    }
                    if (changes.length === 0)
                        return 0;
                    pushHistory({
                        label: `wireframe ${on ? "on" : "off"}`,
                        apply: () => {
                            for (const change of changes)
                                change.target.wireframe = on;
                        },
                        revert: () => {
                            for (const change of changes)
                                change.target.wireframe = change.before;
                        },
                    });
                    return changes.length;
                }
                function applyColor(hex) {
                    if (!modelRoot) {
                        setStatus("Open a model first.", true);
                        return;
                    }
                    const changed = applyColorTo(meshesOf(modelRoot), hex);
                    if (changed === 0)
                        setStatus("No colored materials found.", true);
                    else
                        setStatus(`Color applied to ${changed} material${changed === 1 ? "" : "s"}. Undo available.`);
                }
                function applyWireframe(on) {
                    if (!modelRoot) {
                        setStatus("Open a model first.", true);
                        return;
                    }
                    const changed = applyWireframeTo(meshesOf(modelRoot), on);
                    if (changed === 0)
                        setStatus("No wireframe-capable materials found.", true);
                    else
                        setStatus(`Wireframe ${on ? "on" : "off"} (${changed} material${changed === 1 ? "" : "s"}). Undo available.`);
                }
                function meshesFilteredBy(root, needle) {
                    const all = meshesOf(root);
                    if (!needle)
                        return all;
                    const lowered = needle.toLowerCase();
                    return all.filter((mesh) => mesh.name.toLowerCase().includes(lowered));
                }
                function applyEditCommand(command) {
                    if (!modelRoot)
                        return;
                    if (command.kind === "transform") {
                        const object = attachedObject ?? modelRoot;
                        const before = {
                            position: object.position.clone(),
                            quaternion: object.quaternion.clone(),
                            scale: object.scale.clone(),
                        };
                        if (command.position)
                            object.position.set(command.position[0], command.position[1], command.position[2]);
                        if (command.rotation)
                            object.rotation.set(command.rotation[0], command.rotation[1], command.rotation[2]);
                        if (command.scale)
                            object.scale.set(command.scale[0], command.scale[1], command.scale[2]);
                        const after = {
                            position: object.position.clone(),
                            quaternion: object.quaternion.clone(),
                            scale: object.scale.clone(),
                        };
                        pushHistory({
                            label: "agent transform",
                            apply: () => restoreTransform(object, after),
                            revert: () => restoreTransform(object, before),
                        });
                        return;
                    }
                    const meshes = meshesFilteredBy(modelRoot, command.mesh);
                    if (command.kind === "color" && command.hex) {
                        const changed = applyColorTo(meshes, command.hex);
                        if (changed === 0)
                            setStatus("Agent color edit matched no colored materials.", true);
                        return;
                    }
                    if (command.kind === "wireframe" && typeof command.wireframe === "boolean") {
                        const changed = applyWireframeTo(meshes, command.wireframe);
                        if (changed === 0)
                            setStatus("Agent wireframe edit matched no materials.", true);
                    }
                }
                function resetView() {
                    camera.position.copy(HOME_POSITION);
                    controls.target.set(0, 0, 0);
                    controls.update();
                    transform.detach();
                    setStatus("View reset.");
                }
                function disposeObject(root) {
                    root.traverse((object) => {
                        const mesh = object;
                        mesh.geometry?.dispose();
                        const material = mesh.material;
                        if (Array.isArray(material)) {
                            for (const entry of material)
                                entry.dispose();
                        }
                        else if (material) {
                            material.dispose();
                        }
                    });
                }
                function bytesToBase64(bytes) {
                    const chunkSize = 0x8000;
                    let result = "";
                    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
                        const chunk = bytes.subarray(offset, offset + chunkSize);
                        result += String.fromCharCode(...chunk);
                    }
                    return btoa(result);
                }
                async function loadFile(file) {
                    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
                    if (!SUPPORTED_FORMATS.includes(extension)) {
                        setStatus(`Unsupported format: ${file.name}. Supported: ${SUPPORTED_FORMATS.join(", ")}.`, true);
                        return;
                    }
                    setStatus(`Loading ${file.name}…`);
                    const data = await file.arrayBuffer();
                    let object = null;
                    try {
                        if (extension === "glb" || extension === "gltf") {
                            const url = URL.createObjectURL(file);
                            try {
                                object = await new Promise((resolve, reject) => {
                                    new GLTFLoader().load(url, (gltf) => resolve(gltf.scene), undefined, reject);
                                });
                            }
                            finally {
                                URL.revokeObjectURL(url);
                            }
                        }
                        else if (extension === "obj") {
                            object = new OBJLoader().parse(new TextDecoder().decode(data));
                        }
                        else if (extension === "stl") {
                            object = new THREE.Mesh(new STLLoader().parse(data), defaultMaterial());
                        }
                        else if (extension === "ply") {
                            object = new THREE.Mesh(new PLYLoader().parse(data), defaultMaterial());
                        }
                        else if (extension === "fbx") {
                            object = new FBXLoader().parse(data, "");
                        }
                    }
                    catch (error) {
                        if (context.signal.aborted)
                            return;
                        setStatus(`Failed to parse ${file.name}: ${String(error)}`, true);
                        return;
                    }
                    if (!object || context.signal.aborted)
                        return;
                    if (modelRoot) {
                        scene.remove(modelRoot);
                        disposeObject(modelRoot);
                        modelRoot = null;
                    }
                    const wrapper = new THREE.Group();
                    wrapper.add(object);
                    const box = new THREE.Box3().setFromObject(wrapper);
                    const size = box.getSize(new THREE.Vector3());
                    const maxDimension = Math.max(size.x, size.y, size.z) || 1;
                    const scale = 4 / maxDimension;
                    wrapper.scale.setScalar(scale);
                    const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
                    wrapper.position.sub(center);
                    scene.add(wrapper);
                    modelRoot = wrapper;
                    currentFile = file;
                    currentFormat = extension;
                    computeStats(wrapper);
                    const firstMesh = meshesOf(wrapper)[0];
                    if (firstMesh) {
                        transform.attach(firstMesh);
                        attachedObject = firstMesh;
                    }
                    statsLine.textContent = `${file.name} · ${stats.vertices.toLocaleString()} vertices · ${stats.triangles.toLocaleString()} triangles`;
                    setStatus(`Loaded ${file.name} (${stats.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh to move/rotate/scale it.`);
                    void feature
                        .invoke("model.register", { name: file.name, format: extension, sizeBytes: file.size })
                        .then((result) => {
                        if (!context.signal.aborted && result.ok) {
                            currentModelId = result.modelId;
                            syncCursor = 0;
                            setStatus(`Loaded ${file.name} · registered server-side (${result.modelId}). The agent can now edit it live in this panel.`);
                        }
                    })
                        .catch(() => {
                        // registry is best-effort; the viewer still works offline
                    });
                }
                async function captureView() {
                    if (!modelRoot || !currentFile) {
                        setStatus("Open a model first.", true);
                        return;
                    }
                    renderer.render(scene, camera);
                    const dataUrl = renderer.domElement.toDataURL("image/png");
                    const base64 = dataUrl.slice("data:image/png;base64,".length);
                    const box = new THREE.Box3().setFromObject(modelRoot);
                    const metadata = {
                        cameraPosition: camera.position.toArray(),
                        cameraTarget: controls.target.toArray(),
                        boundingBox: { min: box.min.toArray(), max: box.max.toArray() },
                        vertexCount: stats.vertices,
                        triangleCount: stats.triangles,
                        materialColors: collectColors(modelRoot).slice(0, 32),
                    };
                    captureButton.disabled = true;
                    try {
                        const result = await feature.invoke("model.snapshot.submit", {
                            name: currentFile.name,
                            format: currentFormat,
                            pngBase64: base64,
                            metadata,
                        });
                        if (context.signal.aborted)
                            return;
                        if (result.ok) {
                            setStatus("View captured. Now say « look at the model » (or « regarde le modèle ») and the agent will see it from this angle.");
                        }
                        else {
                            setStatus(`Capture failed: ${result.error ?? "unknown error"}`, true);
                        }
                    }
                    catch (error) {
                        if (!context.signal.aborted)
                            setStatus(`Capture failed: ${String(error)}`, true);
                    }
                    finally {
                        captureButton.disabled = false;
                    }
                }
                const SERVER_UPLOAD_CAP_MIB = 6;
                async function uploadFile() {
                    if (!currentFile) {
                        setStatus("Open a model first.", true);
                        return;
                    }
                    if (currentFile.size > SERVER_UPLOAD_CAP_MIB * 1024 * 1024) {
                        setStatus(`File is ${(currentFile.size / 1024 / 1024).toFixed(1)} MiB — above the ${SERVER_UPLOAD_CAP_MIB} MiB server cap. It stays on this machine only.`, true);
                        return;
                    }
                    uploadButton.disabled = true;
                    try {
                        const bytes = new Uint8Array(await currentFile.arrayBuffer());
                        const result = await feature.invoke("model.upload", {
                            name: currentFile.name,
                            format: currentFormat,
                            sizeBytes: currentFile.size,
                            dataBase64: bytesToBase64(bytes),
                        });
                        if (context.signal.aborted)
                            return;
                        if (result.stored) {
                            setStatus(`Stored on the server (${result.modelId}) — reopenable from any device with access to this OpenClaw installation.`);
                        }
                        else {
                            setStatus(`Server storage failed: ${result.error ?? "unknown error"}`, true);
                        }
                    }
                    catch (error) {
                        if (!context.signal.aborted)
                            setStatus(`Server storage failed: ${String(error)}`, true);
                    }
                    finally {
                        uploadButton.disabled = false;
                    }
                }
                // ---------- drag & drop ----------
                view.addEventListener("dragover", (event) => {
                    event.preventDefault();
                    view.classList.add("model3d-drop");
                });
                view.addEventListener("dragleave", () => view.classList.remove("model3d-drop"));
                view.addEventListener("drop", (event) => {
                    event.preventDefault();
                    view.classList.remove("model3d-drop");
                    const file = event.dataTransfer?.files?.[0];
                    if (file)
                        void loadFile(file);
                });
                const onKeyDown = (event) => {
                    const target = event.target;
                    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)
                        return;
                    if (!event.ctrlKey && !event.metaKey)
                        return;
                    const key = event.key.toLowerCase();
                    if (key === "z") {
                        event.preventDefault();
                        if (event.shiftKey)
                            redo();
                        else
                            undo();
                    }
                    else if (key === "y") {
                        event.preventDefault();
                        redo();
                    }
                };
                document.addEventListener("keydown", onKeyDown);
                setStatus("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop). Ctrl+Z / Ctrl+Y undo and redo edits.");
                // ---------- live agent edits (v2): poll the gateway journal ----------
                let currentModelId = "";
                let syncCursor = 0;
                const SYNC_INTERVAL_MS = 700;
                const syncTimer = window.setInterval(() => {
                    if (disposed || !modelRoot || !currentModelId)
                        return;
                    void feature
                        .invoke("model.sync", { modelId: currentModelId, cursor: syncCursor })
                        .then((result) => {
                        if (disposed || context.signal.aborted || !result.ok || !result.exists)
                            return;
                        const commands = result.commands;
                        syncCursor = result.revision;
                        if (commands.length === 0)
                            return;
                        for (const command of commands)
                            applyEditCommand(command);
                        view.classList.add("model3d-live-flash");
                        window.setTimeout(() => view.classList.remove("model3d-live-flash"), 700);
                        setStatus(`Agent applied ${commands.length} edit${commands.length === 1 ? "" : "s"} live — Ctrl+Z undoes them.`);
                    })
                        .catch(() => {
                        // registry unreachable: local edits keep working offline
                    });
                }, SYNC_INTERVAL_MS);
                const currentContext = { ...context };
                return {
                    update(next) {
                        // keep the latest context reference for future invokes
                        Object.assign(currentContext, next);
                    },
                    focus() {
                        openButton.focus();
                    },
                    dispose() {
                        disposed = true;
                        cancelAnimationFrame(rafId);
                        window.clearInterval(syncTimer);
                        document.removeEventListener("keydown", onKeyDown);
                        resizeObserver.disconnect();
                        controls.dispose();
                        transform.dispose();
                        if (modelRoot)
                            disposeObject(modelRoot);
                        renderer.dispose();
                        panel.remove();
                    },
                };
            },
        });
    },
});
