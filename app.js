// Campus Events Board — vanilla JS: render, search, filter, countdowns,
// "Interested" saves and user-added events, all persisted in localStorage.

const SAMPLE_EVENTS = [
  { id: "s1", title: "HackSonepat 2027 — 24h Hackathon", category: "Tech",
    date: "2027-01-16T09:00", venue: "CSE Block, Lab 3",
    organizer: "Technical Society, IIIT Sonepat",
    description: "24-hour hackathon. Build anything, demo it live. Teams of 2–4, prizes for top 3." },
  { id: "s2", title: "Web Development Workshop: HTML, CSS & JS", category: "Workshop",
    date: "2027-01-23T11:00", venue: "Seminar Hall A",
    organizer: "Technical Society, IIIT Sonepat",
    description: "Hands-on workshop: build and deploy your first website in one session. Bring a laptop." },
  { id: "s3", title: "Open Source Saturday", category: "Tech",
    date: "2027-01-30T10:00", venue: "Library, 2nd Floor",
    organizer: "Open Source Club",
    description: "Find a beginner-friendly issue, make your first pull request, get it reviewed on the spot." },
  { id: "s4", title: "Startup Pitch Night", category: "Other",
    date: "2027-02-06T17:00", venue: "Main Auditorium",
    organizer: "E-Cell",
    description: "Student founders pitch in 5 minutes. Audience votes; best pitch gets incubation mentoring." },
  { id: "s5", title: "Cultural Fest Auditions", category: "Cultural",
    date: "2027-02-13T14:00", venue: "Amphitheatre",
    organizer: "Cultural Society",
    description: "Dance, music, drama and fashion-walk auditions for the annual cultural fest." },
  { id: "s6", title: "Inter-Hostel Cricket Tournament", category: "Sports",
    date: "2027-02-20T07:00", venue: "College Ground",
    organizer: "Sports Council",
    description: "Hostel-wise knockout tournament. Register your team of 11 + 4 subs at the sports desk." },
];

const LS_EVENTS = "ceb_user_events";
const LS_INTERESTED = "ceb_interested";

const grid = document.getElementById("eventsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filtersEl = document.getElementById("categoryFilters");
const interestedOnly = document.getElementById("interestedOnly");
const interestedCount = document.getElementById("interestedCount");
const banner = document.getElementById("nextEventBanner");
const dialog = document.getElementById("eventDialog");
const form = document.getElementById("eventForm");

let activeCategory = "All";

function loadUserEvents() {
  try { return JSON.parse(localStorage.getItem(LS_EVENTS)) || []; }
  catch { return []; }
}
function loadInterested() {
  try { return new Set(JSON.parse(localStorage.getItem(LS_INTERESTED)) || []); }
  catch { return new Set(); }
}
let interested = loadInterested();

function allEvents() {
  return [...SAMPLE_EVENTS, ...loadUserEvents()]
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
  emptyState.hidden = events.length > 0;
  grid.innerHTML = events.map(ev => {
    const cd = countdownText(ev.date);
    const saved = interested.has(ev.id);
    const isUser = String(ev.id).startsWith("u");
    return `<article class="card">
      <span class="pill">${ev.category}</span>
      <h3>${ev.title}</h3>
      <div class="meta">📅 ${fmtDate(ev.date)}<br>📍 ${ev.venue}<br>👥 ${ev.organizer}</div>
      <p class="desc">${ev.description || ""}</p>
      <div class="count ${cd.past ? "past" : ""}" data-countdown="${ev.date}">${cd.text}</div>
      <div class="card-actions">
        <button class="btn interest-btn ${saved ? "saved" : ""}" data-interest="${ev.id}">
          ${saved ? "★ Interested" : "☆ I'm Interested"}</button>
        ${isUser ? `<button class="btn delete-btn" data-delete="${ev.id}">Delete</button>` : ""}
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
    localStorage.setItem(LS_INTERESTED, JSON.stringify([...interested]));
    render();
  }
  if (dBtn) {
    const rest = loadUserEvents().filter(ev => ev.id !== dBtn.dataset.delete);
    localStorage.setItem(LS_EVENTS, JSON.stringify(rest));
    interested.delete(dBtn.dataset.delete);
    localStorage.setItem(LS_INTERESTED, JSON.stringify([...interested]));
    render();
  }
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
