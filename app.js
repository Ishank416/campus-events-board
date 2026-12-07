// Campus Events Board — vanilla JS: render, search, filter, countdowns,
// "Interested" saves, user-added events and an Organizer Mode.
// Shared event data lives in events.js. Personal data (your added events,
// interested saves, organizer hides) lives in localStorage — per browser.

const LS_EVENTS = "ceb_user_events";
const LS_INTERESTED = "ceb_interested";
const LS_HIDDEN = "ceb_hidden";
const LS_ORG = "ceb_organizer";

const grid = document.getElementById("eventsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filtersEl = document.getElementById("categoryFilters");
const interestedOnly = document.getElementById("interestedOnly");
const interestedCount = document.getElementById("interestedCount");
const banner = document.getElementById("nextEventBanner");
const dialog = document.getElementById("eventDialog");
const form = document.getElementById("eventForm");
const orgBtn = document.getElementById("orgModeBtn");
const restoreBtn = document.getElementById("restoreBtn");

let activeCategory = "All";

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function loadUserEvents() { return readJSON(LS_EVENTS, []); }
let interested = new Set(readJSON(LS_INTERESTED, []));
let hidden = new Set(readJSON(LS_HIDDEN, []));
let organizerMode = localStorage.getItem(LS_ORG) === "1";

function saveInterested() { localStorage.setItem(LS_INTERESTED, JSON.stringify([...interested])); }
function saveHidden() { localStorage.setItem(LS_HIDDEN, JSON.stringify([...hidden])); }

function allEvents() {
  const shared = SAMPLE_EVENTS.filter(ev => !hidden.has(ev.id));
  return [...shared, ...loadUserEvents()]
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function fmtDate(iso) {
  return new Date(iso).toLocaleString(undefined,
    { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
}
function countdownText(iso) {
  const diff = new Date(iso) - new Date();
  if (diff <= 0) return { text: "Already started / over", past: true };
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24,
        m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  return { text: `Starts in ${d}d ${h}h ${m}m ${s}s`, past: false };
}

function visibleEvents() {
  const q = searchInput.value.trim().toLowerCase();
  return allEvents().filter(ev => {
    if (activeCategory !== "All" && ev.category !== activeCategory) return false;
    if (interestedOnly.checked && !interested.has(ev.id)) return false;
    if (q && !(ev.title + " " + ev.organizer + " " + ev.venue + " " + ev.description)
        .toLowerCase().includes(q)) return false;
    return true;
  });
}

function render() {
  const events = visibleEvents();
  interestedCount.textContent = interested.size;
  orgBtn.textContent = organizerMode ? "Organizer mode: ON" : "Organizer mode";
  orgBtn.classList.toggle("saved", organizerMode);
  restoreBtn.hidden = !(organizerMode && hidden.size > 0);
  emptyState.hidden = events.length > 0;
  grid.innerHTML = events.map(ev => {
    const cd = countdownText(ev.date);
    const saved = interested.has(ev.id);
    return `<article class="card">
      <span class="pill">${ev.category}</span>
      <h3>${ev.title}</h3>
      <div class="meta">📅 ${fmtDate(ev.date)}<br>📍 ${ev.venue}<br>👥 ${ev.organizer}</div>
      <p class="desc">${ev.description || ""}</p>
      <div class="count ${cd.past ? "past" : ""}" data-countdown="${ev.date}">${cd.text}</div>
      <div class="card-actions">
        <button class="btn interest-btn ${saved ? "saved" : ""}" data-interest="${ev.id}">
          ${saved ? "★ Interested" : "☆ I'm Interested"}</button>
        ${organizerMode ? `<button class="btn delete-btn" data-delete="${ev.id}">Delete</button>` : ""}
      </div>
    </article>`;
  }).join("");
  updateBanner();
}

function updateBanner() {
  const next = allEvents().find(ev => new Date(ev.date) > new Date());
  if (!next) { banner.hidden = true; return; }
  banner.hidden = false;
  document.getElementById("nextEventName").textContent = next.title;
  document.getElementById("nextEventCountdown").textContent =
    countdownText(next.date).text.replace("Starts in ", "");
}

grid.addEventListener("click", e => {
  const iBtn = e.target.closest("[data-interest]");
  const dBtn = e.target.closest("[data-delete]");
  if (iBtn) {
    const id = iBtn.dataset.interest;
    interested.has(id) ? interested.delete(id) : interested.add(id);
    saveInterested();
    render();
  }
  if (dBtn) {
    const id = dBtn.dataset.delete;
    if (String(id).startsWith("u")) {
      // A user-added event: remove it for real (this browser).
      localStorage.setItem(LS_EVENTS,
        JSON.stringify(loadUserEvents().filter(ev => ev.id !== id)));
    } else {
      // A shared event from events.js: hide it in this browser.
      // To remove it for everyone, delete it from events.js and push.
      hidden.add(id);
      saveHidden();
    }
    interested.delete(id);
    saveInterested();
    render();
  }
});

orgBtn.addEventListener("click", () => {
  organizerMode = !organizerMode;
  localStorage.setItem(LS_ORG, organizerMode ? "1" : "0");
  render();
});
restoreBtn.addEventListener("click", () => {
  hidden.clear();
  saveHidden();
  render();
});

filtersEl.addEventListener("click", e => {
  const chip = e.target.closest("[data-category]");
  if (!chip) return;
  activeCategory = chip.dataset.category;
  filtersEl.querySelectorAll(".chip").forEach(c =>
    c.classList.toggle("active", c === chip));
  render();
});
searchInput.addEventListener("input", render);
interestedOnly.addEventListener("change", render);

document.getElementById("openFormBtn").addEventListener("click", () => dialog.showModal());
document.getElementById("cancelFormBtn").addEventListener("click", () => dialog.close());
form.addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const events = loadUserEvents();
  events.push({ id: "u" + Date.now(), ...data });
  localStorage.setItem(LS_EVENTS, JSON.stringify(events));
  form.reset();
  dialog.close();
  render();
});

// Live countdowns: refresh every second.
setInterval(() => {
  document.querySelectorAll("[data-countdown]").forEach(el => {
    const cd = countdownText(el.dataset.countdown);
    el.textContent = cd.text;
    el.classList.toggle("past", cd.past);
  });
  updateBanner();
}, 1000);

render();
