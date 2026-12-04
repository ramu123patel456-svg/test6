import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: false }, maxHttpBufferSize: 1e5, pingTimeout: 20000, pingInterval: 25000 });
app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "PYAAR.EXE", realtime: "enabled" }));

// Ephemeral, rate-limited realtime reactions. No messages or personal content are persisted.
const lastAction = new Map();
io.on("connection", (socket) => {
  socket.emit("server:welcome", { message: "Connected to the PYAAR.EXE universe." });
  socket.on("presence:join", (rawRoom) => {
    if (typeof rawRoom !== "string") return;
    const room = rawRoom.trim().slice(0, 40);
    if (!/^[a-zA-Z0-9_-]+$/.test(room)) return;
    for (const existingRoom of socket.rooms) if (existingRoom !== socket.id) socket.leave(existingRoom);
    socket.join(room);
    io.to(room).emit("presence:count", io.sockets.adapter.rooms.get(room)?.size ?? 0);
  });
  socket.on("reaction:send", (raw) => {
    const now = Date.now();
    if (now - (lastAction.get(socket.id) || 0) < 1200) return;
    if (!raw || typeof raw !== "object" || !["sparkle", "heart", "clap"].includes(raw.type)) return;
    lastAction.set(socket.id, now);
    const room = [...socket.rooms].find((r) => r !== socket.id);
    if (room) socket.to(room).emit("reaction:new", { type: raw.type });
  });
  socket.on("disconnect", () => lastAction.delete(socket.id));
});

if (process.env.NODE_ENV === "production") {
  const distDir = path.join(rootDir, "dist");
  app.use(express.static(distDir, { extensions: ["html"] }));
  app.get("*", (_req, res) => res.sendFile(path.join(distDir, "index.html")));
} else {
  const vite = await createViteServer({ root: rootDir, configFile: path.join(rootDir, "vite.config.js"), server: { middlewareMode: true, hmr: { server: httpServer } }, appType: "spa" });
  app.use(vite.middlewares);
}
const port = Number(process.env.PORT) || 3000;
httpServer.listen(port, "0.0.0.0", () => console.log(`PYAAR.EXE running on port ${port}`));
