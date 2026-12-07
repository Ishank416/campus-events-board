// ============================================================
//  EVENTS DATA — organizers, edit THIS file to manage events.
//  To add an event: copy one block, change the details, keep a
//  unique "id". To remove an event: delete its whole block.
//  Date format: "YYYY-MM-DDTHH:MM" (24-hour clock).
//  Categories: Tech, Workshop, Cultural, Sports, Other
// ============================================================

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
  { id: "s7", title: "Photography Walk & Contest", category: "Cultural",
   date: "2027-02-27T08:00", venue: "Campus Main Gate",
   organizer: "Photography Club",
   description: "Sunrise photo walk around campus, best 3 shots get featured on the college page." },
];
