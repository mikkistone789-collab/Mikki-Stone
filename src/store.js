// In-memory data store for guestbook entries.
// Kept intentionally simple (no database) so the demo runs with zero external services.

let nextId = 1;
const entries = [];

export function listEntries() {
  return entries.slice().sort((a, b) => b.createdAt - a.createdAt);
}

export function addEntry({ name, message }) {
  const trimmedName = String(name ?? "").trim();
  const trimmedMessage = String(message ?? "").trim();

  if (!trimmedName || !trimmedMessage) {
    const error = new Error("Both name and message are required.");
    error.statusCode = 400;
    throw error;
  }

  const entry = {
    id: nextId++,
    name: trimmedName.slice(0, 80),
    message: trimmedMessage.slice(0, 500),
    createdAt: Date.now(),
  };
  entries.push(entry);
  return entry;
}

export function clearEntries() {
  entries.length = 0;
  nextId = 1;
}
