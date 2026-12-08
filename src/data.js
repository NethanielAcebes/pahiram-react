// This file holds the sample data and a few small helper functions.
//
// Why are there sample users here?
// This project has no database or server, so there are no other real members.
// The sample members and items let me show how Peers, Borrow, Lend, and Messages work.
// This is called "seed data". With a real server, this would come from a database instead.

// These are the category tabs on the Borrow and Lend pages.
export const categories = ["All", "Tech", "Academics", "Others"];

// This joins the first and last name.
export const fullName = (user) => `${user.firstName} ${user.lastName}`.trim();

// This gets the initials. For example, "Maria Santos" becomes "MS".
export const initials = (name) =>
  name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();

// This makes one chat ID for two people, so both of them see the same chat.
export const chatKey = (a, b) => [a, b].sort().join("|");

// These two small functions build the sample data, so each sample only takes one line.
const member = (email, firstName, lastName, major, bio, joined) => ({
  email, firstName, lastName, major, bio, joined, avatar: null,
});
const post = (id, owner, name, icon, description, category, date, time, location) => ({
  id, owner, name, icon, description, category, date, time, location,
});

// The sample members. They show up on the Peers page.
export const samplePeers = [
  member("maria.santos@example.com", "Maria", "Santos", "Information Technology", "Happy to lend my gadgets.", "1 Sep 2026"),
  member("josh.reyes@example.com", "Josh", "Reyes", "Computer Science", "Need study materials sometimes.", "1 Sep 2026"),
  member("ana.cruz@example.com", "Ana", "Cruz", "Engineering", "Books and calculators.", "2 Sep 2026"),
  member("paolo.lim@example.com", "Paolo", "Lim", "Business", "Tech gear for hire.", "2 Sep 2026"),
  member("bea.garcia@example.com", "Bea", "Garcia", "Information Technology", "Sports and camera gear.", "3 Sep 2026"),
];

// The sample items these members offer. They show up on the Borrow page.
export const sampleOffers = [
  post(1001, "maria.santos@example.com", "Laptop Lenovo", "bi-laptop", "Help for editing. Lightly used.", "Tech", "2026-09-26", "09:45 - 17:00", "Cafeteria"),
  post(1002, "paolo.lim@example.com", "Compact Umbrella", "bi-umbrella-fill", "Available for pickup during rain.", "Others", "2026-09-06", "08:00 - 18:00", "Main Library Lobby"),
  post(1003, "paolo.lim@example.com", "HDMI Cable", "bi-plug-fill", "6ft HDMI cable for presentations.", "Tech", "2026-09-10", "10:00 - 15:00", "Engineering Bldg"),
  post(1004, "ana.cruz@example.com", "Scientific Calculator", "bi-calculator-fill", "TI-84 / Casio FX series. Great condition.", "Academics", "2026-09-06", "10:00 - 16:00", "Math Building"),
  post(1005, "bea.garcia@example.com", "Basketball", "bi-trophy-fill", "Spalding official size.", "Others", "2026-09-06", "15:00 - 20:00", "Gym Entrance"),
  post(1006, "bea.garcia@example.com", "Tripod Stand", "bi-camera-fill", "Adjustable tripod for cameras.", "Tech", "2026-09-08", "11:00 - 19:00", "Multimedia Lab"),
];

// The sample requests these members posted. They show up on the Lend page.
export const sampleRequests = [
  post(2001, "josh.reyes@example.com", "MacBook Charger", "bi-battery-charging", "USB-C Power Adapter. Needed ASAP!", "Tech", "2026-09-06", "14:00 - 17:00", "Library Lobby"),
  post(2002, "maria.santos@example.com", "Scientific Calculator", "bi-calculator-fill", "TI-84 for Physics midterms.", "Academics", "2026-09-07", "09:00 - 12:00", "Room 203"),
  post(2003, "ana.cruz@example.com", "Extension Cord", "bi-plug-fill", "Need a 10ft extension cord.", "Others", "2026-09-06", "12:00 - 18:00", "Auditorium"),
  post(2004, "bea.garcia@example.com", "Textbook: Calculus", "bi-book-fill", "Stewart Calculus 8th edition.", "Academics", "2026-09-11", "09:00 - 13:00", "Library"),
];