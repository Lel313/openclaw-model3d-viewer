const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = "C:/Users/lelio/.openclaw/workspace/projects/model3d";
const mime = { ".html": "text/html", ".js": "text/javascript", ".glb": "model/gltf-binary", ".css": "text/css", ".png": "image/png" };
http.createServer((req, res) => {
  const filePath = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": mime[path.extname(filePath).toLowerCase()] || "application/octet-stream" });
    res.end(data);
  });
}).listen(8765, "127.0.0.1", () => console.log("demo server up"));
