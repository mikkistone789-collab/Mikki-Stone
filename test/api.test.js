import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";
import { clearEntries } from "../src/store.js";

let server;
let baseUrl;

async function startServer() {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", resolve);
  });
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
}

async function stopServer() {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
    server = undefined;
  }
}

beforeEach(() => {
  clearEntries();
});

test("health endpoint reports ok", async () => {
  await startServer();
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
  } finally {
    await stopServer();
  }
});

test("entries start empty", async () => {
  await startServer();
  try {
    const res = await fetch(`${baseUrl}/api/entries`);
    const body = await res.json();
    assert.deepEqual(body.entries, []);
  } finally {
    await stopServer();
  }
});

test("creating an entry persists and returns it", async () => {
  await startServer();
  try {
    const createRes = await fetch(`${baseUrl}/api/entries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Ada", message: "Hello Mikki-Stone!" }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.entry.name, "Ada");
    assert.equal(created.entry.message, "Hello Mikki-Stone!");
    assert.ok(created.entry.id > 0);

    const listRes = await fetch(`${baseUrl}/api/entries`);
    const list = await listRes.json();
    assert.equal(list.entries.length, 1);
    assert.equal(list.entries[0].name, "Ada");
  } finally {
    await stopServer();
  }
});

test("rejects entries with missing fields", async () => {
  await startServer();
  try {
    const res = await fetch(`${baseUrl}/api/entries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "", message: "" }),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.match(body.error, /required/);
  } finally {
    await stopServer();
  }
});
