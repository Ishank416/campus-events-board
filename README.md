# Campus Events Board

A website that puts every college event in one place — built for IIIT Sonepat students and societies.

**Live demo:** https://ishank416.github.io/campus-events-board/

## Features
- 📋 Event cards rendered from data with JavaScript (no hard-coded HTML cards)
- 🔍 Live search across titles, organizers, venues and descriptions
- 🏷️ Category filters — Tech, Workshop, Cultural, Sports, Other
- ⏰ Live countdown timer on every card + a "next event" banner that ticks every second
- ⭐ "I'm Interested" saves that persist in `localStorage`, with a filter to view only saved events
- ➕ Organizer form to add new events (also persisted in `localStorage`), with delete for your own events
- 📱 Fully responsive layout

## Tech used
HTML • CSS (grid, custom properties) • Vanilla JavaScript (DOM, events, `localStorage`, `setInterval`, `<dialog>`)

No frameworks, no build step — open `index.html` and it runs.

## Run locally
```bash
git clone https://github.com/Ishank416/campus-events-board.git
cd campus-events-board
# open index.html in a browser, or:
python3 -m http.server
```

## Why I built this
I'm a core member of my college's technical society and volunteered at CodeZilla 3.0, our codathon. Event information was scattered across notice boards and chat groups — this is a single board where students can discover events and organizers can post them.

## Roadmap
- Real event data from societies
- Registration links per event
- Backend version (after I learn Node.js)
