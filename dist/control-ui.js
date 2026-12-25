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
const SELECT_COLOR = 0xff8c21;
const PENDING_LOAD_TTL_MS = 120_000;
let pendingLoad = null;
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
                let currentFileName = "";
                let modelRoot = null;
                let attachedObject = null;
                let selectionHelper = null;
                const stats = { vertices: 0, triangles: 0 };
                const undoStack = [];
                const redoStack = [];
                const MAX_HISTORY = 50;
                // While the load-time journal replay restores past agent edits, those
                // entries are state restoration, not user actions: they must not
                // pollute the undo stack (otherwise Ctrl+Z « does nothing » half the
                // time — it undoes a replayed edit instead of the user's last one).
                let replayMode = false;
                function updateHistoryButtons() {
                    undoButton.disabled = undoStack.length === 0;
                    redoButton.disabled = redoStack.length === 0;
                }
                function pushHistory(entry) {
                    if (replayMode)
                        return;
                    undoStack.push(entry);
                    if (undoStack.length > MAX_HISTORY)
                        undoStack.shift();
                    redoStack.length = 0;
                    updateHistoryButtons();
                }
                function clearHistory() {
                    undoStack.length = 0;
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
                    updateGridPosition();
                    refreshObjectList();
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
                    updateGridPosition();
                    refreshObjectList();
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
                const objectList = document.createElement("div");
                objectList.className = "model3d-objects model3d-closed";
                const objectsButton = document.createElement("button");
                objectsButton.type = "button";
                objectsButton.textContent = "Objects";
                objectsButton.onclick = () => {
                    const closed = objectList.classList.toggle("model3d-closed");
                    objectsButton.classList.toggle("model3d-active", !closed);
                    refreshObjectList();
                };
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
                toolbar.append(openButton, captureButton, uploadButton, resetButton, undoButton, redoButton, objectsButton, modeGroup, colorInput, colorButton, wireframeLabel, wireframeInput);
                panel.append(toolbar);
                panel.append(objectList);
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
                // Mobile browsers drop the WebGL context when a tab sleeps or runs
                // low on memory; three.js does not recover by itself. Pause cleanly
                // and resume when the context comes back instead of a black canvas.
                renderer.domElement.addEventListener("webglcontextlost", (event) => {
                    event.preventDefault();
                    setStatus("Graphics context lost (the browser may drop it while the tab sleeps) — rendering paused until it is restored.", true);
                });
                renderer.domElement.addEventListener("webglcontextrestored", () => {
                    resize();
                    renderer.render(scene, camera);
                    setStatus("Graphics context restored — rendering resumed.");
                });
                const controls = new OrbitControls(camera, renderer.domElement);
                controls.enableDamping = true;
                const transform = new TransformControls(camera, renderer.domElement);
                let gizmoDragging = false;
                let pointerStart = null;
                let gizmoTouched = false;
                let dragBefore = null;
                transform.addEventListener("dragging-changed", (event) => {
                    controls.enabled = !event.value;
                    gizmoDragging = Boolean(event.value);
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
                                updateGridPosition();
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
                // Selection happens on click (pointerup without movement), never on
                // pointerdown: picking on pointerdown re-selected whatever mesh lay
                // under the cursor while a gizmo drag was in progress — dragging a
                // small part would snap the gizmo to the fuselage instead. Orbit
                // drags (moved > slop) and gizmo interactions no longer change the
                // selection at all.
                const CLICK_SLOP_PX = 6;
                renderer.domElement.addEventListener("pointerdown", (event) => {
                    pointerStart = { x: event.clientX, y: event.clientY };
                    gizmoTouched = transform.axis !== null || gizmoDragging;
                });
                renderer.domElement.addEventListener("pointerup", (event) => {
                    const start = pointerStart;
                    pointerStart = null;
                    if (gizmoTouched || gizmoDragging) {
                        gizmoTouched = false;
                        return;
                    }
                    if (!start)
                        return;
                    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > CLICK_SLOP_PX)
                        return;
                    pickMesh(event);
                });
                renderer.domElement.addEventListener("pointercancel", () => {
                    pointerStart = null;
                    gizmoTouched = false;
                });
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
                    if (selectionHelper && attachedObject) {
                        selectionHelper.update();
                        selectionHelper.visible = attachedObject.visible;
                    }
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
                    const visibleMeshes = meshesOf(modelRoot).filter((mesh) => mesh.visible);
                    const hits = raycaster.intersectObjects(visibleMeshes, false);
                    const mesh = hits.find((hit) => hit.object instanceof THREE.Mesh);
                    selectMesh(mesh ? mesh.object : null);
                }
                function objectDisplayName(mesh, index) {
                    const name = mesh.name.trim();
                    return name !== "" ? name : `Object ${index + 1}`;
                }
                function selectMesh(mesh) {
                    if (selectionHelper) {
                        scene.remove(selectionHelper);
                        selectionHelper.dispose();
                        selectionHelper = null;
                    }
                    attachedObject = mesh;
                    if (mesh) {
                        // orange bounding-box outline: makes the current selection obvious
                        selectionHelper = new THREE.BoxHelper(mesh, SELECT_COLOR);
                        scene.add(selectionHelper);
                        transform.attach(mesh);
                    }
                    else {
                        transform.detach();
                    }
                    refreshObjectList();
                }
                function refreshObjectList() {
                    objectList.textContent = "";
                    if (!modelRoot) {
                        const empty = document.createElement("div");
                        empty.className = "model3d-obj-empty";
                        empty.textContent = "Open a model to list its objects.";
                        objectList.append(empty);
                        objectsButton.textContent = "Objects";
                        return;
                    }
                    const meshes = meshesOf(modelRoot);
                    meshes.forEach((mesh, index) => {
                        const row = document.createElement("div");
                        row.className = "model3d-obj-row";
                        const displayName = objectDisplayName(mesh, index);
                        const nameButton = document.createElement("button");
                        nameButton.type = "button";
                        nameButton.className = "model3d-obj-name";
                        nameButton.textContent = mesh === attachedObject ? `▸ ${displayName}` : displayName;
                        nameButton.setAttribute("aria-label", mesh === attachedObject ? `${displayName} (selected)` : `Select ${displayName}`);
                        nameButton.onclick = () => selectMesh(mesh);
                        if (mesh === attachedObject)
                            row.classList.add("model3d-selected");
                        const toggleButton = document.createElement("button");
                        toggleButton.type = "button";
                        toggleButton.className = "model3d-obj-toggle";
                        toggleButton.textContent = mesh.visible ? "Hide" : "Show";
                        toggleButton.setAttribute("aria-label", mesh.visible ? `Hide ${displayName}` : `Show ${displayName}`);
                        toggleButton.onclick = () => toggleMeshVisibility(mesh);
                        if (!mesh.visible)
                            row.classList.add("model3d-hidden");
                        row.append(nameButton, toggleButton);
                        objectList.append(row);
                    });
                    objectsButton.textContent = `Objects · ${meshes.length}`;
                }
                function toggleMeshVisibility(mesh) {
                    const before = mesh.visible;
                    mesh.visible = !before;
                    const label = mesh.name.trim() || "object";
                    pushHistory({
                        label: `${mesh.visible ? "show" : "hide"} ${label}`,
                        apply: () => {
                            mesh.visible = !before;
                        },
                        revert: () => {
                            mesh.visible = before;
                        },
                    });
                    refreshObjectList();
                    setStatus(`${mesh.visible ? "Shown" : "Hidden"} ${label} — Ctrl+Z undoes it.`);
                }
                function updateGridPosition() {
                    if (!modelRoot)
                        return;
                    const box = new THREE.Box3().setFromObject(modelRoot);
                    if (box.isEmpty())
                        return;
                    // keep the grid as a floor: always below everything
                    grid.position.y = box.min.y;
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
                        updateGridPosition();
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
                // The gateway caps session-action payloads at 64 KiB per string, so
                // large binaries travel as sequential base64 chunks that the gateway
                // reassembles per uploadId (see collectChunks in the backend).
                const CHUNK_CHAR_LIMIT = 60_000;
                const invokeLoose = feature.invoke.bind(feature);
                async function invokeChunked(operation, meta, fieldName, base64) {
                    const chunks = [];
                    for (let offset = 0; offset < base64.length; offset += CHUNK_CHAR_LIMIT) {
                        chunks.push(base64.slice(offset, offset + CHUNK_CHAR_LIMIT));
                    }
                    if (chunks.length === 0)
                        chunks.push(""); // let the backend report the empty payload
                    if (chunks.length === 1) {
                        return await invokeLoose(operation, { ...meta, [fieldName]: chunks[0] });
                    }
                    const uploadId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
                    let result = {};
                    for (let index = 0; index < chunks.length; index += 1) {
                        result = await invokeLoose(operation, {
                            ...meta,
                            [fieldName]: chunks[index],
                            uploadId,
                            chunkIndex: index,
                            chunkCount: chunks.length,
                        });
                    }
                    return result;
                }
                async function parseModelBytes(bytes, format) {
                    try {
                        if (format === "glb" || format === "gltf") {
                            return await new Promise((resolve, reject) => {
                                new GLTFLoader().parse(bytes, "", (gltf) => resolve(gltf.scene), reject);
                            });
                        }
                        if (format === "obj")
                            return new OBJLoader().parse(new TextDecoder().decode(bytes));
                        if (format === "stl")
                            return new THREE.Mesh(new STLLoader().parse(bytes), defaultMaterial());
                        if (format === "ply")
                            return new THREE.Mesh(new PLYLoader().parse(bytes), defaultMaterial());
                        if (format === "fbx")
                            return new FBXLoader().parse(bytes, "");
                        return null;
                    }
                    catch {
                        return null;
                    }
                }
                function assembleScene(object, fileName, format) {
                    if (modelRoot) {
                        scene.remove(modelRoot);
                        disposeObject(modelRoot);
                        modelRoot = null;
                        selectMesh(null);
                    }
                    // A fresh model means a fresh history: stale entries from the
                    // previous model would make Ctrl+Z silently « do nothing ».
                    clearHistory();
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
                    currentFileName = fileName;
                    currentFormat = format;
                    updateGridPosition();
                    computeStats(wrapper);
                    statsLine.textContent = `${fileName} · ${stats.vertices.toLocaleString()} vertices · ${stats.triangles.toLocaleString()} triangles`;
                }
                async function loadFile(file) {
                    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
                    if (!SUPPORTED_FORMATS.includes(extension)) {
                        setStatus(`Unsupported format: ${file.name}. Supported: ${SUPPORTED_FORMATS.join(", ")}.`, true);
                        return;
                    }
                    setStatus(`Loading ${file.name}…`);
                    // a manual load always wins over session restore
                    cancelRestore();
                    const data = await file.arrayBuffer();
                    // Register and store the bytes independently of this panel
                    // instance: if the host rebuilds the panel mid-load, the chunks
                    // keep flowing and the remounted instance picks the load up from
                    // the pendingLoad handoff instead of coming back empty.
                    void registerAndStore(file, extension, data);
                    const object = await parseModelBytes(data, extension);
                    if (!object || disposed || context.signal.aborted)
                        return;
                    assembleScene(object, file.name, extension);
                    currentFile = file;
                    const root = modelRoot;
                    const firstMesh = root ? meshesOf(root)[0] : undefined;
                    if (firstMesh) {
                        selectMesh(firstMesh);
                    }
                    savePanelState(true); // don't wait for the next autosave tick
                    setStatus(`Loaded ${file.name} (${stats.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh or use the Objects list to select, hide, or transform it.`);
                }
                // Server registration + byte storage, decoupled from the panel
                // lifetime: even when the host rebuilds the panel mid-upload, the
                // model still lands server-side and stays restorable everywhere.
                async function registerAndStore(file, format, data) {
                    try {
                        const result = await feature.invoke("model.register", { name: file.name, format, sizeBytes: file.size });
                        if (!result.ok)
                            return;
                        const modelId = typeof result.modelId === "string" ? result.modelId : "";
                        const entry = { fileName: file.name, format, modelId, startedAt: Date.now(), storedAt: 0 };
                        pendingLoad = entry;
                        currentModelId = modelId;
                        syncCursor = 0;
                        pendingReplay = true;
                        savePanelState(true);
                        // keep the bytes server-side so reopening the panel later —
                        // on this or any other device — restores this model and view
                        const stored = await storeBytesOnServer(file, format, data);
                        if (stored?.stored && pendingLoad === entry)
                            entry.storedAt = Date.now();
                        if (disposed || context.signal.aborted)
                            return;
                        setStatus(stored?.stored
                            ? `Loaded ${file.name} · stored on the server (${modelId}) — reopening it later restores this view on any device. The agent can edit it live.`
                            : `Loaded ${file.name} · registered server-side (${modelId}). The agent can now edit it live in this panel.`);
                    }
                    catch {
                        // registry/storage is best-effort; the viewer still works offline
                    }
                }
                async function captureView() {
                    if (!modelRoot || !currentFileName) {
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
                        const result = await invokeChunked("model.snapshot.submit", { name: currentFileName, format: currentFormat, metadata }, "pngBase64", base64);
                        if (context.signal.aborted)
                            return;
                        if (result.ok) {
                            setStatus("View captured. Now say « look at the model » and the agent will see it from this angle.");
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
                async function storeBytesOnServer(file, format, data) {
                    if (file.size > SERVER_UPLOAD_CAP_MIB * 1024 * 1024)
                        return null;
                    const bytes = new Uint8Array(data ?? await file.arrayBuffer());
                    return await invokeChunked("model.upload", { name: file.name, format, sizeBytes: file.size }, "dataBase64", bytesToBase64(bytes));
                }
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
                        const result = await storeBytesOnServer(currentFile, currentFormat);
                        if (context.signal.aborted)
                            return;
                        if (result?.stored) {
                            setStatus(`Stored on the server (${result.modelId}) — reopenable from any device with access to this OpenClaw installation.`);
                        }
                        else {
                            setStatus(`Server storage failed: ${result?.error ?? "unknown error"}`, true);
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
                    // Only skip the shortcut for controls that can receive typed text.
                    // Checkbox/color/range/file inputs keep focus on themselves but are
                    // not text editors — swallowing Ctrl+Z there made undo feel broken
                    // « half the time » (e.g. right after toggling Wireframe).
                    const editableText = target instanceof HTMLTextAreaElement ||
                        (target instanceof HTMLInputElement &&
                            !["checkbox", "color", "range", "file", "radio", "button"].includes(target.type));
                    if (editableText)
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
                setStatus("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop). Ctrl+Z / Ctrl+Y undo and redo edits. Reopening OpenClaw restores your last model and view.");
                // ---------- viewer session persistence ----------
                // Camera, target, selection and hidden objects are autosaved per
                // model so a closed page reopens the same model with the same view
                // on any device (model.fetch streams the stored bytes back).
                const PANEL_SAVE_INTERVAL_MS = 12_000;
                let lastSavedPanelJson = "";
                function collectPanelState() {
                    if (!modelRoot || !currentModelId || !currentFileName)
                        return null;
                    const hiddenNames = meshesOf(modelRoot)
                        .filter((mesh) => !mesh.visible)
                        .map((mesh) => mesh.name.trim())
                        .filter((name) => name !== "");
                    const selectionName = attachedObject ? attachedObject.name.trim() : "";
                    return {
                        savedAt: new Date().toISOString(),
                        fileName: currentFileName,
                        format: currentFormat,
                        cameraPosition: camera.position.toArray(),
                        cameraTarget: controls.target.toArray(),
                        ...(selectionName !== "" ? { selectionName } : {}),
                        ...(hiddenNames.length > 0 ? { hiddenNames } : {}),
                    };
                }
                function savePanelState(force = false) {
                    // Phone tabs sleep often: skip periodic saves while hidden (one
                    // forced save still happens on hide/wake via visibilitychange).
                    if (document.hidden && !force)
                        return;
                    const state = collectPanelState();
                    if (!state)
                        return;
                    const json = JSON.stringify(state);
                    if (json === lastSavedPanelJson)
                        return;
                    lastSavedPanelJson = json;
                    void feature.invoke("model.panel.save", { modelId: currentModelId, state }).catch(() => {
                        // persistence is best-effort
                    });
                }
                const panelSaveTimer = window.setInterval(savePanelState, PANEL_SAVE_INTERVAL_MS);
                const onVisibilityChange = () => {
                    savePanelState(true);
                };
                document.addEventListener("visibilitychange", onVisibilityChange);
                async function fetchStoredModel(modelId) {
                    let base64 = "";
                    let chunkIndex = 0;
                    for (;;) {
                        const result = await invokeLoose("model.fetch", { modelId, chunkIndex });
                        if (!result.ok)
                            return null;
                        const chunk = typeof result.dataBase64 === "string" ? result.dataBase64 : "";
                        if (chunk === "")
                            break;
                        base64 += chunk;
                        chunkIndex += 1;
                        if (chunkIndex > 1023)
                            break;
                    }
                    const binary = atob(base64);
                    const bytes = new Uint8Array(binary.length);
                    for (let offset = 0; offset < binary.length; offset += 1) {
                        bytes[offset] = binary.charCodeAt(offset);
                    }
                    return bytes.buffer;
                }
                // If the panel gets rebuilt while a restore is still waiting for
                // server state (registration/upload in flight), keep trying for a
                // bounded time instead of coming back empty.
                const RESTORE_RETRY_MS = 2_000;
                const RESTORE_GIVE_UP_MS = 30_000;
                const HANDOFF_REGISTER_WAIT_MS = 8_000;
                const HANDOFF_STORE_WAIT_MS = 20_000;
                let restoreTimer = 0;
                let restoreStartedAt = 0;
                function cancelRestore() {
                    window.clearTimeout(restoreTimer);
                    restoreTimer = 0;
                    restoreStartedAt = 0;
                }
                function scheduleRestoreRetry() {
                    if (disposed || context.signal.aborted || restoreTimer !== 0)
                        return;
                    if (Date.now() - restoreStartedAt > RESTORE_GIVE_UP_MS)
                        return;
                    restoreTimer = window.setTimeout(() => {
                        restoreTimer = 0;
                        void restoreLastPanel();
                    }, RESTORE_RETRY_MS);
                }
                async function restoreLastPanel() {
                    if (modelRoot || disposed || context.signal.aborted)
                        return;
                    if (restoreStartedAt === 0)
                        restoreStartedAt = Date.now();
                    const now = Date.now();
                    // A load in flight when the previous panel instance was rebuilt
                    // (mobile sidebar regions do this) wins over older sessions:
                    // finish bringing that model up once its bytes land.
                    const handoff = pendingLoad !== null && now - pendingLoad.startedAt < PENDING_LOAD_TTL_MS ? { ...pendingLoad } : null;
                    if (handoff !== null) {
                        if (handoff.modelId !== "" && handoff.storedAt > 0) {
                            const bytes = await fetchStoredModel(handoff.modelId);
                            if (bytes && !disposed && !modelRoot) {
                                const object = await parseModelBytes(bytes, handoff.format);
                                if (object && !disposed && !modelRoot) {
                                    assembleScene(object, handoff.fileName, handoff.format);
                                    currentModelId = handoff.modelId;
                                    syncCursor = 0;
                                    pendingReplay = true;
                                    const root = modelRoot;
                                    if (root) {
                                        const meshes = meshesOf(root);
                                        selectMesh(meshes[0] ?? null);
                                        refreshObjectList();
                                        savePanelState(true);
                                        setStatus(`Reopened ${handoff.fileName} — the load interrupted by the panel rebuild finished; the agent can edit it live.`);
                                    }
                                    return;
                                }
                            }
                            scheduleRestoreRetry();
                            return;
                        }
                        if ((handoff.modelId === "" && now - handoff.startedAt < HANDOFF_REGISTER_WAIT_MS) ||
                            (handoff.modelId !== "" && handoff.storedAt === 0 && now - handoff.startedAt < HANDOFF_STORE_WAIT_MS)) {
                            // registration or byte storage still in flight on the
                            // previous panel instance: wait a bit, then try again
                            scheduleRestoreRetry();
                            return;
                        }
                    }
                    try {
                        const result = await feature.invoke("model.panel.last", {});
                        if (!result.found || !result.modelId || !result.state || context.signal.aborted)
                            return;
                        const state = result.state;
                        const bytes = await fetchStoredModel(String(result.modelId));
                        if (!bytes || context.signal.aborted || modelRoot) {
                            scheduleRestoreRetry(); // bytes may still be uploading
                            return;
                        }
                        const object = await parseModelBytes(bytes, state.format);
                        if (!object || context.signal.aborted || modelRoot)
                            return;
                        assembleScene(object, state.fileName, state.format);
                        currentModelId = String(result.modelId);
                        syncCursor = 0;
                        pendingReplay = true;
                        camera.position.set(state.cameraPosition[0], state.cameraPosition[1], state.cameraPosition[2]);
                        controls.target.set(state.cameraTarget[0], state.cameraTarget[1], state.cameraTarget[2]);
                        controls.update();
                        const root = modelRoot;
                        if (!root)
                            return;
                        const meshes = meshesOf(root);
                        for (const name of state.hiddenNames ?? []) {
                            const mesh = meshes.find((candidate) => candidate.name.trim() === name);
                            if (mesh)
                                mesh.visible = false;
                        }
                        const selection = state.selectionName
                            ? meshes.find((mesh) => mesh.name.trim() === state.selectionName)
                            : undefined;
                        selectMesh(selection ?? meshes[0] ?? null);
                        refreshObjectList();
                        setStatus(`Reopened ${state.fileName} with your last view, selection and hidden objects restored. The agent can edit it live.`);
                    }
                    catch {
                        // persistence is best-effort; the panel still works without it
                    }
                }
                void restoreLastPanel();
                // ---------- live agent edits (v2): poll the gateway journal ----------
                let currentModelId = "";
                let syncCursor = 0;
                // The first sync after a load replays the whole journal to restore
                // the model's last state. That replay must not enter the undo stack.
                let pendingReplay = false;
                const SYNC_INTERVAL_MS = 700;
                const syncTimer = window.setInterval(() => {
                    if (disposed || document.hidden || !modelRoot || !currentModelId)
                        return;
                    void feature
                        .invoke("model.sync", { modelId: currentModelId, cursor: syncCursor })
                        .then((result) => {
                        if (disposed || context.signal.aborted || !result.ok || !result.exists)
                            return;
                        const commands = result.commands;
                        const isReplay = pendingReplay;
                        pendingReplay = false;
                        syncCursor = result.revision;
                        if (commands.length === 0)
                            return;
                        replayMode = isReplay;
                        for (const command of commands) {
                            if (command.kind === "capture") {
                                // the agent asked to see the user's current view: render and
                                // submit it now (never during a load-time replay)
                                if (!isReplay)
                                    void captureView();
                                continue;
                            }
                            applyEditCommand(command);
                        }
                        replayMode = false;
                        const edits = commands.filter((command) => command.kind !== "capture").length;
                        if (isReplay) {
                            setStatus(`Restored ${edits} previous agent edit${edits === 1 ? "" : "s"} from the journal.`);
                            return;
                        }
                        view.classList.add("model3d-live-flash");
                        window.setTimeout(() => view.classList.remove("model3d-live-flash"), 700);
                        setStatus(`Agent applied ${edits} edit${edits === 1 ? "" : "s"} live — Ctrl+Z undoes them.`);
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
                        window.clearInterval(panelSaveTimer);
                        cancelRestore();
                        savePanelState(true);
                        document.removeEventListener("keydown", onKeyDown);
                        document.removeEventListener("visibilitychange", onVisibilityChange);
                        resizeObserver.disconnect();
                        controls.dispose();
                        transform.dispose();
                        if (selectionHelper) {
                            scene.remove(selectionHelper);
                            selectionHelper.dispose();
                            selectionHelper = null;
                        }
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
