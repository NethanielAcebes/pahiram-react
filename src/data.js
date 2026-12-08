export const categories = ["All", "Tech", "Academics", "Others"];

export const fullName = (user) => `${user.firstName} ${user.lastName}`.trim();

export const initials = (name) =>
  name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();

export const chatKey = (a, b) => [a, b].sort().join("|");

// Sample accounts. They are added once, so they show up in Peers and can own items
export const samplePeers = [
  { email: "maria.santos@example.com", firstName: "Maria", lastName: "Santos", major: "Information Technology", bio: "Happy to lend my gadgets.", avatar: null, joined: "1 Sep 2026", sample: true },
  { email: "josh.reyes@example.com", firstName: "Josh", lastName: "Reyes", major: "Computer Science", bio: "Need study materials sometimes.", avatar: null, joined: "1 Sep 2026", sample: true },
  { email: "ana.cruz@example.com", firstName: "Ana", lastName: "Cruz", major: "Engineering", bio: "Books and calculators.", avatar: null, joined: "2 Sep 2026", sample: true },
  { email: "paolo.lim@example.com", firstName: "Paolo", lastName: "Lim", major: "Business", bio: "Tech gear for hire.", avatar: null, joined: "2 Sep 2026", sample: true },
  { email: "bea.garcia@example.com", firstName: "Bea", lastName: "Garcia", major: "Information Technology", bio: "Sports and camera gear.", avatar: null, joined: "3 Sep 2026", sample: true },
];

// Sample items offered (owner = a sample peer's email)
export const sampleOffers = [
  { id: 1001, owner: "maria.santos@example.com", name: "Laptop Lenovo", icon: "bi-laptop", description: "Help for editing. Lightly used.", category: "Tech", date: "2026-09-26", time: "09:45 - 17:00", location: "Cafeteria" },
  { id: 1002, owner: "paolo.lim@example.com", name: "Compact Umbrella", icon: "bi-umbrella-fill", description: "Available for pickup during rain.", category: "Others", date: "2026-09-06", time: "08:00 - 18:00", location: "Main Library Lobby" },
  { id: 1003, owner: "paolo.lim@example.com", name: "HDMI Cable", icon: "bi-plug-fill", description: "6ft HDMI cable for presentations.", category: "Tech", date: "2026-09-10", time: "10:00 - 15:00", location: "Engineering Bldg" },
  { id: 1004, owner: "ana.cruz@example.com", name: "Scientific Calculator", icon: "bi-calculator-fill", description: "TI-84 / Casio FX series. Great condition.", category: "Academics", date: "2026-09-06", time: "10:00 - 16:00", location: "Math Building" },
  { id: 1005, owner: "bea.garcia@example.com", name: "Basketball", icon: "bi-trophy-fill", description: "Spalding official size.", category: "Others", date: "2026-09-06", time: "15:00 - 20:00", location: "Gym Entrance" },
  { id: 1006, owner: "bea.garcia@example.com", name: "Tripod Stand", icon: "bi-camera-fill", description: "Adjustable tripod for cameras.", category: "Tech", date: "2026-09-08", time: "11:00 - 19:00", location: "Multimedia Lab" },
];

// Sample requests posted (owner = a sample peer's email)
export const sampleRequests = [
  { id: 2001, owner: "josh.reyes@example.com", name: "MacBook Charger", icon: "bi-battery-charging", description: "USB-C Power Adapter. Needed ASAP!", category: "Tech", date: "2026-09-06", time: "14:00 - 17:00", location: "Library Lobby" },
  { id: 2002, owner: "maria.santos@example.com", name: "Scientific Calculator", icon: "bi-calculator-fill", description: "TI-84 for Physics midterms.", category: "Academics", date: "2026-09-07", time: "09:00 - 12:00", location: "Room 203" },
  { id: 2003, owner: "ana.cruz@example.com", name: "Extension Cord", icon: "bi-plug-fill", description: "Need a 10ft extension cord.", category: "Others", date: "2026-09-06", time: "12:00 - 18:00", location: "Auditorium" },
  { id: 2004, owner: "bea.garcia@example.com", name: "Textbook: Calculus", icon: "bi-book-fill", description: "Stewart Calculus 8th edition.", category: "Academics", date: "2026-09-11", time: "09:00 - 13:00", location: "Library" },
];

// Replies the sample peers send back automatically
export const autoReplies = [
  "Sure, that works for me!",
  "Thanks for reaching out. Let me check and get back to you.",
  "Okay, see you at the pickup spot.",
  "Is tomorrow afternoon okay?",
];