import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { addEntry, listEntries } from "./store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/entries", (_req, res) => {
    res.json({ entries: listEntries() });
  });

  app.post("/api/entries", (req, res) => {
    try {
      const entry = addEntry(req.body ?? {});
      res.status(201).json({ entry });
    } catch (err) {
      const status = err.statusCode ?? 500;
      res.status(status).json({ error: err.message });
    }
  });

  app.use(express.static(path.join(__dirname, "..", "public")));

  return app;
}
