const form = document.getElementById("entry-form");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");
const errorEl = document.getElementById("form-error");
const listEl = document.getElementById("entry-list");
const countEl = document.getElementById("entry-count");
const emptyState = document.getElementById("empty-state");

function formatTime(ms) {
  return new Date(ms).toLocaleString();
}

function render(entries) {
  countEl.textContent = String(entries.length);
  emptyState.hidden = entries.length > 0;
  listEl.innerHTML = "";

  for (const entry of entries) {
    const li = document.createElement("li");
    li.className = "entry";

    const head = document.createElement("div");
    head.className = "entry-head";

    const name = document.createElement("span");
    name.className = "entry-name";
    name.textContent = entry.name;

    const time = document.createElement("span");
    time.className = "entry-time";
    time.textContent = formatTime(entry.createdAt);

    head.append(name, time);

    const message = document.createElement("p");
    message.className = "entry-message";
    message.textContent = entry.message;

    li.append(head, message);
    listEl.append(li);
  }
}

async function loadEntries() {
  const res = await fetch("/api/entries");
  const data = await res.json();
  render(data.entries ?? []);
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = !message;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showError("");
  submitBtn.disabled = true;

  try {
    const res = await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nameInput.value,
        message: messageInput.value,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error ?? "Something went wrong.");
    }

    form.reset();
    nameInput.focus();
    await loadEntries();
  } catch (err) {
    showError(err.message);
  } finally {
    submitBtn.disabled = false;
  }
});

loadEntries().catch((err) => showError(`Failed to load entries: ${err.message}`));
